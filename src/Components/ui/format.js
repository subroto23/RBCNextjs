const TZ = "Asia/Dhaka";
const bnNumber = new Intl.NumberFormat("bn-BD", { maximumFractionDigits: 2 });

/** 1250 → "১,২৫০" */
export const bn = (value) => bnNumber.format(Number(value) || 0);

/** 1250 → "৳ ১,২৫০" */
export const taka = (value) => `৳\u00A0${bn(value)}`;

export const toNumber = (value) => {
  const english = String(value ?? "").replace(/[০-৯]/g, (d) => "০১২৩৪৫৬৭৮৯".indexOf(d)).replace(/[,\s]/g, "");
  const n = Number(english);
  return Number.isFinite(n) ? n : 0;
};

export const bnDate = (value) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleDateString("bn-BD", { day: "numeric", month: "long", year: "numeric", timeZone: TZ });
};

export const bnDateTime = (value) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString("bn-BD", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", timeZone: TZ });
};

/** Today's date (YYYY-MM-DD) in Bangladesh, the same on server and browser. */
export const todayIso = () => new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
