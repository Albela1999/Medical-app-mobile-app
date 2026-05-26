import { useEffect, useState } from "react";
import { getNotifications } from "../api/notificationApi";
import NotificationRow from "../api/components/NotificationRow";
import AddNotificationModal from "../api/components/AddNotificationModal";
import ViewNotificationModal from "../api/components/ViewNotificationModal";
import EditNotificationModal from "../api/components/EditNotificationModal";
import NotificationStats from "../api/components/NotificationStats";
import { FiPlus } from "react-icons/fi";

export default function Notification() {
  const [data, setData] = useState([]);
  const [openAdd, setOpenAdd] = useState(false);
  const [viewData, setViewData] = useState(null);
  const [editData, setEditData] = useState(null);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    try {
      setLoading(true);
      const res = await getNotifications();
      setData(res.data || []);
    } catch (error) {
      console.error("Failed to load notifications", error);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="h-[calc(100vh-64px)] p-6 flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Notification Management</h2>

        <button
          onClick={() => setOpenAdd(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          <FiPlus /> Add Notification
        </button>
      </div>

      {/* Stats */}
      <NotificationStats data={data} />

      {/* Table */}
      <div className="bg-white rounded-xl shadow mt-4 flex-1 overflow-hidden">
        <div className="h-full overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 pb-20">
          {loading ? (
            <div className="p-6 text-center text-gray-500">Loading...</div>
          ) : (
            <table className="w-full border-collapse">
              <thead className="sticky top-0 bg-white z-10">
                <tr className="border-b text-left text-sm text-gray-600">
                  <th className="p-3">ID</th>
                  <th className="p-3">Type</th>
                  <th className="p-3">Message</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Date</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>

              <tbody>
                {data.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="p-6 text-center text-gray-500">
                      No notifications found
                    </td>
                  </tr>
                ) : (
                  data.map(item => (
                    <NotificationRow
                      key={item.id}
                      item={item}
                      onView={setViewData}
                      onEdit={setEditData}
                      onRefresh={load}
                    />
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Modals */}
      {openAdd && (
        <AddNotificationModal
          onClose={() => setOpenAdd(false)}
          onSuccess={load}
        />
      )}

      {viewData && (
        <ViewNotificationModal
          data={viewData}
          onClose={() => setViewData(null)}
        />
      )}

      {editData && (
        <EditNotificationModal
          data={editData}
          onClose={() => setEditData(null)}
          onSuccess={load}
        />
      )}
    </div>
  );
}
