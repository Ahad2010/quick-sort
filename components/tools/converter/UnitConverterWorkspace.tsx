"use client";

import { useId, useMemo, useState } from "react";
import { UNIT_CATEGORIES, convertUnit, type UnitCategory } from "@/engines/text/unit";

export default function UnitConverterWorkspace() {
  const inputId = useId();
  const [category, setCategory] = useState<UnitCategory>("length");
  const units = UNIT_CATEGORIES[category].units;
  const [from, setFrom] = useState(units[0].id);
  const [to, setTo] = useState(units[1].id);
  const [value, setValue] = useState("1");

  const { result, error } = useMemo(() => {
    const n = Number(value);
    if (value.trim() === "" || Number.isNaN(n)) return { result: null, error: null };
    try {
      return { result: convertUnit(category, n, from, to), error: null };
    } catch (err) {
      return { result: null, error: err instanceof Error ? err.message : "Couldn't convert that." };
    }
  }, [category, from, to, value]);

  const changeCategory = (next: UnitCategory) => {
    setCategory(next);
    setFrom(UNIT_CATEGORIES[next].units[0].id);
    setTo(UNIT_CATEGORIES[next].units[1].id);
  };

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 rounded-3xl border border-border-decorative bg-surface p-5 sm:p-6">
      <div className="flex flex-wrap gap-2">
        {(Object.keys(UNIT_CATEGORIES) as UnitCategory[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => changeCategory(key)}
            className={`h-10 rounded-full px-4 text-sm font-semibold transition-colors ${
              category === key ? "bg-primary text-white" : "border border-border-control text-ink hover:bg-surface-raised"
            }`}
          >
            {UNIT_CATEGORIES[key].label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor={`${inputId}-value`} className="text-sm font-medium text-ink">
            Value
          </label>
          <input
            id={`${inputId}-value`}
            inputMode="decimal"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="h-12 rounded-[10px] border border-border-control bg-surface-raised px-3 text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
          />
          <label htmlFor={`${inputId}-from`} className="text-sm font-medium text-ink">
            From
          </label>
          <select
            id={`${inputId}-from`}
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            className="h-12 rounded-[10px] border border-border-control bg-surface-raised px-3 text-ink"
          >
            {units.map((u) => (
              <option key={u.id} value={u.id}>
                {u.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-ink">Result</label>
          <p className="flex h-12 items-center rounded-[10px] border border-border-control bg-primary-soft px-3 font-mono text-lg font-semibold text-ink">
            {result !== null ? (Math.round(result * 1e6) / 1e6).toString() : "-"}
          </p>
          <label htmlFor={`${inputId}-to`} className="text-sm font-medium text-ink">
            To
          </label>
          <select
            id={`${inputId}-to`}
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className="h-12 rounded-[10px] border border-border-control bg-surface-raised px-3 text-ink"
          >
            {units.map((u) => (
              <option key={u.id} value={u.id}>
                {u.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {error && <p className="text-sm text-error">{error}</p>}
    </div>
  );
}
