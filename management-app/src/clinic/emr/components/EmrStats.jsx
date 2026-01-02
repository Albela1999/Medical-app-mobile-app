// src/clinic/emr/components/EmrStats.jsx
import React from "react";

/**
 * stats = { activePatients, totalRecords, todayVisits, followUpDue, avgBpSystolic, avgBpDiastolic, avgPulse, avgTemp, avgSpO2 }
 */
export default function EmrStats({ stats = {} }) {
  return (
    <div className="space-y-4 mb-4">
      {/* TOP STATS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl shadow-md text-white bg-gradient-to-r from-indigo-600 to-violet-600">
          <div className="text-xs opacity-80">Active Patients</div>
          <div className="text-2xl font-bold">{stats.activePatients ?? 0}</div>
        </div>
        <div className="p-4 rounded-xl shadow-md text-white bg-gradient-to-r from-emerald-500 to-teal-500">
          <div className="text-xs opacity-80">Total EMR Records</div>
          <div className="text-2xl font-bold">{stats.totalRecords ?? 0}</div>
        </div>
        <div className="p-4 rounded-xl shadow-md text-white bg-gradient-to-r from-cyan-500 to-indigo-500">
          <div className="text-xs opacity-80">Today's Visits</div>
          <div className="text-2xl font-bold">{stats.todayVisits ?? 0}</div>
        </div>
        <div className="p-4 rounded-xl shadow-md text-white bg-gradient-to-r from-violet-600 to-pink-600">
          <div className="text-xs opacity-80">Follow-Up Due</div>
          <div className="text-2xl font-bold">{stats.followUpDue ?? 0}</div>
        </div>
      </div>

      {/* --------------------------------------- */}
      {/* COMMENTED OUT: AVG BP / PULSE / TEMP / SPO2 */}
      {/* --------------------------------------- */}

      {/*
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <div className="p-3 rounded-lg shadow-sm bg-white/60 border">
          <div className="text-xs opacity-80">Avg BP</div>
          <div className="text-lg font-medium">
            {stats.avgBpSystolic ? `${Math.round(stats.avgBpSystolic)}/${Math.round(stats.avgBpDiastolic)}` : "—"}
          </div>
        </div>
        <div className="p-3 rounded-lg shadow-sm bg-white/60 border">
          <div className="text-xs opacity-80">Avg Pulse</div>
          <div className="text-lg font-medium">
            {stats.avgPulse ? `${Math.round(stats.avgPulse)} bpm` : "—"}
          </div>
        </div>
        <div className="p-3 rounded-lg shadow-sm bg-white/60 border">
          <div className="text-xs opacity-80">Avg Temp</div>
          <div className="text-lg font-medium">
            {stats.avgTemp ? `${stats.avgTemp.toFixed(1)} °C` : "—"}
          </div>
        </div>
        <div className="p-3 rounded-lg shadow-sm bg-white/60 border">
          <div className="text-xs opacity-80">Avg SpO₂</div>
          <div className="text-lg font-medium">
            {stats.avgSpO2 ? `${Math.round(stats.avgSpO2)} %` : "—"}
          </div>
        </div>
      </div>
      */}

    </div>
  );
}
