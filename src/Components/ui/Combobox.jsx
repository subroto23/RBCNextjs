"use client";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import Icon from "@/Components/Icon/Icon";

const norm = (s) => String(s ?? "").toLowerCase().replace(/\s+/g, " ").trim();

/**
 * Searchable select that also accepts free text.
 * options: [{ value, label, hint? }]
 * value:   the current text (an option's label or anything typed)
 * onChange(text, option | null): option is null for custom text.
 */
const Combobox = ({ value = "", onChange, options = [], placeholder = "খুঁজুন বা লিখুন…", allowCustom = true, customHint = "নতুন হিসেবে ব্যবহার করুন" }) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState(null); // null = show the chosen value, not a search
  const [active, setActive] = useState(0);
  const boxRef = useRef(null);
  const listRef = useRef(null);
  const listId = useId();

  const text = query ?? value;
  const filtered = useMemo(() => {
    const q = norm(query ?? "");
    if (!q) return options;
    return options.filter((o) => norm(`${o.label} ${o.hint || ""}`).includes(q));
  }, [options, query]);
  const exact = options.some((o) => norm(o.label) === norm(text));
  const showCustom = allowCustom && norm(query ?? "") && !exact;
  const items = showCustom ? [...filtered, { value: "__custom", label: query.trim(), custom: true }] : filtered;

  useEffect(() => {
    if (!open) return undefined;
    const close = (e) => !boxRef.current?.contains(e.target) && (setOpen(false), setQuery(null));
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  useEffect(() => setActive(0), [query]);
  useEffect(() => {
    listRef.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const pick = (item) => {
    if (!item) return;
    if (item.custom) onChange?.(item.label, null);
    else onChange?.(item.label, item);
    setQuery(null);
    setOpen(false);
  };

  const onKey = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActive((a) => Math.min(a + 1, items.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      if (open && items[active]) {
        e.preventDefault();
        pick(items[active]);
      }
    } else if (e.key === "Escape") {
      setOpen(false);
      setQuery(null);
    }
  };

  return (
    <div ref={boxRef} className="relative">
      <div className="relative">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted">
          <Icon name="search" size={16} />
        </span>
        <input
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          value={text}
          placeholder={placeholder}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            // Typing directly counts as custom text even without pressing Enter.
            if (allowCustom) onChange?.(e.target.value, null);
          }}
          onKeyDown={onKey}
          className="input-rbc !pl-9 !pr-9"
        />
        {text && (
          <button
            type="button"
            onClick={() => {
              onChange?.("", null);
              setQuery("");
              setOpen(true);
            }}
            className="absolute right-2 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-md text-muted hover:bg-[rgb(var(--ink)/0.06)]"
            aria-label="মুছুন"
          >
            <Icon name="close" size={14} />
          </button>
        )}
      </div>
      {open && (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          className="absolute z-40 mt-1 max-h-64 w-full overflow-auto rounded-xl border border-[rgb(var(--line))] bg-[rgb(var(--surface))] p-1 shadow-xl"
        >
          {items.length ? (
            items.map((o, i) => (
              <li
                key={`${o.value}-${i}`}
                role="option"
                aria-selected={i === active}
                onPointerDown={(e) => e.preventDefault()}
                onClick={() => pick(o)}
                onMouseEnter={() => setActive(i)}
                className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm ${
                  i === active ? "bg-[rgb(var(--brand)/0.1)]" : ""
                } ${o.custom ? "border-t border-[rgb(var(--line))]" : ""}`}
              >
                {o.custom ? (
                  <span className="flex items-center gap-2 text-[rgb(var(--brand))]">
                    <Icon name="plus" size={14} /> “{o.label}” — {customHint}
                  </span>
                ) : (
                  <>
                    <span className={`truncate ${norm(o.label) === norm(value) ? "font-semibold" : ""}`}>{o.label}</span>
                    {o.hint && <span className="shrink-0 text-xs text-muted">{o.hint}</span>}
                  </>
                )}
              </li>
            ))
          ) : (
            <li className="px-3 py-2 text-sm text-muted">কিছু পাওয়া যায়নি</li>
          )}
        </ul>
      )}
    </div>
  );
};

export default Combobox;
