import { apiFetch } from "@/lib/api";

/**
 * Sends a push notification to every registered device through the server.
 * The first argument (the old device-token list) is no longer needed and is
 * ignored, so existing callers keep working.
 */
export const PushNotification = async (_unusedTokens, title, body, image) =>
  apiFetch("/api/v1/push/broadcast", {
    method: "POST",
    body: { title, body, ...(image ? { image } : {}) },
  });
