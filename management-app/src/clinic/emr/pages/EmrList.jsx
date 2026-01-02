// src/clinic/emr/pages/EmrList.jsx
import React, { useEffect, useState } from "react";
import { Eye, Pencil, Trash2 } from "lucide-react";
import EmrFilters from "../components/EmrFilters";
import EmrStats from "../components/EmrStats";
import { getAllEmr, deleteEmr } from "../api/emrApi";

export default function EmrList({ onAdd, onEdit, onView, refreshKey = 0 }) {
  const [records, setRecords] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [stats, setStats] = useState({});
  const [filters, setFilters] = useState({});
  const [deleteId, setDeleteId] = useState(null);

  /* ---------------- LOAD ---------------- */
  const load = async () => {
    try {
      const res = await getAllEmr();
      const data = res?.data || res || [];
      setRecords(data);
      computeStats(data);
    } catch (err) {
      console.error("Load failed", err);
      setRecords([]);
      setFiltered([]);
      setStats({});
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line
  }, [refreshKey]);

  useEffect(() => {
    applyFilter();
    // eslint-disable-next-line
  }, [records, filters]);

  /* ---------------- STATS ---------------- */
  function computeStats(data) {
    const today = new Date().toISOString().split("T")[0];

    setStats({
      activePatients: new Set(data.map(d => d.patientName)).size,
      totalRecords: data.length,
      todayVisits: data.filter(d => d.visitDate === today).length,
      followUpDue: data.filter(d => d.followUp === today).length,
    });
  }

  /* ---------------- FILTER ---------------- */
  function applyFilter() {
    let out = [...records];

    if (filters.search) {
      const q = filters.search.toLowerCase();
      out = out.filter(r =>
        (r.patientName || "").toLowerCase().includes(q) ||
        (r.diagnosis || "").toLowerCase().includes(q)
      );
    }

    if (filters.doctor) {
      const q = filters.doctor.toLowerCase();
      out = out.filter(r => (r.doctorName || "").toLowerCase().includes(q));
    }

    if (filters.startDate) out = out.filter(r => r.visitDate >= filters.startDate);
    if (filters.endDate) out = out.filter(r => r.visitDate <= filters.endDate);

    out.sort((a, b) => (b.visitDate || "").localeCompare(a.visitDate || ""));
    setFiltered(out);
  }

  /* ---------------- DELETE ---------------- */
  const doDelete = async () => {
    try {
      await deleteEmr(deleteId);
      setDeleteId(null);
      load();
    } catch (err) {
      console.error("Delete failed", err);
      alert("Failed to delete EMR");
      setDeleteId(null);
    }
  };

  return (
    <div className="p-6">
      <EmrStats stats={stats} />

      <div className="flex justify-between items-start gap-4 mt-4">
        <EmrFilters onChange={setFilters} />

        <button
          onClick={onAdd}
          className="px-4 py-2 bg-green-600 text-white rounded-xl shadow hover:bg-green-700 transition"
        >
          + New EMR
        </button>
      </div>

      {/* ---------------- LIST ---------------- */}
      <div className="mt-6 max-h-[65vh] overflow-y-auto pr-2">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map(r => (
            <article
              key={r.id}
              className="
                relative group
                p-5 rounded-2xl border
                bg-white
                shadow-md
                transition-all duration-300 ease-out
                hover:-translate-y-1
                hover:shadow-2xl
                hover:bg-gradient-to-br
                hover:from-yellow-100 hover:via-amber-50 hover:to-sky-100
              "
            >
              {/* Actions */}
              <div className="absolute top-4 right-4 flex gap-3 opacity-80 group-hover:opacity-100 transition">
                <Eye
                  className="w-5 h-5 text-blue-600 cursor-pointer hover:scale-110 transition"
                  onClick={() => onView(r)}
                />
                <Pencil
                  className="w-5 h-5 text-green-600 cursor-pointer hover:scale-110 transition"
                  onClick={() => onEdit(r)}
                />
                <Trash2
                  className="w-5 h-5 text-red-600 cursor-pointer hover:scale-110 transition"
                  onClick={() => setDeleteId(r.id)}
                />
              </div>

              <h3 className="text-lg font-semibold text-gray-800">
                {r.patientName}
              </h3>
              <p className="text-sm text-gray-600">
                Visit: {r.visitDate} · Dr. {r.doctorName}
              </p>

              <div className="mt-3 text-sm space-y-1">
                <div><b>Chief Complaint:</b> {r.chiefComplaint || "—"}</div>
                <div><b>Diagnosis:</b> {r.diagnosis || "—"}</div>
                <div><b>Treatment:</b> {r.treatment || "—"}</div>

                {/* ---- VITALS ---- */}
                <div
                  className="
                    mt-3 rounded-xl p-3
                    bg-blue-50 border
                    grid grid-cols-2 gap-2 text-xs
                    transition
                    group-hover:bg-white/70
                  "
                >
                  <div>
                    <b>BP</b>
                    <div>{r.bpSystolic ?? "—"}/{r.bpDiastolic ?? "—"} mmHg</div>
                  </div>
                  <div>
                    <b>Pulse</b>
                    <div>{r.pulse ?? "—"} bpm</div>
                  </div>
                  <div>
                    <b>Temp</b>
                    <div>{r.temperature ?? "—"} °C</div>
                  </div>
                  <div>
                    <b>SpO₂</b>
                    <div>{r.oxygenSaturation ?? "—"} %</div>
                  </div>
                </div>

                <div className="text-xs text-gray-500 mt-2">
                  <b>Follow-up:</b> {r.followUp || "None"}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {filtered.length === 0 && (
        <div className="mt-6 text-center text-gray-500">
          No records found
        </div>
      )}

      {/* ---------------- DELETE MODAL ---------------- */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setDeleteId(null)}
          />

          <div className="relative bg-white rounded-xl p-6 shadow-xl w-80 z-50">
            <h3 className="text-lg font-semibold">Delete EMR?</h3>
            <p className="text-sm text-gray-600 mt-2">
              This action is irreversible.
            </p>

            <div className="flex justify-end gap-3 mt-4">
              <button
                onClick={() => setDeleteId(null)}
                className="px-3 py-1 border rounded"
              >
                Cancel
              </button>
              <button
                onClick={doDelete}
                className="px-3 py-1 bg-red-600 text-white rounded"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
