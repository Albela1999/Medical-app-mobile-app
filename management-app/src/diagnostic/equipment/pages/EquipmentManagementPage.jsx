import { useEffect, useState } from "react";
import {
  getEquipment,
  updateEquipmentStatus,
  createEquipment,
} from "../api/equipmentApi";

import EquipmentTable from "../components/EquipmentTable";
import AddEquipmentModal from "../components/AddEquipmentModal";

export default function EquipmentManagementPage() {
  const [data, setData] = useState([]);
  const [openAdd, setOpenAdd] = useState(false);

  const load = async () => {
    const res = await getEquipment();
    setData(Array.isArray(res.data) ? res.data : []);
  };

  useEffect(() => {
    load();
  }, []);

  const active = data.filter(d => d.status === "OPERATIONAL").length;
  const maintenance = data.filter(d => d.status === "UNDER_MAINTENANCE").length;
  const calibration = data.filter(d => d.status === "DUE_FOR_CALIBRATION").length;

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-xl font-semibold">Equipment Management</h2>

        <button
          onClick={() => setOpenAdd(true)}
          className="bg-teal-600 text-white px-4 py-2 rounded-md"
        >
          + Add Equipment
        </button>
      </div>

      {/* Counters */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <Card label="Active Equipment" className="bg-blue-200 p-4 rounded-lg border" value={active} />
        <Card label="Due for Calibration" className="bg-yellow-200 p-4 rounded-lg border" value={calibration} />
        <Card label="Under Maintenance" className="bg-red-200 p-4 rounded-lg border" value={maintenance} />
        <Card label="Total Equipment" className="bg-green-200 p-4 rounded-lg border" value={data.length} />
      </div>

      {/* Table */}
      <EquipmentTable
        data={data}
        onUpdate={updateEquipmentStatus}
        onRefresh={load}
      />

      {openAdd && (
        <AddEquipmentModal
          onClose={() => setOpenAdd(false)}
          onCreate={createEquipment}
          onSuccess={load}
        />
      )}
    </div>
  );
}

const Card = ({ label, value,className }) => (  
  <div className={className}>
    <p className="text-sm text-gray-600">{label}</p>
    <p className="text-2xl font-semibold">{value}</p>
  </div>
);
