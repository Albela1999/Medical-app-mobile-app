export default function RecentReportsList({ data }) {
  return (
    <div className="bg-white rounded-xl shadow border">
      <div className="p-4 font-medium border-b">
        Recent Reports
      </div>
      {data.map((r, i) => (
        <div key={i} className="px-4 py-2 text-sm">
          {r.patientName} – {r.testName}
        </div>
      ))}
    </div>
  );
}
