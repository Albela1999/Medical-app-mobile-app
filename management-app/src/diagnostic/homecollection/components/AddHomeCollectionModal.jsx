import { useState } from "react";

export default function AddHomeCollectionModal({
  onClose,
  onCreate,
  onSuccess,
}) {
  const [form, setForm] = useState({
    patientName: "",
    patientPhone: "",
    patientAddress: "",
    testNames: "",
    preferredDate: "",
    preferredTimeSlot: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async () => {
    if (
      !form.patientName ||
      !form.patientPhone ||
      !form.patientAddress ||
      !form.testNames ||
      !form.preferredDate
    ) {
      alert("Please fill all required fields");
      return;
    }

    await onCreate({
      ...form,
      status: "REQUESTED", // ✅ default status
    });

    onSuccess();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-[450px] rounded-xl p-6 shadow-lg">
        <h3 className="text-lg font-semibold mb-4">
          Add Home Collection
        </h3>

        {/* Patient Name */}
        <input
          name="patientName"
          placeholder="Patient Name *"
          className="w-full border p-2 rounded mb-3"
          value={form.patientName}
          onChange={handleChange}
        />

        {/* Phone */}
        <input
          name="patientPhone"
          placeholder="Phone Number *"
          className="w-full border p-2 rounded mb-3"
          value={form.patientPhone}
          onChange={handleChange}
        />

        {/* Address */}
        <textarea
          name="patientAddress"
          placeholder="Full Address (Flat, Area, City) *"
          className="w-full border p-2 rounded mb-3"
          rows={2}
          value={form.patientAddress}
          onChange={handleChange}
        />

        {/* Tests */}
        <input
          name="testNames"
          placeholder="Test Names (comma separated) *"
          className="w-full border p-2 rounded mb-3"
          value={form.testNames}
          onChange={handleChange}
        />

        {/* Preferred Date */}
        <input
          type="date"
          name="preferredDate"
          className="w-full border p-2 rounded mb-3"
          value={form.preferredDate}
          onChange={handleChange}
        />

        {/* Time Slot */}
        <input
          name="preferredTimeSlot"
          placeholder="Preferred Time Slot (e.g. 9–11 AM)"
          className="w-full border p-2 rounded mb-4"
          value={form.preferredTimeSlot}
          onChange={handleChange}
        />

        {/* Actions */}
        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded"
          >
            Cancel
          </button>
          <button
            onClick={submit}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
