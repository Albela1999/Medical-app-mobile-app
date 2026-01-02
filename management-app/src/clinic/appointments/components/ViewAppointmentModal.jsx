import React from "react";

export default function ViewAppointmentModal({ data, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center">
      <div className="bg-white w-[420px] p-6 rounded-xl shadow-xl animate-scale">

        <h2 className="text-lg font-semibold mb-4">Appointment Details</h2>

        <div className="space-y-3 text-sm text-gray-700">
          <Detail label="Patient ID" value={data.patientId} />
          <Detail label="Doctor ID" value={data.doctorId} />
          <Detail label="Date" value={data.appointmentDate} />
          <Detail label="Time" value={data.appointmentTime} />
          <Detail label="Department" value={data.department} />
          <Detail label="Status" value={data.appointmentStatus} />
          <Detail label="Payment Mode" value={data.paymentMode} />
          <Detail label="Fees" value={data.fees} />
        </div>

        <div className="flex justify-end mt-5">
          <button
            className="px-4 py-2 bg-blue-600 text-white rounded-lg"
            onClick={onClose}
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}

function Detail({ label, value }) {
  return (
    <div className="flex justify-between">
      <span className="font-medium">{label}</span>
      <span>{value}</span>
    </div>
  );
}
