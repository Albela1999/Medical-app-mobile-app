import { updateReferralStatus } from "../api/referralApi";
import { useState } from "react";

export default function UpdateReferralStatusModal({
  referral,
  onClose,
  onSuccess,
}) {
  const [status, setStatus] = useState(referral.status);

  const submit = async () => {
    await updateReferralStatus(referral.referralId, status);
    onSuccess();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl w-[360px]">
        <h3 className="text-lg font-semibold mb-4">
          Update Referral Status
        </h3>

        <select
          value={status}
          onChange={e => setStatus(e.target.value)}
          className="w-full border p-2 rounded"
        >
          <option value="CREATED">CREATED</option>
          <option value="VISITED">VISITED</option>
          <option value="COMPLETED">COMPLETED</option>
          <option value="CANCELLED">CANCELLED</option>
        </select>

        <div className="flex justify-end gap-3 mt-4">
          <button onClick={onClose} className="text-gray-600">
            Cancel
          </button>
          <button
            onClick={submit}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Update
          </button>
        </div>
      </div>
    </div>
  );
}
