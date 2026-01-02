import { useState } from "react";

export default function AddEquipmentModal({ onClose, onCreate, onSuccess }) {
  const [form, setForm] = useState({
    equipmentCode: "",
    equipmentName: "",
    model: "",
    lastCalibrationDate: "",
    nextServiceDate: "",
    remarks: "",
  });

  const submit = async () => {
    await onCreate(form);
    onSuccess();
    onClose();
  };

  return (
    /* 🔥 VERY HIGH z-index */
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[9999]">
      <div className="bg-white w-[420px] p-6 rounded-xl shadow-xl">
        <h3 className="text-lg font-semibold mb-5">Add Equipment</h3>

        {/* Equipment Code */}
        <div className="mb-3">
          <label className="text-sm text-gray-600 block mb-1">
            Equipment Code
          </label>
          <input
            className="w-full border p-2 rounded"
            placeholder="E011"
            onChange={(e) =>
              setForm({ ...form, equipmentCode: e.target.value })
            }
          />
        </div>

        {/* Equipment Name */}
        <div className="mb-3">
          <label className="text-sm text-gray-600 block mb-1">
            Equipment Name
          </label>
          <input
            className="w-full border p-2 rounded"
            placeholder="Hematology Analyzer"
            onChange={(e) =>
              setForm({ ...form, equipmentName: e.target.value })
            }
          />
        </div>

        {/* Model */}
        <div className="mb-3">
          <label className="text-sm text-gray-600 block mb-1">
            Model
          </label>
          <input
            className="w-full border p-2 rounded"
            placeholder="Sysmex XN-1000"
            onChange={(e) =>
              setForm({ ...form, model: e.target.value })
            }
          />
        </div>

        {/* 🔹 Date Fields with Clear Labels */}
        <div className="grid grid-cols-2 gap-3 mb-3">
          <div>
            <label className="text-sm text-gray-600 block mb-1">
              Last Calibration Date
            </label>
            <input
              type="date"
              className="w-full border p-2 rounded"
              onChange={(e) =>
                setForm({
                  ...form,
                  lastCalibrationDate: e.target.value,
                })
              }
            />
          </div>

          <div>
            <label className="text-sm text-gray-600 block mb-1">
              Next Service Date
            </label>
            <input
              type="date"
              className="w-full border p-2 rounded"
              onChange={(e) =>
                setForm({
                  ...form,
                  nextServiceDate: e.target.value,
                })
              }
            />
          </div>
        </div>

        {/* Remarks */}
        <div className="mb-5">
          <label className="text-sm text-gray-600 block mb-1">
            Remarks
          </label>
          <textarea
            className="w-full border p-2 rounded"
            placeholder="Optional notes"
            rows={3}
            onChange={(e) =>
              setForm({ ...form, remarks: e.target.value })
            }
          />
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-2">
          <button
            className="px-4 py-2 border rounded"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="px-4 py-2 bg-teal-600 text-white rounded"
            onClick={submit}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
