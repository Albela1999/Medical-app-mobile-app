import { FiEye, FiEdit, FiTrash } from "react-icons/fi";
import { deleteNotification } from "../notificationApi";
import { formatDistanceToNow } from "date-fns";

export default function NotificationRow({
  item,
  onView,
  onEdit,
  onRefresh,
}) {
  const remove = async () => {
    if (window.confirm("Delete this notification?")) {
      try {
        await deleteNotification(item.id);
        onRefresh();
      } catch (error) {
        console.error("Failed to delete notification", error);
      }
    }
  };

  const getStatusBadge = (status) => {
    const statusColors = {
      read: "bg-gray-100 text-gray-700",
      unread: "bg-blue-100 text-blue-700",
      urgent: "bg-red-100 text-red-700",
      info: "bg-green-100 text-green-700",
    };
    return statusColors[status] || "bg-gray-100 text-gray-700";
  };

  const getTypeBadge = (type) => {
    const typeColors = {
      alert: "bg-red-50 text-red-600",
      reminder: "bg-yellow-50 text-yellow-600",
      info: "bg-blue-50 text-blue-600",
      success: "bg-green-50 text-green-600",
    };
    return typeColors[type] || "bg-gray-50 text-gray-600";
  };

  return (
    <tr className="border-b text-sm hover:bg-gray-50 transition">
      <td className="p-3 font-medium">{item.id}</td>
      <td>
        <span className={`px-2 py-1 rounded text-xs font-semibold ${getTypeBadge(item.type)}`}>
          {item.type?.toUpperCase()}
        </span>
      </td>
      <td className="max-w-md truncate text-gray-700">{item.message}</td>
      <td>
        <span className={`px-2 py-1 rounded text-xs font-semibold ${getStatusBadge(item.status)}`}>
          {item.status?.toUpperCase()}
        </span>
      </td>
      <td className="text-gray-500 text-xs">
        {item.createdAt ? formatDistanceToNow(new Date(item.createdAt), { addSuffix: true }) : "N/A"}
      </td>

      <td className="flex gap-3 p-3 text-lg">
        <FiEye
          className="cursor-pointer text-blue-600 hover:text-blue-800 transition"
          title="View"
          onClick={() => onView(item)}
        />
        <FiEdit
          className="cursor-pointer text-green-600 hover:text-green-800 transition"
          title="Edit"
          onClick={() => onEdit(item)}
        />
        <FiTrash
          className="cursor-pointer text-red-600 hover:text-red-800 transition"
          title="Delete"
          onClick={remove}
        />
      </td>
    </tr>
  );
}
