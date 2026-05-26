import { FiBell, FiCheckCircle, FiAlertCircle, FiInfo } from "react-icons/fi";

export default function NotificationStats({ data }) {
  const total = data.length;
  const unread = data.filter(n => n.status === "unread").length;
  const urgent = data.filter(n => n.type === "alert").length;
  const info = data.filter(n => n.type === "info").length;

  const stats = [
    { label: "Total", value: total, icon: FiBell, color: "bg-blue-100 text-blue-600" },
    { label: "Unread", value: unread, icon: FiCheckCircle, color: "bg-yellow-100 text-yellow-600" },
    { label: "Urgent", value: urgent, icon: FiAlertCircle, color: "bg-red-100 text-red-600" },
    { label: "Info", value: info, icon: FiInfo, color: "bg-green-100 text-green-600" },
  ];

  return (
    <div className="grid grid-cols-4 gap-4 mb-4">
      {stats.map((stat, idx) => {
        const Icon = stat.icon;
        return (
          <div
            key={idx}
            className="bg-white rounded-lg shadow p-4 flex items-center gap-4"
          >
            <div className={`p-3 rounded-lg ${stat.color}`}>
              <Icon size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
