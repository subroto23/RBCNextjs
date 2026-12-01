// Bangla calendar dates for Bangladesh and India (West Bengal).
//
// Bangladesh uses the revised Bangla calendar (Bangla Academy, 2019): the year
// starts on 14 April, Boishakh–Ashwin have 31 days, Falgun 29 (30 in a leap
// year) and the rest 30.
//
// India (West Bengal) uses the traditional solar calendar: a month starts with
// the Sankranti, when the sun enters the next sidereal sign. The sun's position
// is computed here (Meeus low-precision solar formula + Lahiri ayanamsa, good
// to well under a day) and the West Bengal rule is applied: if the Sankranti
// is before midnight (IST) the month starts the next day, otherwise the day after.

const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
export const bnNum = (v) => String(v).replace(/\d/g, (d) => BN_DIGITS[d]);

export const BN_MONTHS = ["বৈশাখ", "জ্যৈষ্ঠ", "আষাঢ়", "শ্রাবণ", "ভাদ্র", "আশ্বিন", "কার্তিক", "অগ্রহায়ণ", "পৌষ", "মাঘ", "ফাল্গুন", "চৈত্র"];
const SEASONS = ["গ্রীষ্ম", "গ্রীষ্ম", "বর্ষা", "বর্ষা", "শরৎ", "শরৎ", "হেমন্ত", "হেমন্ত", "শীত", "শীত", "বসন্ত", "বসন্ত"];
const WEEKDAYS = ["রবিবার", "সোমবার", "মঙ্গলবার", "বুধবার", "বৃহস্পতিবার", "শুক্রবার", "শনিবার"];

const DAY = 86400000;
// Civil dates are handled as UTC midnights so arithmetic never shifts a day.
const utc = (y, m, d) => Date.UTC(y, m - 1, d);
const isLeap = (y) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;

/** { y, m, d } of "today" in a time zone. */
export const todayIn = (timeZone, now = new Date()) => {
  const [y, m, d] = new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(now).split("-").map(Number);
  return { y, m, d };
};

/* ------------------------------ Bangladesh ------------------------------ */

export const bangladeshDate = ({ y, m, d }) => {
  const date = utc(y, m, d);
  const startYear = date >= utc(y, 4, 14) ? y : y - 1;
  let offset = Math.round((date - utc(startYear, 4, 14)) / DAY);
  // Falgun (month 11) falls in the next Gregorian year's February.
  const lengths = [31, 31, 31, 31, 31, 31, 30, 30, 30, 30, isLeap(startYear + 1) ? 30 : 29, 30];
  let month = 0;
  while (offset >= lengths[month]) {
    offset -= lengths[month];
    month += 1;
  }
  return { day: offset + 1, month, year: startYear - 593 };
};

/* -------------------------------- India -------------------------------- */

const rad = Math.PI / 180;
const norm = (x) => ((x % 360) + 360) % 360;

/** Sidereal (Lahiri) longitude of the sun, in degrees, at a JS timestamp. */
const siderealSun = (ms) => {
  const jd = ms / DAY + 2440587.5;
  const T = (jd - 2451545) / 36525;
  const L0 = 280.46646 + 36000.76983 * T + 0.0003032 * T * T;
  const M = (357.52911 + 35999.05029 * T - 0.0001537 * T * T) * rad;
  const C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(M) + (0.019993 - 0.000101 * T) * Math.sin(2 * M) + 0.000289 * Math.sin(3 * M);
  const omega = (125.04 - 1934.136 * T) * rad;
  const apparent = L0 + C - 0.00569 - 0.00478 * Math.sin(omega);
  const ayanamsa = 23.85305 + (50.2788 / 3600) * (jd - 2451545) / 365.25; // Lahiri
  return norm(apparent - ayanamsa);
};

/** Moment (ms) when the sun's sidereal longitude last reached `deg`, before `ms`. */
const lastCrossing = (deg, ms) => {
  let hi = ms;
  let lo = ms - 33 * DAY;
  const past = (t) => norm(siderealSun(t) - deg) < 180;
  for (let i = 0; i < 50; i++) {
    const mid = (lo + hi) / 2;
    if (past(mid)) hi = mid;
    else lo = mid;
  }
  return hi;
};

const IST = 5.5 * 3600000;
/** First civil day (UTC-midnight ms) of the month that begins with this Sankranti. */
const monthStartAfter = (sankrantiMs) => {
  const local = sankrantiMs + IST;
  const civilDay = Math.floor(local / DAY) * DAY;
  return civilDay + DAY; // Sankranti before midnight IST → the next day is day 1
};

export const indiaDate = ({ y, m, d }) => {
  const date = utc(y, m, d);
  // Sun at the end of this civil day (just before midnight IST).
  const probe = date + DAY - IST - 60000;
  let sign = Math.floor(siderealSun(probe) / 30);
  let start = monthStartAfter(lastCrossing(sign * 30, probe));
  if (start > date) {
    // Sankranti happened today: the new month starts tomorrow.
    sign = (sign + 11) % 12;
    start = monthStartAfter(lastCrossing(sign * 30, start - DAY - IST));
  }
  const day = Math.round((date - start) / DAY) + 1;
  // The year changes with Boishakh: Jan–Mar, and April before Boishakh (still Chaitra), belong to the previous year.
  const year = m > 4 || (m === 4 && sign !== 11) ? y - 593 : y - 594;
  return { day, month: sign, year };
};

/* ------------------------------- Display ------------------------------- */

export const formatBangla = ({ day, month, year }) => `${bnNum(day)} ${BN_MONTHS[month]} ${bnNum(year)}`;
export const seasonOf = (month) => SEASONS[month];
export const weekdayOf = ({ y, m, d }) => WEEKDAYS[new Date(utc(y, m, d)).getUTCDay()];
