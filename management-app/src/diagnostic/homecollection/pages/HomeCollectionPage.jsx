import React, { useEffect, useState } from "react";
import {
  getHomeCollections,
  createHomeCollection,
  updateHomeCollectionStatus,
} from "../api/homeCollectionApi";

import HomeCollectionTable from "../components/HomeCollectionTable";
import AddHomeCollectionModal from "../components/AddHomeCollectionModal";

export default function HomeCollectionPage() {
  const [data, setData] = useState([]);
  const [openAdd, setOpenAdd] = useState(false);

  const loadData = async () => {
    const res = await getHomeCollections();
    setData(Array.isArray(res.data) ? res.data : []);
  };

  useEffect(() => {
    loadData();
  }, []);

  // 📊 Counter calculations
  const total = data.length;
  const requested = data.filter(d => d.collectionStatus === "REQUESTED").length;
  const assigned = data.filter(d => d.collectionStatus === "ASSIGNED").length;
  const completed = data.filter(d => d.collectionStatus === "COMPLETED").length;
  const cancelled = data.filter(d => d.collectionStatus === "CANCELLED").length;

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">
          Home Collection Requests
        </h2>

        <button
          onClick={() => setOpenAdd(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-md"
        >
          + Add Home Collection
        </button>
      </div>

      {/* 📊 Dashboard Counters */}
      <div className="grid grid-cols-5 gap-4 mb-6">
        <CounterCard label="Total" value={total} color="gray" />
        <CounterCard label="Requested" value={requested} color="yellow" />
        <CounterCard label="Assigned" value={assigned} color="blue" />
        <CounterCard label="Completed" value={completed} color="green" />
        <CounterCard label="Cancelled" value={cancelled} color="red" />
      </div>

      <HomeCollectionTable
        data={data}
        onUpdate={updateHomeCollectionStatus}
        onRefresh={loadData}
      />

      {openAdd && (
        <AddHomeCollectionModal
          onClose={() => setOpenAdd(false)}
          onSuccess={loadData}
          onCreate={createHomeCollection}
        />
      )}
    </div>
  );
}

/* 🔹 Small reusable card */
function CounterCard({ label, value, color }) {
  const colors = {
    gray: "bg-gray-100 text-gray-700",
    yellow: "bg-yellow-100 text-yellow-700",
    blue: "bg-blue-100 text-blue-700",
    green: "bg-green-100 text-green-700",
    red: "bg-red-100 text-red-700",
  };

  return (
    <div className={`p-4 rounded-lg ${colors[color]}`}>
      <p className="text-sm">{label}</p>
      <p className="text-2xl font-semibold">{value}</p>
    </div>
  );
}
