// /doctors/components/ScheduleEditor.jsx
import React from "react";

/**
 * props:
 *  - schedule: { monday: ["9AM-12PM", "5PM-8PM"], ...}
 *  - onChange: fn(newSchedule)
 */
const DAYS = ["monday","tuesday","wednesday","thursday","friday","saturday","sunday"];

export default function ScheduleEditor({ schedule = {}, onChange }) {
  const updateDay = (day, idx, val) => {
    const arr = Array.isArray(schedule[day]) ? [...schedule[day]] : [];
    arr[idx] = val;
    onChange({ ...schedule, [day]: arr.filter(Boolean) });
  };

  const addSlot = (day) => {
    const arr = Array.isArray(schedule[day]) ? [...schedule[day]] : [];
    arr.push("");
    onChange({ ...schedule, [day]: arr });
  };

  const removeSlot = (day, idx) => {
    const arr = Array.isArray(schedule[day]) ? [...schedule[day]] : [];
    arr.splice(idx, 1);
    onChange({ ...schedule, [day]: arr });
  };

  return (
    <div>
      <div className="grid grid-cols-2 gap-3">
        {DAYS.map(day => {
          const arr = schedule[day] || [];
          return (
            <div key={day} className="bg-gray-50 p-3 rounded">
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold">{day.charAt(0).toUpperCase()+day.slice(1)}</div>
                <button onClick={() => addSlot(day)} type="button" className="text-xs text-indigo-600">+ slot</button>
              </div>

              <div className="mt-2 space-y-2">
                {arr.length === 0 && <div className="text-xs text-gray-400">No slots</div>}
                {arr.map((s, i) => (
                  <div key={i} className="flex gap-2">
                    <input
                      value={s}
                      onChange={(e) => updateDay(day, i, e.target.value)}
                      className="flex-1 border p-1 rounded"
                      placeholder="e.g. 9AM-12PM"
                    />
                    <button type="button" onClick={() => removeSlot(day, i)} className="px-2 rounded bg-red-500 text-white text-xs">x</button>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
