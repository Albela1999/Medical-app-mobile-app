export default function ReferralRow({ data }) {
  return (
    <tr className="border-b text-sm">
      <td className="p-3 font-medium text-blue-600">
        {data.referralCode}
      </td>

      <td>
        <div className="font-medium">{data.patientName}</div>
        <div className="text-xs text-gray-500">{data.patientPhone}</div>
      </td>

      <td>{data.serviceName}</td>

      <td>
        <span
          className={`px-2 py-1 rounded text-xs font-medium
            ${data.status === "COMPLETED" && "bg-green-100 text-green-700"}
            ${data.status === "CREATED" && "bg-blue-100 text-blue-700"}
            ${data.status === "VISITED" && "bg-yellow-100 text-yellow-700"}
          `}
        >
          {data.status}
        </span>
      </td>

      <td>
        ₹{data.commissionAmount ?? 0}
      </td>

      <td className="text-gray-500 text-xs">
        {new Date(data.createdAt).toLocaleDateString()}
      </td>
    </tr>
  );
}
