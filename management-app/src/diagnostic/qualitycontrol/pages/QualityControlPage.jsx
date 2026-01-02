import React, { useEffect, useState } from "react";
import QualityControlTable from "../components/QualityControlTable";
import AddQualityControlModal from "../components/AddQualityControlModal";
import {
  getQualityControls,
  deleteQualityControl,
} from "../api/qualityControlApi";

export default function QualityControlPage() {
  const [data, setData] = useState([]);
  const [open, setOpen] = useState(false);

  const loadData = async () => {
    const res = await getQualityControls();
    setData(res.data || []);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (id) => {
    await deleteQualityControl(id);
    loadData();
  };

  return (
    <>
      <div className="flex justify-end mb-3">
        <button
          onClick={() => setOpen(true)}
          className="bg-teal-600 text-white px-4 py-2 rounded"
        >
          + Add Quality Control
        </button>
      </div>

      <QualityControlTable
        data={data}
        onDelete={handleDelete}
      />

      {open && (
        <AddQualityControlModal
          onClose={() => setOpen(false)}
          onSuccess={loadData}
        />
      )}
    </>
  );
}
