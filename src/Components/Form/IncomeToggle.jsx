"use client";

/** "Add this payment to the income table" switch with a category picker. */
const IncomeToggle = ({ enabled, onToggle, category, onCategory }) => (
  <div className="rounded-2xl border p-4" style={{ borderColor: "rgb(var(--line))", background: "rgb(var(--surface-2))" }}>
    <label className="m-0 flex cursor-pointer items-start gap-3">
      <input type="checkbox" className="toggle toggle-primary mt-0.5" checked={enabled} onChange={(e) => onToggle(e.target.checked)} />
      <span>
        <span className="block font-semibold text-rbc-ink">আয়ের টেবিলে স্বয়ংক্রিয়ভাবে যোগ করুন</span>
        <span className="block text-xs text-muted">
          {enabled
            ? "চাঁদা ও আয় একসাথে সংরক্ষণ হবে। একটি ব্যর্থ হলে কোনোটিই সংরক্ষণ হবে না।"
            : "শুধু চাঁদা আপডেট হবে। আয়ের টেবিলে আলাদাভাবে যোগ করতে হবে।"}
        </span>
      </span>
    </label>
    {enabled && (
      <div className="segmented mt-3 grid-cols-2" role="group" aria-label="আয়ের ক্যাটাগরি">
        {[
          ["village", "গ্রাম"],
          ["rbc", "ক্লাব"],
        ].map(([key, label]) => (
          <button key={key} type="button" aria-pressed={category === key} onClick={() => onCategory(key)}>
            {label}
          </button>
        ))}
      </div>
    )}
  </div>
);

export default IncomeToggle;
