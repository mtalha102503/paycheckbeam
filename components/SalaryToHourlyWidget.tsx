"use client";

import { useMemo, useState } from "react";

function money(n: number): string {
  return n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

type Mode = "salary" | "hourly";

export default function SalaryToHourlyWidget() {
  const [mode, setMode] = useState<Mode>("salary");
  const [amount, setAmount] = useState("60000");
  const [hoursPerWeek, setHoursPerWeek] = useState("40");
  const [weeksPerYear, setWeeksPerYear] = useState("52");

  const result = useMemo(() => {
    const parseNum = (s: string) => {
      const cleaned = s.replace(/[$,\s]/g, "");
      return cleaned === "" ? NaN : Number(cleaned);
    };
    const a = parseNum(amount);
    const h = parseNum(hoursPerWeek);
    const w = parseNum(weeksPerYear);
    if (
      !Number.isFinite(a) ||
      a <= 0 ||
      !Number.isFinite(h) ||
      h <= 0 ||
      !Number.isFinite(w) ||
      w <= 0
    ) {
      return null;
    }
    const totalHours = h * w;
    if (mode === "salary") {
      const hourly = a / totalHours;
      return {
        headline: { label: "Hourly rate", value: money(hourly), num: hourly },
        rows: [
          { label: "Weekly", value: money(hourly * h) },
          { label: "Biweekly", value: money(hourly * h * 2) },
          { label: "Monthly", value: money(a / 12) },
        ],
      };
    }
    const annual = a * totalHours;
    return {
      headline: { label: "Annual salary", value: money(annual), num: annual },
      rows: [
        { label: "Weekly", value: money(a * h) },
        { label: "Biweekly", value: money(a * h * 2) },
        { label: "Monthly", value: money(annual / 12) },
      ],
    };
  }, [mode, amount, hoursPerWeek, weeksPerYear]);

  function switchMode(next: Mode) {
    if (next !== mode && result) {
      setAmount(String(round2(result.headline.num)));
    }
    setMode(next);
  }

  const inputClass =
    "mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-blue-500 focus:outline-none";

  return (
    <div className="mt-6 rounded-2xl border border-blue-600/30 bg-blue-50 p-5">
      <p className="text-sm font-extrabold uppercase tracking-wide text-blue-700">
        Salary to hourly calculator
      </p>
      <div className="mt-3 inline-flex rounded-full border border-blue-200 bg-white p-1">
        <button
          type="button"
          onClick={() => switchMode("salary")}
          aria-pressed={mode === "salary"}
          className={`rounded-full px-4 py-2 text-sm font-bold transition ${
            mode === "salary"
              ? "bg-blue-600 text-white"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          Salary → Hourly
        </button>
        <button
          type="button"
          onClick={() => switchMode("hourly")}
          aria-pressed={mode === "hourly"}
          className={`rounded-full px-4 py-2 text-sm font-bold transition ${
            mode === "hourly"
              ? "bg-blue-600 text-white"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          Hourly → Salary
        </button>
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <label className="block text-sm font-semibold text-slate-700">
          {mode === "salary" ? "Annual salary" : "Hourly rate"}
          <span className="relative block">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 font-semibold text-slate-400">
              $
            </span>
            <input
              type="text"
              inputMode="decimal"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              aria-label={
                mode === "salary" ? "Annual salary" : "Hourly rate"
              }
              className={`${inputClass} pl-7`}
            />
          </span>
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Hours per week
          <input
            type="text"
            inputMode="decimal"
            value={hoursPerWeek}
            onChange={(e) => setHoursPerWeek(e.target.value)}
            aria-label="Hours per week"
            className={inputClass}
          />
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Paid weeks per year
          <input
            type="text"
            inputMode="decimal"
            value={weeksPerYear}
            onChange={(e) => setWeeksPerYear(e.target.value)}
            aria-label="Paid weeks per year"
            className={inputClass}
          />
        </label>
      </div>
      {result ? (
        <div className="mt-4 grid gap-3 sm:grid-cols-4">
          <div className="rounded-xl bg-blue-600 p-4 text-white">
            <p className="text-xs font-bold uppercase tracking-wide text-blue-100">
              {result.headline.label}
            </p>
            <p className="mt-1 text-2xl font-extrabold">
              {result.headline.value}
            </p>
          </div>
          {result.rows.map((row) => (
            <div
              key={row.label}
              className="rounded-xl border border-blue-200 bg-white p-4"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {row.label}
              </p>
              <p className="mt-1 text-lg font-extrabold text-slate-900">
                {row.value}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-4 text-sm font-semibold text-slate-600">
          Enter numbers above 0 to see your converted rate.
        </p>
      )}
      <p className="mt-3 text-xs leading-relaxed text-slate-500">
        Gross pay, before tax — the same formula as this guide:{" "}
        {mode === "salary"
          ? "salary ÷ (hours per week × paid weeks per year)"
          : "hourly rate × hours per week × paid weeks per year"}
        . Unpaid weeks are not paid weeks: subtract them above.
      </p>
    </div>
  );
}
