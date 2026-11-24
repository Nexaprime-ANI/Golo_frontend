"use client";

import React, { useState, useEffect } from "react";
import { Clock, Calendar, Check, ChevronDown, Sparkles } from "lucide-react";

const DAYS_OF_WEEK = [
  { key: "Mon", label: "Monday", short: "Mon" },
  { key: "Tue", label: "Tuesday", short: "Tue" },
  { key: "Wed", label: "Wednesday", short: "Wed" },
  { key: "Thu", label: "Thursday", short: "Thu" },
  { key: "Fri", label: "Friday", short: "Fri" },
  { key: "Sat", label: "Saturday", short: "Sat" },
  { key: "Sun", label: "Sunday", short: "Sun" },
];

const TIME_OPTIONS = [
  "06:00 AM", "06:30 AM", "07:00 AM", "07:30 AM", "08:00 AM", "08:30 AM",
  "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "12:30 PM", "01:00 PM", "01:30 PM", "02:00 PM", "02:30 PM",
  "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM", "05:00 PM", "05:30 PM",
  "06:00 PM", "06:30 PM", "07:00 PM", "07:30 PM", "08:00 PM", "08:30 PM",
  "09:00 PM", "09:30 PM", "10:00 PM", "10:30 PM", "11:00 PM"
];

/**
 * WorkingHoursPicker Component
 * Interactive calendar/schedule picker allowing day selection,
 * opening/closing time selection, and quick presets.
 */
export default function WorkingHoursPicker({
  value = "Mon - Sat: 10:00 AM - 8:00 PM",
  onChange,
  error = null,
}) {
  const [selectedDays, setSelectedDays] = useState(["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]);
  const [openTime, setOpenTime] = useState("10:00 AM");
  const [closeTime, setCloseTime] = useState("08:00 PM");
  const [sundayClosed, setSundayClosed] = useState(true);
  const [preset, setPreset] = useState("mon-sat");
  const [isCustomMode, setIsCustomMode] = useState(false);

  // Sync initial string if matches standard format
  useEffect(() => {
    if (value && typeof value === "string") {
      if (value.toLowerCase().includes("all days") || value.toLowerCase().includes("mon - sun")) {
        setPreset("all-days");
        setSelectedDays(["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]);
        setSundayClosed(false);
      } else if (value.toLowerCase().includes("mon - fri")) {
        setPreset("mon-fri");
        setSelectedDays(["Mon", "Tue", "Wed", "Thu", "Fri"]);
        setSundayClosed(true);
      } else if (value.toLowerCase().includes("mon - sat")) {
        setPreset("mon-sat");
        setSelectedDays(["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]);
        setSundayClosed(true);
      }
    }
  }, []);

  const generateScheduleString = (days, open, close, isSunClosed) => {
    let dayString = "";
    if (days.length === 7) {
      dayString = "All Days (Mon - Sun)";
    } else if (
      days.length === 6 &&
      days.includes("Mon") &&
      days.includes("Sat") &&
      !days.includes("Sun")
    ) {
      dayString = "Mon - Sat";
    } else if (
      days.length === 5 &&
      days.includes("Mon") &&
      days.includes("Fri") &&
      !days.includes("Sat") &&
      !days.includes("Sun")
    ) {
      dayString = "Mon - Fri";
    } else {
      dayString = days.join(", ");
    }

    const base = `${dayString}: ${open} - ${close}`;
    return isSunClosed && !days.includes("Sun") && days.length < 7
      ? `${base} (Sun: Closed)`
      : base;
  };

  const handleApplyPreset = (p) => {
    setPreset(p);
    let newDays = [];
    let sunClose = false;

    if (p === "mon-sat") {
      newDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      sunClose = true;
    } else if (p === "all-days") {
      newDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
      sunClose = false;
    } else if (p === "mon-fri") {
      newDays = ["Mon", "Tue", "Wed", "Thu", "Fri"];
      sunClose = true;
    }

    setSelectedDays(newDays);
    setSundayClosed(sunClose);
    const result = generateScheduleString(newDays, openTime, closeTime, sunClose);
    onChange(result);
  };

  const toggleDay = (dayKey) => {
    setPreset("custom");
    let nextDays;
    if (selectedDays.includes(dayKey)) {
      nextDays = selectedDays.filter((d) => d !== dayKey);
    } else {
      nextDays = [...selectedDays, dayKey];
    }
    setSelectedDays(nextDays);
    const sunClose = !nextDays.includes("Sun");
    setSundayClosed(sunClose);
    const result = generateScheduleString(nextDays, openTime, closeTime, sunClose);
    onChange(result);
  };

  const handleOpenTimeChange = (t) => {
    setOpenTime(t);
    const result = generateScheduleString(selectedDays, t, closeTime, sundayClosed);
    onChange(result);
  };

  const handleCloseTimeChange = (t) => {
    setCloseTime(t);
    const result = generateScheduleString(selectedDays, openTime, t, sundayClosed);
    onChange(result);
  };

  return (
    <div className="space-y-3">
      {/* Label and Live Result Badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <label className="block text-xs font-bold text-gray-700">
          Working Hours / Weekly Schedule <span className="text-rose-500">*</span>
        </label>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800">
          <Clock size={12} className="text-emerald-700" />
          <span>{value || generateScheduleString(selectedDays, openTime, closeTime, sundayClosed)}</span>
        </span>
      </div>

      {/* Main Container Card */}
      <div
        className={`bg-gray-50/80 rounded-2xl border p-4 space-y-4 transition-all ${
          error ? "border-rose-400" : "border-gray-200"
        }`}
      >
        {/* Preset Selection Buttons */}
        <div>
          <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-2">
            Schedule Presets
          </span>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleApplyPreset("mon-sat")}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                preset === "mon-sat"
                  ? "bg-[#0e623b] text-white shadow-2xs"
                  : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-100"
              }`}
            >
              Mon – Sat (Standard)
            </button>
            <button
              type="button"
              onClick={() => handleApplyPreset("all-days")}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                preset === "all-days"
                  ? "bg-[#0e623b] text-white shadow-2xs"
                  : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-100"
              }`}
            >
              All 7 Days (Open Daily)
            </button>
            <button
              type="button"
              onClick={() => handleApplyPreset("mon-fri")}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                preset === "mon-fri"
                  ? "bg-[#0e623b] text-white shadow-2xs"
                  : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-100"
              }`}
            >
              Mon – Fri (Weekdays)
            </button>
          </div>
        </div>

        {/* Days of Week Badges */}
        <div>
          <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-2">
            Select Active Operating Days
          </span>
          <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
            {DAYS_OF_WEEK.map((d) => {
              const isSelected = selectedDays.includes(d.key);
              return (
                <button
                  key={d.key}
                  type="button"
                  onClick={() => toggleDay(d.key)}
                  className={`py-2 px-1 rounded-xl text-xs font-bold transition-all flex flex-col items-center justify-center cursor-pointer ${
                    isSelected
                      ? "bg-emerald-600 text-white shadow-2xs ring-2 ring-emerald-200"
                      : "bg-white text-gray-400 border border-gray-200 hover:bg-gray-100 hover:text-gray-600"
                  }`}
                >
                  <span>{d.short}</span>
                  <span className="text-[9px] font-normal opacity-80 mt-0.5">
                    {isSelected ? "Open" : "Off"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Time Selection Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 border-t border-gray-200/80">
          {/* Opening Time */}
          <div>
            <label className="block text-[11px] font-bold text-gray-600 mb-1">
              Opening Time
            </label>
            <div className="relative">
              <select
                value={openTime}
                onChange={(e) => handleOpenTimeChange(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm font-semibold text-gray-900 focus:outline-none focus:border-emerald-600 cursor-pointer appearance-none pr-8"
              >
                {TIME_OPTIONS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={14}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
              />
            </div>
          </div>

          {/* Closing Time */}
          <div>
            <label className="block text-[11px] font-bold text-gray-600 mb-1">
              Closing Time
            </label>
            <div className="relative">
              <select
                value={closeTime}
                onChange={(e) => handleCloseTimeChange(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm font-semibold text-gray-900 focus:outline-none focus:border-emerald-600 cursor-pointer appearance-none pr-8"
              >
                {TIME_OPTIONS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={14}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
              />
            </div>
          </div>
        </div>
      </div>

      {error && (
        <p className="text-xs text-rose-500 font-medium">
          {error}
        </p>
      )}
    </div>
  );
}
