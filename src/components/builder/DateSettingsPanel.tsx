"use client";

import { useBuilderStore } from "@/store/builderStore";
import { DateFormat, DatePosition } from "@/types";
import { cn } from "@/lib/utils";
import { getTodayISO } from "@/lib/utils";

const DATE_FORMATS: { value: DateFormat; example: string }[] = [
  { value: "long", example: "June 8, 2026" },
  { value: "day-month-year", example: "08 June 2026" },
  { value: "iso", example: "2026-06-08" },
  { value: "slash", example: "08/06/2026" },
  { value: "full-day", example: "Monday, June 8, 2026" },
];

const DATE_POSITIONS: { value: DatePosition; label: string }[] = [
  { value: "above-title", label: "Above title" },
  { value: "below-title", label: "Below title" },
];

export function DateSettingsPanel() {
  const { dateSettings, setDateSettings } = useBuilderStore();

  return (
    <div className="space-y-4">
      {/* Enable toggle */}
      <label className="flex items-center gap-3 cursor-pointer">
        <div
          onClick={() => setDateSettings({ enabled: !dateSettings.enabled })}
          className={cn(
            "relative w-10 h-5 rounded-full transition-colors",
            dateSettings.enabled ? "bg-blue-600" : "bg-gray-300"
          )}
        >
          <div
            className={cn(
              "absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform",
              dateSettings.enabled ? "translate-x-5" : "translate-x-0.5"
            )}
          />
        </div>
        <span className="text-sm font-medium text-gray-700">
          Date {dateSettings.enabled ? "ON" : "OFF"}
        </span>
      </label>

      {dateSettings.enabled && (
        <>
          {/* Use today vs custom */}
          <div className="flex gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="date-source"
                checked={dateSettings.useToday}
                onChange={() => setDateSettings({ useToday: true })}
                className="accent-blue-600"
              />
              <span className="text-sm text-gray-700">Today's date</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="date-source"
                checked={!dateSettings.useToday}
                onChange={() => setDateSettings({ useToday: false })}
                className="accent-blue-600"
              />
              <span className="text-sm text-gray-700">Custom date</span>
            </label>
          </div>

          {!dateSettings.useToday && (
            <input
              type="date"
              value={dateSettings.customDate || getTodayISO()}
              onChange={(e) => setDateSettings({ customDate: e.target.value })}
              className="w-full text-sm border border-gray-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          )}

          {/* Format */}
          <div>
            <label className="text-xs font-medium text-gray-600 block mb-2">Date Format</label>
            <div className="space-y-1.5">
              {DATE_FORMATS.map((f) => (
                <label key={f.value} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="date-format"
                    checked={dateSettings.format === f.value}
                    onChange={() => setDateSettings({ format: f.value })}
                    className="accent-blue-600"
                  />
                  <span className="text-sm text-gray-700">{f.example}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Position */}
          <div>
            <label className="text-xs font-medium text-gray-600 block mb-2">Position</label>
            <div className="flex gap-2">
              {DATE_POSITIONS.map((p) => (
                <button
                  key={p.value}
                  onClick={() => setDateSettings({ position: p.value })}
                  className={cn(
                    "flex-1 py-1.5 text-xs border rounded-md transition-colors",
                    dateSettings.position === p.value
                      ? "bg-blue-600 text-white border-blue-600"
                      : "border-gray-200 text-gray-600 hover:border-blue-300"
                  )}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Prefix */}
          <div>
            <label className="text-xs font-medium text-gray-600 block mb-1">
              Date Prefix{" "}
              <span className="text-gray-400 font-normal">(optional, e.g. "Published:")</span>
            </label>
            <input
              type="text"
              value={dateSettings.prefix}
              onChange={(e) => setDateSettings({ prefix: e.target.value })}
              placeholder="Published:"
              className="w-full text-sm border border-gray-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </>
      )}
    </div>
  );
}
