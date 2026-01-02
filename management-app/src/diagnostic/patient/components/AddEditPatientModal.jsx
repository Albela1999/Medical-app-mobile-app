import React, { useEffect, useState } from "react";

export default function AddEditPatientModal({
  isOpen,
  onClose,
  onSave,
  patient,
}) {
  const emptyForm = {
    patientId: null,
    patientCode: "",
    firstName: "",
    lastName: "",
    age: "",
    phone: "",
    gender: "",
    testsDone: 0,
    lastVisitDate: "",
  };

  const [form, setForm] = useState(emptyForm);

  // ✅ SAFE MAPPING FOR EDIT MODE
  useEffect(() => {
    if (patient) {
      setForm({
        patientId: patient.patientId,
        patientCode: patient.patientCode || "",
        firstName: patient.firstName || "",
        lastName: patient.lastName || "",
        age: patient.age ?? "",
        phone: patient.phone || "",
        gender: patient.gender || "",
        testsDone: patient.testsDone ?? 0,
        lastVisitDate: patient.lastVisitDate || "",
      });
    } else {
      setForm(emptyForm);
    }
  }, [patient]);

  if (!isOpen) return null;

  const submit = () => {
    // 🔒 HARD VALIDATION (prevents DB crash)
    if (!form.firstName.trim() || !form.lastName.trim()) {
      alert("First Name and Last Name are required");
      return;
    }

    onSave({
      patientId: form.patientId,
      patientCode: form.patientCode,
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      gender: form.gender || null,
      phone: form.phone || null,
      age: form.age !== "" ? Number(form.age) : null,
      testsDone: Number(form.testsDone) || 0,
      lastVisitDate: form.lastVisitDate || null,
    });
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl w-[420px] p-6 space-y-4 shadow-lg">
        <h3 className="text-lg font-semibold">
          {patient ? "Edit Patient" : "Add Patient"}
        </h3>

        <input
          placeholder="Patient Code"
          className="input"
          value={form.patientCode}
          disabled={!!patient}
          onChange={(e) =>
            setForm({ ...form, patientCode: e.target.value })
          }
        />

        <input
          placeholder="First Name *"
          className="input"
          value={form.firstName}
          onChange={(e) =>
            setForm({ ...form, firstName: e.target.value })
          }
        />

        <input
          placeholder="Last Name *"
          className="input"
          value={form.lastName}
          onChange={(e) =>
            setForm({ ...form, lastName: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Age"
          className="input"
          value={form.age}
          onChange={(e) =>
            setForm({ ...form, age: e.target.value })
          }
        />

        <input
          placeholder="Phone"
          className="input"
          value={form.phone}
          onChange={(e) =>
            setForm({ ...form, phone: e.target.value })
          }
        />

        <input
          type="date"
          className="input"
          value={form.lastVisitDate}
          onChange={(e) =>
            setForm({ ...form, lastVisitDate: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Tests Done"
          className="input"
          value={form.testsDone}
          onChange={(e) =>
            setForm({ ...form, testsDone: e.target.value })
          }
        />

        <select
          className="input"
          value={form.gender}
          onChange={(e) =>
            setForm({ ...form, gender: e.target.value })
          }
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>

        <div className="flex justify-end gap-3 pt-4">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded"
          >
            Cancel
          </button>
          <button
            onClick={submit}
            className="px-4 py-2 bg-green-600 text-white rounded"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
