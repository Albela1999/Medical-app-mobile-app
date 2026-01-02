import React, { useState, useEffect } from "react";

export default function EditPatientModal({ patient, onClose, onSave }) {
  const [form, setForm] = useState({
    patient_number: "",
    first_name: "",
    last_name: "",
    age: "",
    gender: "",
    blood_group: "",
    contact_phone: "",
    medical_history: "",
    allergies: "",
    abha_id: "",
    insurance_status: false,
    critical_case_status: false,
  });

  useEffect(() => {
    if (!patient) return;
    setForm({
      patient_number: patient.patient_number || "",
      first_name: patient.first_name || "",
      last_name: patient.last_name || "",
      age: patient.age || "",
      gender: patient.gender || "",
      blood_group: patient.blood_group || "",
      contact_phone: patient.contact_phone || "",
      medical_history: patient.medical_history || "",
      allergies: patient.allergies || "",
      abha_id: patient.abha_id || "",
      insurance_status: patient.insurance_status || false,
      critical_case_status: patient.critical_case_status || false,
    });
  }, [patient]);

  const handle = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-[640px] p-6 rounded-lg shadow-lg">
        <h3 className="text-lg font-semibold mb-4">Edit Patient</h3>

        <div className="grid grid-cols-2 gap-3">

          <Input label="Patient Number" name="patient_number" value={form.patient_number} onChange={handle} />

          <Input label="First Name" name="first_name" value={form.first_name} onChange={handle} />
          <Input label="Last Name" name="last_name" value={form.last_name} onChange={handle} />

          <Input label="Age" name="age" type="number" value={form.age} onChange={handle} />

          <Select
            label="Gender"
            name="gender"
            value={form.gender}
            onChange={handle}
            options={["Male", "Female", "Other"]}
          />

          <Input label="Blood Group" name="blood_group" value={form.blood_group} onChange={handle} />

          <Input label="Contact Phone" name="contact_phone" value={form.contact_phone} onChange={handle} />

          <Input label="ABHA ID" name="abha_id" value={form.abha_id} onChange={handle} />

          <Input label="Medical History" name="medical_history" value={form.medical_history} onChange={handle} />

          <Input label="Allergies" name="allergies" value={form.allergies} onChange={handle} />

          {/* Insurance */}
          <Select
            label="Insurance Status"
            name="insurance_status"
            value={form.insurance_status}
            onChange={(e) =>
              setForm({ ...form, insurance_status: e.target.value === "true" })
            }
            options={[
              { label: "Yes", value: true },
              { label: "No", value: false },
            ]}
          />

          {/* Critical Case */}
          <Select
            label="Critical Case"
            name="critical_case_status"
            value={form.critical_case_status}
            onChange={(e) =>
              setForm({ ...form, critical_case_status: e.target.value === "true" })
            }
            options={[
              { label: "Yes", value: true },
              { label: "No", value: false },
            ]}
          />

        </div>

        <div className="flex justify-end gap-3 mt-5">
          <button onClick={onClose} className="px-4 py-2 bg-gray-100 rounded">
            Cancel
          </button>

          {/* FIXED: only send form */}
          <button
            onClick={() => onSave(form)}
            className="px-4 py-2 bg-green-600 text-white rounded"
          >
            Save
          </button>
        </div>

      </div>
    </div>
  );
}

function Input({ label, ...props }) {
  return (
    <div className="flex flex-col">
      <label className="text-sm text-gray-600 mb-1">{label}</label>
      <input className="border p-2 rounded" {...props} />
    </div>
  );
}

function Select({ label, options, ...props }) {
  return (
    <div className="flex flex-col">
      <label className="text-sm text-gray-600 mb-1">{label}</label>
      <select className="border p-2 rounded" {...props}>
        <option value="">Select</option>
        {options.map((o) =>
          typeof o === "object" ? (
            <option key={o.label} value={o.value}>
              {o.label}
            </option>
          ) : (
            <option key={o} value={o}>
              {o}
            </option>
          )
        )}
      </select>
    </div>
  );
}
