// src/clinic/emr/components/EmrFilters.jsx
import React, { useEffect, useState } from "react";
import { Search } from "lucide-react";

export default function EmrFilters({ onChange }) {
  const [state, setState] = useState({
    search: "",
    startDate: "",
    endDate: "",
    sort: "newest",
  });

  useEffect(() => {
    onChange && onChange(state);
  }, [state]);

  return (
    <div className="w-full bg-white/80 backdrop-blur-xl border border-gray-200 rounded-2xl shadow-sm p-4">

      {/* Search + Sorting */}
      <div className="flex items-center gap-2 mb-2">
        <div className="flex items-center bg-gray-100 px-3 py-2 rounded-xl flex-1 shadow-inner">
          <Search className="w-5 h-5 text-gray-500" />
          <input
            placeholder="Search by patient, complaint or diagnosis..."
            value={state.search}
            onChange={(e) => setState({ ...state, search: e.target.value })}
            className="bg-transparent outline-none ml-2 flex-1 text-gray-700"
          />
        </div>

        <select
          value={state.sort}
          onChange={(e) => setState({ ...state, sort: e.target.value })}
          className="px-3 py-2 rounded-xl bg-gray-100 shadow-inner text-gray-700 border"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="patient_asc">Patient A → Z</option>
          <option value="patient_desc">Patient Z → A</option>
        </select>
      </div>

      {/* ------------------------------------------------- */}
      {/* DATE FILTERS REMOVED (Commented Out Completely)   */}
      {/* ------------------------------------------------- */}

      {/*
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
        <div className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-xl shadow-inner">
          <Calendar className="w-4 h-4 text-gray-500" />
          <input
            type="date"
            value={state.startDate}
            onChange={(e) => setState({ ...state, startDate: e.target.value })}
            className="bg-transparent outline-none flex-1 text-gray-700"
          />
        </div>

        <div className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-xl shadow-inner">
          <Calendar className="w-4 h-4 text-gray-500" />
          <input
            type="date"
            value={state.endDate}
            onChange={(e) => setState({ ...state, endDate: e.target.value })}
            className="bg-transparent outline-none flex-1 text-gray-700"
          />
        </div>
      </div>
      */}

    </div>
  );
}
