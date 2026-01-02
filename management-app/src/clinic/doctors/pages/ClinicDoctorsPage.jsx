// /doctors/pages/ClinicDoctorsPage.jsx
import React, { useState, useEffect, useMemo } from "react";
import {
  getAllDoctors,
  createDoctor,
  updateDoctor,
  deleteDoctor,
} from "../api/clinicDoctorApi";

import DoctorCard from "../components/DoctorCard.jsx";
import AddDoctorModal from "../components/AddDoctorModal.jsx";
import EditDoctorModal from "../components/EditDoctorModal.jsx";
import DeleteConfirmModal from "../components/DeleteConfirmModal.jsx";

export default function ClinicDoctorsPage() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [editDoctor, setEditDoctor] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  // 🔥 normalize weekly schedule coming from XML/JSON mixed format
  const normalizeSchedule = (sch) => {
    if (!sch) return {};

    const out = {};

    Object.keys(sch).forEach((key) => {
      const lower = key.toLowerCase();

      // sch[key] can be "10:00 AM" OR ["10:00 AM", "12:00 PM"]
      let val = sch[key];

      if (Array.isArray(val)) {
        out[lower] = val;
      } else {
        out[lower] = [val]; // convert single item into array
      }
    });

    return out;
  };

  const loadDoctors = async () => {
    setLoading(true);
    try {
      let data = await getAllDoctors();

      // 🔥 Normalize data for frontend
      const fixed = data.map((d) => ({
        ...d,
        weekly_schedule: normalizeSchedule(
          d.weekly_schedule ?? d.weeklySchedule ?? {}
        ),
      }));

      setDoctors(fixed);
    } catch (e) {
      console.error("Failed to load doctors", e);
      setDoctors([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDoctors();
  }, []);

  const normalizeName = (d) =>
    `${d.first_name || ""} ${d.last_name || ""}`.trim();

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return doctors;

    return doctors.filter((d) => {
      const name = normalizeName(d).toLowerCase();
      const dept = (d.department || "").toLowerCase();
      const phone = (d.contact_number || "").toLowerCase();

      return name.includes(q) || dept.includes(q) || phone.includes(q);
    });
  }, [search, doctors]);

  const handleAdd = async (payload) => {
    try {
      await createDoctor(payload);
      setShowAdd(false);
      loadDoctors();
    } catch (e) {
      console.error("Create doctor error:", e);
      alert("Failed to create doctor");
    }
  };

  const handleEditSave = async (id, payload) => {
    try {
      await updateDoctor(id, payload);
      setEditDoctor(null);
      loadDoctors();
    } catch (e) {
      console.error("Update doctor error:", e);
      alert("Failed to update doctor");
    }
  };

  const handleDeleteConfirm = async (id) => {
    try {
      await deleteDoctor(id);
      setDeleteTarget(null);
      loadDoctors();
    } catch (e) {
      console.error("Delete doctor error:", e);
      alert("Failed to delete doctor");
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">Doctor Management</h2>

        <button
          onClick={() => setShowAdd(true)}
          className="px-4 py-2 bg-indigo-600 text-white rounded-md shadow"
        >
          + Add Doctor
        </button>
      </div>

      <input
        type="search"
        placeholder="Search doctor by name, department or phone..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border rounded-md p-3 mb-4"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-h-[70vh] overflow-auto pr-4">
        {loading && <div className="text-gray-500">Loading...</div>}
        {!loading && filtered.length === 0 && (
          <div className="text-gray-500">No doctors found.</div>
        )}

        {filtered.map((d) => (
          <DoctorCard
            key={d.doctorUuid || d.doctor_uuid}
            doctor={d}
            onEdit={(id) => {
              const doc =
                doctors.find((x) => x.doctorUuid === id || x.doctor_uuid === id) ??
                null;
              setEditDoctor(doc);
            }}
            onDelete={(id) => {
              const doc =
                doctors.find((x) => x.doctorUuid === id || x.doctor_uuid === id) ??
                null;
              setDeleteTarget(doc);
            }}
          />
        ))}
      </div>

      {showAdd && (
        <AddDoctorModal onClose={() => setShowAdd(false)} onSave={handleAdd} />
      )}

      {editDoctor && (
        <EditDoctorModal
          doctor={editDoctor}
          onClose={() => setEditDoctor(null)}
          onSave={(payload) =>
            handleEditSave(editDoctor.doctorUuid || editDoctor.doctor_uuid, payload)
          }
        />
      )}

      {deleteTarget && (
        <DeleteConfirmModal
          title="Delete Doctor"
          message={`Are you sure you want to delete Dr. ${deleteTarget.first_name} ${deleteTarget.last_name}?`}
          onCancel={() => setDeleteTarget(null)}
          onConfirm={() =>
            handleDeleteConfirm(
              deleteTarget.doctorUuid || deleteTarget.doctor_uuid
            )
          }
        />
      )}
    </div>
  );
}
