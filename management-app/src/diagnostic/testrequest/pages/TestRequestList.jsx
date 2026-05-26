// src/diagnostic/testrequest/pages/TestRequestList.jsx
import { useEffect, useState } from "react";
import { getTestRequests } from "../api/testRequestApi";
import TestRequestRow from "../components/TestRequestRow";
import AddTestRequestModal from "../components/AddTestRequestModal";
import ViewTestRequestModal from "../components/ViewTestRequestModal";
import EditTestRequestModal from "../components/EditTestRequestModal";
import TestRequestStats from "../components/TestRequestStats";
import { FiPlus } from "react-icons/fi";

export default function TestRequestList() {
  const [data, setData] = useState([]);
  const [openAdd, setOpenAdd] = useState(false);
  const [viewData, setViewData] = useState(null);
  const [editData, setEditData] = useState(null);

  const load = async () => {
    try {
      const res = await getTestRequests();
      setData(res.data || []);
    } catch (error) {
      console.error("Failed to load test requests", error);
      setData([]);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="h-[calc(100vh-64px)] p-6 flex flex-col">

      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Test Request Management</h2>

        <button
          onClick={() => setOpenAdd(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          <FiPlus /> Add Test Request
        </button>
      </div>

      {/* ✅ FIX: pass FULL DATA instead of count */}
      <TestRequestStats data={data} />

      {/* Table */}
      <div className="bg-white rounded-xl shadow mt-4 flex-1 overflow-hidden">
        <div className="h-full overflow-y-auto overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300 pb-20">
          <table className="w-full border-collapse">
            <thead className="sticky top-0 bg-white z-10">
              <tr className="border-b text-left text-sm text-gray-600">
                <th className="p-3">Test ID</th>
                <th className="p-3">Patient Code</th>
                <th className="p-3">Patient</th>
                <th className="p-3">Test</th>
                <th className="p-3">Status</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {data.length === 0 ? (
                <tr>
                  <td colSpan="5" className="p-6 text-center text-gray-500">
                    No test requests found
                  </td>
                </tr>
              ) : (
                data.map(item => (
                  <TestRequestRow
                    key={item.reportId}
                    item={item}
                    onView={setViewData}
                    onEdit={setEditData}
                    onRefresh={load}
                  />
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modals */}
      {openAdd && (
        <AddTestRequestModal
          onClose={() => setOpenAdd(false)}
          onSuccess={load}
        />
      )}

      {viewData && (
        <ViewTestRequestModal
          data={viewData}
          onClose={() => setViewData(null)}
        />
      )}

      {editData && (
        <EditTestRequestModal
          data={editData}
          onClose={() => setEditData(null)}
          onSuccess={load}
        />
      )}
    </div>
  );
}
