import React, { useState } from "react";
import { createQualityControl } from "../api/qualityControlApi";

export default function AddQualityControlModal({ onClose, onSuccess }) {
  const [form, setForm] = useState({
    qcType: "Daily",
    parameterName: "",
    equipmentName: "",
    expectedRange: "",
    observedValue: "",
    qcStatus: "PASSED",
    checkedBy: "",
    checkedDate: "",
    remarks: "",
  });

  const submit = async () => {
    await createQualityControl(form);
    onSuccess();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-[420px]">
        <h3 className="text-lg font-semibold mb-4">
          Add Quality Control
        </h3>

        <select
          className="w-full border p-2 rounded mb-3"
          value={form.qcType}
          onChange={(e) =>
            setForm({ ...form, qcType: e.target.value })
          }
        >
          <option>Daily</option>
          <option>Weekly</option>
          <option>Monthly</option>
        </select>

        <input
          placeholder="Parameter Name"
          className="w-full border p-2 rounded mb-3"
          onChange={(e) =>
            setForm({ ...form, parameterName: e.target.value })
          }
        />

        <input
          placeholder="Equipment Name"
          className="w-full border p-2 rounded mb-3"
          onChange={(e) =>
            setForm({ ...form, equipmentName: e.target.value })
          }
        />

        <input
          placeholder="Expected Range"
          className="w-full border p-2 rounded mb-3"
          onChange={(e) =>
            setForm({ ...form, expectedRange: e.target.value })
          }
        />

        <input
          placeholder="Observed Value"
          className="w-full border p-2 rounded mb-3"
          onChange={(e) =>
            setForm({ ...form, observedValue: e.target.value })
          }
        />

        <select
          className="w-full border p-2 rounded mb-3"
          value={form.qcStatus}
          onChange={(e) =>
            setForm({ ...form, qcStatus: e.target.value })
          }
        >
          <option>PASSED</option>
          <option>FAILED</option>
          <option>PENDING</option>
        </select>

        <input
          type="date"
          className="w-full border p-2 rounded mb-3"
          onChange={(e) =>
            setForm({ ...form, checkedDate: e.target.value })
          }
        />

        <input
          placeholder="Checked By"
          className="w-full border p-2 rounded mb-3"
          onChange={(e) =>
            setForm({ ...form, checkedBy: e.target.value })
          }
        />

        <textarea
          placeholder="Remarks"
          className="w-full border p-2 rounded mb-4"
          onChange={(e) =>
            setForm({ ...form, remarks: e.target.value })
          }
        />

        <div className="flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 border rounded">
            Cancel
          </button>
          <button
            onClick={submit}
            className="px-4 py-2 bg-teal-600 text-white rounded"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
