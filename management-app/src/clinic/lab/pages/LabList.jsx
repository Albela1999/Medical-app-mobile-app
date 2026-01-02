import React, { useEffect, useState } from "react";
import { getLabTests } from "../api/labApi";
import LabStats from "../components/LabStats";
import LabCard from "../components/LabCard";
import AddLabTestModal from "../components/AddLabTestModal";

export default function LabList() {
  const [tests, setTests] = useState([]);
  const [open, setOpen] = useState(false);

  // 🆕 for edit mode
  const [editingTest, setEditingTest] = useState(null);

  const loadTests = async () => {
    const result = await getLabTests();
    setTests(Array.isArray(result) ? result : []);
  };

  useEffect(() => {
    loadTests();
  }, []);

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-semibold">Laboratory Tests</h2>

        <button
          className="bg-purple-600 text-white px-4 py-2 rounded"
          onClick={() => setOpen(true)}
        >
          + Order Test
        </button>
      </div>

      {/* Stats */}
      <LabStats tests={tests} />

      {/* Lab Test List */}
      <div className="mt-6 space-y-4 max-h-[65vh] overflow-y-auto pr-2">
        {tests.map((t) => (
          <LabCard
            key={t.test_id}
            test={t}
            onEdit={(test) => setEditingTest(test)}
            onDeleteSuccess={loadTests}
          />
        ))}
      </div>

      {/* CREATE MODAL */}
      <AddLabTestModal
        isOpen={open}
        onClose={() => setOpen(false)}
        onSuccess={loadTests}
      />

      {/* EDIT MODAL */}
      {editingTest && (
        <AddLabTestModal
          isOpen={true}
          editData={editingTest}
          onClose={() => setEditingTest(null)}
          onSuccess={() => {
            setEditingTest(null);
            loadTests();
          }}
        />
      )}
    </div>
  );
}
