import React, { useEffect, useState } from "react";
import { registerSample, updateSample } from "../api/sampleApi";

export default function RegisterSampleModal({
  onClose,
  onSuccess,
  initialData,
  mode = "add", // add | edit | view
}) {
  const readOnly = mode === "view";

  const [form, setForm] = useState({
    patientName: "",
    testName: "",
    sampleType: "Blood",
  });

  useEffect(() => {
    if (initialData) {
      setForm({
        patientName: initialData.patientName || "",
        testName: initialData.testName || "",
        sampleType: initialData.sampleType || "Blood",
      });
    }
  }, [initialData]);

  const onSubmit = async () => {
    if (mode === "view") return onClose();

    if (mode === "edit") {
      await updateSample(initialData.sampleId, form);
    } else {
      await registerSample(form);
    }

    onSuccess();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl shadow-xl w-[420px]">
        <h2 className="text-lg font-semibold mb-4">
          {mode === "view"
            ? "View Sample"
            : mode === "edit"
            ? "Edit Sample"
            : "Register Sample"}
        </h2>

        <input
          disabled={readOnly}
          className="border p-2 w-full mb-3 rounded"
          placeholder="Patient Name"
          value={form.patientName}
          onChange={(e) =>
            setForm({ ...form, patientName: e.target.value })
          }
        />

        <input
          disabled={readOnly}
          className="border p-2 w-full mb-3 rounded"
          placeholder="Test Name"
          value={form.testName}
          onChange={(e) =>
            setForm({ ...form, testName: e.target.value })
          }
        />

        <select
          disabled={readOnly}
          className="border p-2 w-full mb-4 rounded"
          value={form.sampleType}
          onChange={(e) =>
            setForm({ ...form, sampleType: e.target.value })
          }
        >
          <option>Blood</option>
          <option>Urine</option>
          <option>Stool</option>
          <option>Sputum</option>
        </select>

        <div className="flex justify-end gap-2">
          <button className="px-4 py-1 border rounded" onClick={onClose}>
            Close
          </button>

          {mode !== "view" && (
            <button
              className="px-4 py-1 bg-blue-600 text-white rounded"
              onClick={onSubmit}
            >
              {mode === "edit" ? "Update" : "Submit"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
