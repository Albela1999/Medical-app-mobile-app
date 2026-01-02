import { useState } from "react";
import { updateTestRequest } from "../api/testRequestApi";

export default function EditTestRequestModal({
  data,
  onClose,
  onSuccess,
}) {
  const [form, setForm] = useState({ ...data });

  const submit = async () => {
    await updateTestRequest(form.reportId, {
      patientName: form.patientName,
      testName: form.testName,
      generatedBy: form.generatedBy,
      remarks: form.remarks,
      reportStatus: form.reportStatus,
    });

    onSuccess();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-[420px]">
        <h3 className="text-lg font-semibold mb-4">
          Edit Test Request
        </h3>

        <input
          className="w-full border p-2 rounded mb-3"
          value={form.patientName}
          onChange={(e) =>
            setForm({ ...form, patientName: e.target.value })
          }
        />

        <input
          className="w-full border p-2 rounded mb-3"
          value={form.testName}
          onChange={(e) =>
            setForm({ ...form, testName: e.target.value })
          }
        />

        <input
          className="w-full border p-2 rounded mb-3"
          value={form.generatedBy || ""}
          onChange={(e) =>
            setForm({ ...form, generatedBy: e.target.value })
          }
        />

       <select
  className="w-full border p-2 rounded mb-3"
  value={form.reportStatus}
  onChange={(e) =>
    setForm({
      ...form,
      reportStatus: e.target.value.toUpperCase(),
    })
  }
>
  <option value="GENERATED">GENERATED</option>
  <option value="VERIFIED">VERIFIED</option>
  <option value="PUBLISHED">PUBLISHED</option>
  <option value="URGENT">URGENT</option>
</select>


        <textarea
          className="w-full border p-2 rounded mb-4"
          rows={3}
          value={form.remarks || ""}
          onChange={(e) =>
            setForm({ ...form, remarks: e.target.value })
          }
        />

        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 border rounded">
            Cancel
          </button>
          <button
            onClick={submit}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Update
          </button>
        </div>
      </div>
    </div>
  );
}
