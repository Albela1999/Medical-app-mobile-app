import React, { useState, useEffect } from "react";
import {
  getAppointmentsByClinic,
  createAppointment,
  updateAppointment,
  deleteAppointment,
} from "../api/clinicAppointmentApi";

import AppointmentTable from "../components/AppointmentTable";
import AddAppointmentModal from "../components/AddAppointmentModal";
import EditAppointmentModal from "../components/EditAppointmentModal";
import ViewAppointmentModal from "../components/ViewAppointmentModal";

export default function ClinicAppointmentsPage() {
  // Option B: send clinicId from frontend.
  // Put null to load all, or set a value to filter by clinic.
  const [clinicId, setClinicId] = useState(""); // user can set this

  const [appointments, setAppointments] = useState([]);
  const [showAdd, setShowAdd] = useState(false);
  const [editData, setEditData] = useState(null);
  const [viewData, setViewData] = useState(null);

  const loadAppointments = async () => {
    try {
      const data = await getAppointmentsByClinic(clinicId || null);
      setAppointments(data);
    } catch (err) {
      console.error("Load appointments error:", err);
    }
  };

  useEffect(() => {
    loadAppointments();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clinicId]);

  return (
    <div className="p-8">

      {/* Header with quick clinicId input */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-semibold">OPD Appointments Management</h2>
          <div className="mt-2 text-sm text-gray-600">
            Filter by Clinic ID (leave empty to load all)
          </div>
        </div>

        <div className="flex items-center gap-3">
          <input
            placeholder="Enter clinicId (optional)"
            value={clinicId}
            onChange={(e) => setClinicId(e.target.value)}
            className="border p-2 rounded"
            style={{ minWidth: 300 }}
          />
          <button
            className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow"
            onClick={() => setShowAdd(true)}
          >
            + New Appointment
          </button>
        </div>
      </div>

      {/* Table */}
      <AppointmentTable
        appointments={appointments}
        onView={(row) => setViewData(row)}
        onEdit={(row) => setEditData(row)}
        onDelete={async (id) => {
          try {
            await deleteAppointment(id);
            loadAppointments();
          } catch (err) {
            console.error("Delete error:", err);
          }
        }}
      />

      {/* Add Modal */}
      {showAdd && (
        <AddAppointmentModal
          onClose={() => setShowAdd(false)}
          onSave={async (formData) => {
            // If user left clinicId blank in modal, take clinicId from header input (if any)
            const payload = {
              ...formData,
              clinicId: formData.clinicId || clinicId || "",
              fees: Number(formData.fees || 0),
            };

            try {
              await createAppointment(payload);
              setShowAdd(false);
              loadAppointments();
            } catch (err) {
              console.error("Create appointment error:", err);
            }
          }}
        />
      )}

      {/* Edit Modal */}
      {editData && (
        <EditAppointmentModal
          data={editData}
          onClose={() => setEditData(null)}
          onSave={async (formData) => {
            try {
              await updateAppointment(editData.appointmentId, formData);
              setEditData(null);
              loadAppointments();
            } catch (err) {
              console.error("Update appointment", err);
            }
          }}
        />
      )}

      {/* View Modal */}
      {viewData && (
        <ViewAppointmentModal
          data={viewData}
          onClose={() => setViewData(null)}
        />
      )}
    </div>
  );
}
