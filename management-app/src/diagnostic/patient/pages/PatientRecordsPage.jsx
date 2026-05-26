import React, { useEffect, useState } from "react";
import PatientTable from "../components/PatientTable";
import AddEditPatientModal from "../components/AddEditPatientModal";
import {
  getPatients,
  createPatient,
  updatePatient,
  deletePatient,
} from "../api/patientApi";

export default function PatientRecordsPage() {
  const [patients, setPatients] = useState([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadPatients = async () => {
    try {
      const res = await getPatients();
      setPatients(res.data || []);
    } catch (err) {
      console.error("Failed to load patients", err);
      setPatients([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPatients();
  }, []);

  const savePatient = async (data) => {
    try {
      if (editing) {
        await updatePatient(editing.patientId, data);
      } else {
        await createPatient(data);
      }
      setOpen(false);
      setEditing(null);
      loadPatients();
    } catch (err) {
      alert("Failed to save patient");
      console.error(err);
    }
  };

  const removePatient = async (id) => {
    if (!window.confirm("Delete this patient?")) return;

    try {
      await deletePatient(id);
      setPatients((prev) => prev.filter((p) => p.patientId !== id));
    } catch (err) {
      alert("Failed to delete patient");
      console.error(err);
    }
  };

  return (
    <div className="space-y-4 h-full">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Patient Records</h2>
        <button
          onClick={() => setOpen(true)}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          + Add Patient
        </button>
      </div>

      {/* 🔽 SCROLLABLE TABLE AREA */}
      <div className="border rounded-lg bg-white shadow-sm">
        <div className="max-h-[420px] overflow-y-auto overflow-x-auto">
          {loading ? (
            <div className="text-gray-500 p-4">Loading patients...</div>
          ) : (
            <PatientTable
              patients={patients}
              onEdit={(p) => {
                setEditing(p);
                setOpen(true);
              }}
              onDelete={removePatient}
            />
          )}
        </div>
      </div>

      {/* Modal */}
      <AddEditPatientModal
        isOpen={open}
        onClose={() => {
          setOpen(false);
          setEditing(null);
        }}
        onSave={savePatient}
        patient={editing}
      />
    </div>
  );
}
