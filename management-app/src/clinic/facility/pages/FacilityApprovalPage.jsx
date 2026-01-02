import React, { useEffect, useState } from "react";
import {
  getPendingFacilities,
  approveFacility,
  rejectFacility,
} from "../api/facilityApi";
import FacilityViewModal from "../components/FacilityViewModal";
import ApproveRejectModal from "../components/ApproveRejectModal";
import { motion } from "framer-motion";

export default function FacilityApprovalPage() {
  const [facilities, setFacilities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedFacility, setSelectedFacility] = useState(null);
  const [actionType, setActionType] = useState(null);

  const loadFacilities = async () => {
    try {
      setLoading(true);
      const res = await getPendingFacilities();
      setFacilities(res.data);
    } catch (error) {
      console.error("Failed to load facilities:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFacilities();
  }, []);

  const handleApprove = (facility) => {
    setSelectedFacility(facility);
    setActionType("approve");
  };

  const handleReject = (facility) => {
    setSelectedFacility(facility);
    setActionType("reject");
  };

  const handleActionSubmit = async (reason) => {
    try {
      if (actionType === "approve") {
        await approveFacility(selectedFacility.id);
      } else {
        await rejectFacility(selectedFacility.id, { reason });
      }

      setSelectedFacility(null);
      setActionType(null);
      loadFacilities();
    } catch (error) {
      console.error("Action failed:", error);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Pending Facility Approvals</h2>

      {loading ? (
        <p>Loading...</p>
      ) : facilities.length === 0 ? (
        <p className="text-gray-600">No pending facilities.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilities.map((f, index) => (
            <motion.div
              key={f.id}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.07, type: "spring", stiffness: 90 }}
              whileHover={{
                scale: 1.03,
                boxShadow: "0 12px 30px rgba(0,0,0,0.15)",
              }}
              className="bg-white p-5 rounded-2xl shadow-md border hover:border-blue-500 duration-300"
            >
              <h3 className="font-semibold text-xl text-gray-800">{f.facilityName}</h3>
              <p className="text-sm text-blue-600 font-medium">{f.facilityType}</p>
              <p className="text-sm text-gray-600 mt-1">{f.email}</p>

              <div className="flex gap-3 mt-5">
                {/* VIEW BUTTON */}
                <button
                  className="px-4 py-1.5 text-sm rounded-lg bg-blue-500 text-white hover:bg-blue-600 hover:shadow-md transition-all"
                  onClick={() => {
                    setSelectedFacility(f);
                    setActionType(null);
                  }}
                >
                  View
                </button>

                {/* APPROVE BUTTON */}
                <button
                  className="px-4 py-1.5 text-sm rounded-lg bg-green-600 text-white hover:bg-green-700 hover:shadow-md transition-all"
                  onClick={() => handleApprove(f)}
                >
                  Approve
                </button>

                {/* REJECT BUTTON */}
                <button
                  className="px-4 py-1.5 text-sm rounded-lg bg-red-600 text-white hover:bg-red-700 hover:shadow-md transition-all"
                  onClick={() => handleReject(f)}
                >
                  Reject
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* VIEW MODAL */}
      {selectedFacility && !actionType && (
        <FacilityViewModal
          open={true}
          facility={selectedFacility}
          onClose={() => setSelectedFacility(null)}
        />
      )}

      {/* APPROVE / REJECT MODAL */}
      {selectedFacility && actionType && (
        <ApproveRejectModal
          open={true}
          facility={selectedFacility}
          type={actionType}
          onClose={() => {
            setSelectedFacility(null);
            setActionType(null);
          }}
          onSubmit={handleActionSubmit}
        />
      )}
    </div>
  );
}
