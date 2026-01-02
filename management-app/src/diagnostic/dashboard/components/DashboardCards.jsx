import {
  FiClipboard,
  FiClock,
  FiActivity,
  FiDollarSign,
} from "react-icons/fi";

const CARD_CONFIG = [
  {
    title: "Test Requests Today",
    key: "todayTests",
    icon: <FiClipboard />,
    color: "bg-blue-50 border-blue-500 text-blue-600",
  },
  {
    title: "Pending Reports",
    key: "pendingReports",
    icon: <FiClock />,
    color: "bg-yellow-50 border-yellow-500 text-yellow-600",
  },
  {
    title: "Lab Tests Total",
    key: "totalTests",
    icon: <FiActivity />,
    color: "bg-green-50 border-green-500 text-green-600",
  },
  {
    title: "Revenue (₹)",
    key: "revenue",
    icon: <FiDollarSign />,
    color: "bg-purple-50 border-purple-500 text-purple-600",
  },
];

export default function DashboardCards({ data }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {CARD_CONFIG.map((card) => (
        <div
          key={card.key}
          className={`rounded-xl p-4 border-l-4 ${card.color}
          hover:shadow-md transition-all`}
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-gray-600">
              {card.title}
            </p>
            <span className="text-xl">{card.icon}</span>
          </div>

          <p className="text-2xl font-semibold mt-3 text-gray-900">
            {data?.[card.key] ?? 0}
          </p>
        </div>
      ))}
    </div>
  );
}
