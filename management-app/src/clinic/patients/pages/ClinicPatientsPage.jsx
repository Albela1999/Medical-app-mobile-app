// ClinicPatientsPage.jsx
import React, { useEffect, useState, useMemo } from "react";
import {
  getAllPatients,
  createPatient,
  updatePatient,
  deletePatient,
} from "../api/clinicPatientApi";

import PatientCard from "../components/PatientCard";
import AddPatientModal from "../components/AddPatientModal";
import EditPatientModal from "../components/EditPatientModal";
import ViewPatientModal from "../components/ViewPatientModal";
import DeleteConfirm from "../components/DeleteConfirmModal";

export default function ClinicPatientsPage() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [editPatient, setEditPatient] = useState(null);
  const [viewPatient, setViewPatient] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadPatients = async () => {
    setLoading(true);
    try {
      const data = await getAllPatients();
      setPatients(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error("Failed to load patients", e);
      setPatients([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPatients();
  }, []);

  const normalizeName = (p) => {
    if (!p) return "";
    return `${p.first_name || ""} ${p.last_name || ""}`.trim();
  };

  const stats = useMemo(() => {
    const total = patients.length;
    const abha = patients.filter((p) => Boolean(p.abha_id)).length;
    const insured = patients.filter((p) => p.insurance_status === true).length;
    const critical = patients.filter((p) => p.critical_case_status === true).length;
    return { total, abha, insured, critical };
  }, [patients]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return patients;

    return patients.filter((p) => {
      const name = normalizeName(p).toLowerCase();
      const phone = (p.contact_phone || "").toLowerCase();
      const id = (p.patient_uuid || "").toLowerCase();
      return name.includes(q) || phone.includes(q) || id.includes(q);
    });
  }, [patients, search]);

  const handleAdd = async (payload) => {
    try {
      await createPatient(payload);
      setShowAdd(false);
      loadPatients();
    } catch (e) {
      console.error("Create patient error:", e);
      alert("Failed to create patient");
    }
  };

  // ✅ FIXED — CORRECT update handler
  const handleEdit = async (id, payload) => {
    try {
      await updatePatient(id, payload);
      setEditPatient(null);
      loadPatients();
    } catch (e) {
      console.error("Update patient error:", e);
      alert("Failed to update patient");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deletePatient(id);
      setDeleteTarget(null);
      loadPatients();
    } catch (e) {
      console.error("Delete patient error:", e);
      alert("Failed to delete patient");
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-2xl font-semibold">Patient Registry</h2>
        <button
          onClick={() => setShowAdd(true)}
          className="px-4 py-2 bg-indigo-600 text-white rounded-md shadow"
        >
          + Register Patient
        </button>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        <StatCard title="Total Patients" value={stats.total} color="blue" />
        <StatCard title="ABHA Registered" value={stats.abha} color="green" />
        <StatCard title="Insured" value={stats.insured} color="yellow" />
        <StatCard title="Critical Cases" value={stats.critical} color="red" />
      </div>

      <div className="mb-4">
        <input
          type="search"
          placeholder="Search patient by name, id or phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border rounded-md p-3 focus:ring-2 focus:ring-indigo-300 outline-none"
        />
      </div>

      <div className="max-h-[60vh] overflow-auto space-y-4 pr-4">
        {loading && <div className="text-gray-500">Loading...</div>}
        {!loading && filtered.length === 0 && (
          <div className="text-gray-500">No patients found.</div>
        )}

        {filtered.map((p) => (
          <PatientCard
            key={p.patient_uuid}
            patient={p}
            onView={() => setViewPatient(p)}
            onEdit={() => setEditPatient(p)}
            onDelete={() => setDeleteTarget(p)}
          />
        ))}
      </div>

      {showAdd && (
        <AddPatientModal
          onClose={() => setShowAdd(false)}
          onSave={handleAdd}
        />
      )}

      {editPatient && (
        <EditPatientModal
          patient={editPatient}
          onClose={() => setEditPatient(null)}
          // ✅ HIGHLY IMPORTANT FIX
          onSave={(form) => handleEdit(editPatient.patient_uuid, form)}
        />
      )}

      {viewPatient && (
        <ViewPatientModal
          patient={viewPatient}
          onClose={() => setViewPatient(null)}
        />
      )}

      {deleteTarget && (
        <DeleteConfirm
          title="Delete patient"
          message={`Are you sure you want to delete ${deleteTarget.first_name || "this patient"}?`}
          onCancel={() => setDeleteTarget(null)}
          onConfirm={() => handleDelete(deleteTarget.patient_uuid)}
        />
      )}
    </div>
  );
}

function StatCard({ title, value, color = "blue" }) {
  const colors = {
    blue: ["bg-blue-50", "border-blue-100", "text-blue-800"],
    green: ["bg-green-50", "border-green-100", "text-green-800"],
    yellow: ["bg-yellow-50", "border-yellow-100", "text-yellow-800"],
    red: ["bg-red-50", "border-red-100", "text-red-800"],
  }[color];

  return (
    <div className={`${colors[0]} ${colors[1]} border rounded-lg p-4`}>
      <p className="text-sm text-gray-600">{title}</p>
      <div className={`text-2xl font-bold ${colors[2]} mt-2`}>{value}</div>
    </div>
  );
}
