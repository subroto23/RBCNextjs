import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { API_URL, exchangeFirebaseToken, getAccessToken } from "@/lib/api";
import { auth } from "@/Components/Config/FirebaseConfig";

const MAX_ATTEMPTS = 3; // a request is sent at most 3 times
const BREAKER_MS = 60_000; // after 3 failures in a row, pause that URL for a minute
const REFRESH_COOLDOWN_MS = 30_000; // refresh the session at most once per 30 s

const STORE_KEY = "rbc-request-failures";

// key -> { count, until, error }. Mirrored to sessionStorage so a page reload
// does not reset the limit and start another burst of requests.
const failures = new Map(
  (() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORE_KEY) || "[]");
      return saved.filter(([, v]) => v.until > Date.now());
    } catch {
      return [];
    }
  })(),
);
const persist = () => {
  try {
    sessionStorage.setItem(STORE_KEY, JSON.stringify([...failures].filter(([, v]) => v.until > Date.now())));
  } catch {
    /* storage unavailable: the in-memory limit still applies */
  }
};
let lastRefresh = 0;

const keyOf = (prefix, args) => {
  const a = typeof args === "string" ? { url: args } : args || {};
  return `${(a.method || "GET").toUpperCase()} ${prefix}${a.url || ""}`;
};

// Only network problems and server errors are worth retrying; 4xx never is.
const isRetryable = (error) =>
  error && (error.status === "FETCH_ERROR" || error.status === "TIMEOUT_ERROR" || (typeof error.status === "number" && error.status >= 500));

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * Base query shared by every API slice.
 * - adds the access token; on 401 refreshes the session once (with cooldown)
 * - retries network / 5xx errors, at most 3 attempts in total
 * - after 3 failed attempts the same GET is not sent again for 60 s, so a
 *   broken endpoint can never cause a request storm
 * - an empty or non-JSON body becomes `null` instead of an error
 */
export const apiBaseQuery = (prefix = "") => {
  const rawBaseQuery = fetchBaseQuery({
    baseUrl: `${API_URL}${prefix}`,
    timeout: 20_000,
    prepareHeaders: (headers) => {
      const token = getAccessToken();
      if (token) headers.set("authorization", `Bearer ${token}`);
      return headers;
    },
    responseHandler: async (response) => {
      const text = await response.text();
      if (!text) return null;
      try {
        return JSON.parse(text);
      } catch {
        return text;
      }
    },
  });

  return async (args, api, extraOptions) => {
    const key = keyOf(prefix, args);
    const isGet = !(typeof args === "object" && args?.method && args.method.toUpperCase() !== "GET");
    const state = failures.get(key);
    if (isGet && state && state.until > Date.now()) return { error: state.error };

    let result;
    for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
      result = await rawBaseQuery(args, api, extraOptions);

      if (result.error?.status === 401 && auth.currentUser && Date.now() - lastRefresh > REFRESH_COOLDOWN_MS) {
        lastRefresh = Date.now();
        try {
          await exchangeFirebaseToken({ forceRefresh: true });
          result = await rawBaseQuery(args, api, extraOptions);
        } catch {
          /* keep the original 401 */
        }
      }

      // Mutations are never repeated automatically (they might apply twice).
      if (!result.error || !isGet || !isRetryable(result.error) || attempt === MAX_ATTEMPTS) break;
      await wait(400 * 2 ** (attempt - 1));
    }

    if (result.error && isGet) {
      const count = (failures.get(key)?.count || 0) + 1;
      failures.set(key, { count, error: result.error, until: count >= MAX_ATTEMPTS || isRetryable(result.error) ? Date.now() + BREAKER_MS : 0 });
      persist();
    } else if (failures.delete(key)) {
      persist();
    }
    return result;
  };
};

/** Forget remembered failures, e.g. after the user logs in again. */
export const resetRequestFailures = () => {
  failures.clear();
  persist();
};
