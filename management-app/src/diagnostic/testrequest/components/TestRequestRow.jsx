import { FiEye, FiEdit, FiTrash } from "react-icons/fi";
import { deleteTestRequest } from "../api/testRequestApi";

export default function TestRequestRow({
  item,
  onView,
  onEdit,
  onRefresh,
}) {
  const remove = async () => {
    if (window.confirm("Delete this test request?")) {
      await deleteTestRequest(item.reportId);
      onRefresh();
    }
  };

  return (
    <tr className="border-b text-sm hover:bg-gray-50">
      <td className="p-3">{item.testRequestId}</td>
      <td className="p-3">{item.patientCode || "-"}</td>
      <td>{item.patientName}</td>
      <td>{item.testName}</td>
      <td className="font-medium text-blue-600">
        {item.reportStatus}
      </td>

      <td className="flex gap-3 p-3 text-lg">
        <FiEye
          className="cursor-pointer text-blue-600"
          title="View"
          onClick={() => onView(item)}
        />
        <FiEdit
          className="cursor-pointer text-green-600"
          title="Edit"
          onClick={() => onEdit(item)}
        />
        <FiTrash
          className="cursor-pointer text-red-600"
          title="Delete"
          onClick={remove}
        />
      </td>
    </tr>
  );
}
