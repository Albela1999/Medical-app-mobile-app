import React, { useEffect, useState } from "react";
import {
  getMedicines,
  addMedicine,
  deleteMedicine,
  updateMedicine,
  getPharmacyStats,
  getMedicine,
} from "../api/pharmacyApi";

import MedicineTable from "../components/MedicineTable";
import AddMedicineModal from "../components/AddMedicineModal";
import ViewMedicineModal from "../components/ViewMedicineModal";
import EditMedicineModal from "../components/EditMedicineModal";

import { FiPlus } from "react-icons/fi";

export default function PharmacyManagement() {
  const [medicines, setMedicines] = useState([]);
  const [sortBy, setSortBy] = useState("medicineName");
  const [direction, setDirection] = useState("asc");
  const [isAddOpen, setIsAddOpen] = useState(false);

  const [stats, setStats] = useState({
    totalMedicines: 0,
    lowStock: 0,
    expiringSoon: 0,
    inventoryValue: 0,
  });

  const [selectedMedicine, setSelectedMedicine] = useState(null);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);

  // ---------------- LOAD DATA -------------------
  const loadData = async () => {
    const res = await getMedicines(0, 50, sortBy, direction);
    setMedicines(res.data.content);
  };

  const loadStats = async () => {
    try {
      const res = await getPharmacyStats();
      setStats(res.data);
    } catch (e) {
      console.error("Stats load failed:", e);
    }
  };

  useEffect(() => {
    loadData();
    loadStats();
  }, [sortBy, direction]);

  // ---------------- SORTING -------------------
  const handleSort = (field) => {
    if (sortBy === field) {
      setDirection(direction === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setDirection("asc");
    }
  };

  // ---------------- ADD -------------------
  const handleAdd = async (data) => {
    await addMedicine(data);
    setIsAddOpen(false);
    loadData();
    loadStats();
  };

  // ---------------- DELETE -------------------
  const handleDelete = async (id) => {
    await deleteMedicine(id);
    loadData();
    loadStats();
  };

  // ---------------- VIEW -------------------
  const handleView = async (id) => {
    const res = await getMedicine(id);
    setSelectedMedicine(res.data);
    setIsViewOpen(true);
  };

  // ---------------- EDIT -------------------
  const handleEdit = async (id) => {
    const res = await getMedicine(id);
    setSelectedMedicine(res.data);
    setIsEditOpen(true);
  };

  const handleUpdate = async (updatedData) => {
    await updateMedicine(updatedData.id, updatedData);
    loadData();
    loadStats();
    setIsEditOpen(false);
  };

  return (
    <div className="p-6">

      {/* PAGE HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Pharmacy Management</h1>

        <button
          onClick={() => setIsAddOpen(true)}
          className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg shadow hover:bg-green-700 transition"
        >
          <FiPlus /> Add Medicine
        </button>
      </div>

      {/* STATS CARDS */}
      <div className="grid grid-cols-4 gap-4 mb-6">

        <div className="p-4 bg-blue-50 rounded-xl shadow-sm">
          <p className="text-sm text-gray-600">Total Medicines</p>
          <h2 className="text-3xl font-bold">{stats.totalMedicines}</h2>
        </div>

        <div className="p-4 bg-red-50 rounded-xl shadow-sm">
          <p className="text-sm text-gray-600">Low Stock</p>
          <h2 className="text-3xl font-bold text-red-600">{stats.lowStock}</h2>
        </div>

        <div className="p-4 bg-orange-50 rounded-xl shadow-sm">
          <p className="text-sm text-gray-600">Expiring Soon</p>
          <h2 className="text-3xl font-bold text-orange-600">
            {stats.expiringSoon}
          </h2>
        </div>

        <div className="p-4 bg-green-50 rounded-xl shadow-sm">
          <p className="text-sm text-gray-600">Inventory Value</p>
          <h2 className="text-3xl font-bold text-green-600">
            ₹{stats.inventoryValue.toLocaleString()}
          </h2>
        </div>

      </div>

      {/* TABLE */}
      <div className="bg-white rounded-xl shadow p-4 max-h-[600px] overflow-y-auto">
        <MedicineTable
          data={medicines}
          sortBy={sortBy}
          direction={direction}
          onSort={handleSort}
          onDelete={handleDelete}
          onEdit={handleEdit}
          onView={handleView}
        />
      </div>

      {/* ADD MODAL */}
      <AddMedicineModal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onSubmit={handleAdd}
      />

      {/* VIEW MODAL */}
      <ViewMedicineModal
        open={isViewOpen}
        onClose={() => setIsViewOpen(false)}
        medicine={selectedMedicine}
      />

      {/* EDIT MODAL */}
      <EditMedicineModal
        open={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        medicine={selectedMedicine}
        onSave={handleUpdate}
      />

    </div>
  );
}
