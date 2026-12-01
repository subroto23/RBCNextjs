"use client";
import { bn, toNumber } from "./format";

/** Accepts English or Bangla digits; shows the value in words-friendly Bangla below. */
const AmountInput = ({ value, onChange, label = "টাকার পরিমাণ", name = "amount", autoFocus, hint }) => (
  <div className="field">
    <label className="field-label" htmlFor={name}>
      {label}
    </label>
    <div className="relative">
      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg font-semibold text-muted">৳</span>
      <input
        id={name}
        name={name}
        inputMode="decimal"
        autoComplete="off"
        autoFocus={autoFocus}
        required
        className="input-rbc pl-10 text-lg font-semibold tabular-nums"
        placeholder="0"
        value={value}
        onChange={(e) => onChange(e.target.value.replace(/[^0-9০-৯.,]/g, ""))}
      />
    </div>
    <span className="field-hint">{hint || (toNumber(value) > 0 ? `${bn(toNumber(value))} টাকা` : "বাংলা বা ইংরেজি সংখ্যা লেখা যাবে")}</span>
  </div>
);

export default AmountInput;
