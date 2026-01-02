export default function TodaysAppointments({ list }) {
  const safeList = Array.isArray(list) ? list : [];

  if (safeList.length === 0) {
    return <p className="text-sm text-gray-500">No appointments today</p>;
  }

  return (
    <div className="space-y-2">
      {safeList.map((a, i) => (
        <div
          key={i}
          className="flex justify-between bg-gray-50 p-2 rounded"
        >
          <span>{a.patientName}</span>
          <span className="text-sm text-gray-500">{a.appointmentTime}</span>
        </div>
      ))}
    </div>
  );
}
