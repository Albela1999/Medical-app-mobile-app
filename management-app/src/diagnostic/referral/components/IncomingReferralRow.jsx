import { useState } from "react";
import UpdateReferralStatusModal from "./UpdateReferralStatusModal";

export default function IncomingReferralRow({ data, onRefresh }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <tr className="border-b text-sm">
        <td className="p-3 font-medium text-blue-600">
          {data.referralCode}
        </td>

        <td className="p-3 text-gray-600">
          {data.patientCode || "-"}
        </td>

        <td>
          <div className="font-medium">{data.patientName}</div>
          <div className="text-xs text-gray-500">{data.patientPhone}</div>
        </td>

        <td>{data.serviceName}</td>

        <td className="text-xs text-gray-600">
          {data.referredByType}
        </td>

        <td>
          <span
            className={`px-2 py-1 rounded text-xs font-medium
              ${data.status === "CREATED" && "bg-blue-100 text-blue-700"}
              ${data.status === "VISITED" && "bg-yellow-100 text-yellow-700"}
              ${data.status === "COMPLETED" && "bg-green-100 text-green-700"}
            `}
          >
            {data.status}
          </span>
        </td>

        <td>
          <button
            onClick={() => setOpen(true)}
            className="text-sm text-blue-600 hover:underline"
          >
            Update
          </button>
        </td>
      </tr>

      {open && (
        <UpdateReferralStatusModal
          referral={data}
          onClose={() => setOpen(false)}
          onSuccess={onRefresh}
        />
      )}
    </>
  );
}
