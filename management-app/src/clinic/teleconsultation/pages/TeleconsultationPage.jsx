import React, { useEffect, useState } from "react";

import {
  getSessions,
  deleteSession,
  createSession,
} from "../api/teleApi";

// Correct imports based on your folder structure
import { getAllPatients } from "../../patients/api/clinicPatientApi.js";
import { getAllDoctors } from "../../doctors/api/clinicDoctorApi.js";

import AddTeleModal from "../components/AddTeleModal";
import TeleconsultationTable from "../components/TeleconsultationTable";
import ViewTeleModal from "../components/ViewTeleModal";

import { FiPlus } from "react-icons/fi";

export default function TeleconsultationPage() {
  const [sessions, setSessions] = useState([]);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);

  const [selected, setSelected] = useState(null);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isAddOpen, setIsAddOpen] = useState(false);

  // 🔥 Load all sessions + patients + doctors
  const loadData = async () => {
    try {
      const s = await getSessions();
      const p = await getAllPatients();
      const d = await getAllDoctors();

      setSessions(s.data || []);
      setPatients(p || []);
      setDoctors(d || []);
    } catch (err) {
      console.error("Teleconsultation load failed:", err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // 🔥 Attach names using uuid mapping
  const sessionsWithNames = sessions.map((s) => {
    const patient = patients.find(
      (p) => p.patient_uuid === s.patientUuid
    );
    const doctor = doctors.find(
      (d) => d.doctor_uuid === s.doctorUuid
    );

    return {
      ...s,
      patientName: patient
        ? `${patient.first_name} ${patient.last_name}`
        : "Unknown",

      doctorName: doctor
        ? `${doctor.first_name} ${doctor.last_name}`
        : "Unknown",
    };
  });

  // 🔥 Handle create session
  const handleCreate = async (data) => {
    try {
      const finalPayload = {
        ...data,
        status: "Scheduled", // important: backend requires non-null status
      };

      await createSession(finalPayload);
      setIsAddOpen(false);
      loadData();
    } catch (err) {
      console.error("Create session error:", err);
    }
  };

  return (
    <div className="p-6">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Teleconsultation</h1>

        <button
          onClick={() => setIsAddOpen(true)}
          className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg"
        >
          <FiPlus /> Schedule Session
        </button>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-xl shadow p-4">
        <TeleconsultationTable
          data={sessionsWithNames}
          onView={(row) => {
            setSelected(row);
            setIsViewOpen(true);
          }}
          onDelete={(id) => deleteSession(id).then(loadData())}
        />
      </div>

      {/* VIEW MODAL */}
      {isViewOpen && (
        <ViewTeleModal
          session={selected}
          onClose={() => setIsViewOpen(false)}
        />
      )}

      {/* ADD / SCHEDULE MODAL */}
      {isAddOpen && (
        <AddTeleModal
          patients={patients}
          doctors={doctors}
          onSubmit={handleCreate}
          onClose={() => setIsAddOpen(false)}
        />
      )}
    </div>
  );
}
