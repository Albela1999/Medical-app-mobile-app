import React, { useState } from "react";

export default function AddAppointmentModal({ onClose, onSave }) {

  const [form, setForm] = useState({
    clinicId: "",
    patientId: "",
    patientName: "",
    doctorId: "",
    doctorName: "",
    department: "",
    appointmentDate: "",
    appointmentTime: "",
    slot: "",
    paymentMode: "",
    fees: "",
    appointmentStatus: "PENDING"
  });

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-white w-[520px] p-6 rounded-xl shadow-xl animate-scale max-h-[90vh] overflow-auto">

        <h2 className="text-lg font-semibold mb-4">Add Appointment</h2>

        <div className="grid grid-cols-2 gap-3">

          <Input label="Clinic ID (optional)" name="clinicId" value={form.clinicId} onChange={handle} />
          <Input label="Patient ID" name="patientId" value={form.patientId} onChange={handle} />
          <Input label="Patient Name" name="patientName" value={form.patientName} onChange={handle} />
          <Input label="Doctor ID" name="doctorId" value={form.doctorId} onChange={handle} />
          <Input label="Doctor Name" name="doctorName" value={form.doctorName} onChange={handle} />

          <Input type="date" label="Date" name="appointmentDate" value={form.appointmentDate} onChange={handle} />
          <Input type="time" label="Time" name="appointmentTime" value={form.appointmentTime} onChange={handle} />
          <Select label="Department" name="department" value={form.department} onChange={handle}
            options={["General", "Cardiology", "Orthopedic", "Dermatology", "ENT"]} />

          <Select label="Slot" name="slot" value={form.slot} onChange={handle} options={["MORNING","AFTERNOON","EVENING"]} />
          <Select label="Payment Mode" name="paymentMode" value={form.paymentMode} onChange={handle} options={["Cash","Card","Online"]} />

          <Input type="number" label="Fees" name="fees" value={form.fees} onChange={handle} />
          <Input label="Status" name="appointmentStatus" value={form.appointmentStatus} onChange={handle} />

        </div>

        <div className="flex justify-end space-x-3 mt-5">
          <button className="px-4 py-2 bg-gray-200 rounded-lg" onClick={onClose}>
            Cancel
          </button>

          <button
            className="px-4 py-2 bg-blue-600 text-white rounded-lg"
            onClick={() => onSave(form)}
          >
            Add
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
      <input
        {...props}
        className="border p-2 rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none"
      />
    </div>
  );
}

function Select({ label, options, ...props }) {
  return (
    <div className="flex flex-col">
      <label className="text-sm text-gray-600 mb-1">{label}</label>
      <select
        {...props}
        className="border p-2 rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none"
      >
        <option value="">Select</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
    </div>
  );
}
