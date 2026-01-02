export default function PendingRequestsTable({ data }) {
  return (
    <div className="bg-white rounded-xl shadow border">
      <div className="p-4 font-medium border-b">
        Pending Test Requests
      </div>
      <div className="max-h-[260px] overflow-y-auto">
        {data.map((d, i) => (
          <div key={i} className="px-4 py-2 border-b text-sm">
            {d.patientName} – {d.testName}
          </div>
        ))}
      </div>
    </div>
  );
}
