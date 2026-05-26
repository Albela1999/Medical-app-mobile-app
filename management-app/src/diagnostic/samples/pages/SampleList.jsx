import React, { useEffect, useState } from "react";
import { isToday } from "date-fns";
import { getSamples, deleteSample, updateSample } from "../api/sampleApi";
import SampleStats from "../components/SampleStats";
import SampleTypesBar from "../components/SampleTypesBar";
import SampleCard from "../components/SampleCard";
import RegisterSampleModal from "../components/RegisterSampleModal";

export default function SampleList() {
  const [samples, setSamples] = useState([]);
  const [open, setOpen] = useState(false);
  const [selectedSample, setSelectedSample] = useState(null);
  const [mode, setMode] = useState("add");

  const load = async () => {
    const res = await getSamples();
    setSamples(res.data || []);
  };

  useEffect(() => {
    load();
  }, []);

  const onAdd = () => {
    setSelectedSample(null);
    setMode("add");
    setOpen(true);
  };

  const onView = (sample) => {
    setSelectedSample(sample);
    setMode("view");
    setOpen(true);
  };

  const onEdit = (sample) => {
    setSelectedSample(sample);
    setMode("edit");
    setOpen(true);
  };

  const onDelete = async (id) => {
    if (!window.confirm("Delete this sample?")) return;
    await deleteSample(id);
    load();
  };

  const handleStatusChange = async (sampleId, newStatus) => {
    try {
      const sampleToUpdate = samples.find(s => s.sampleId === sampleId);
      const updatedData = { ...sampleToUpdate, status: newStatus };
      await updateSample(sampleId, updatedData);
      load();
    } catch (error) {
      console.error("Failed to update status", error);
      alert("Failed to update status.");
    }
  };

  const stats = {
    totalTest: samples.length,
    processing: samples.filter(s => s.status === "PROCESSING").length,
    rejected: samples.filter(s => s.status === "REJECTED").length,
    completed: samples.filter(s => s.status === "COMPLETED").length,
  };

  const typeCounts = {
    blood: samples.filter(s => s.sampleType === "Blood").length,
    urine: samples.filter(s => s.sampleType === "Urine").length,
    stool: samples.filter(s => s.sampleType === "Stool").length,
    sputum: samples.filter(s => s.sampleType === "Sputum").length,
  };

  return (
    <div className="p-6">

      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-semibold">Sample Management</h2>
        <button
          className="bg-green-600 text-white px-4 py-2 rounded-lg"
          onClick={onAdd}
        >
          + Register Sample
        </button>
      </div>

      <SampleStats stats={stats} />
      <SampleTypesBar counts={typeCounts} />

      {/* ✅ TABLE CONTAINER */}
      <div className="mt-4 bg-white rounded-xl shadow overflow-hidden">

        {/* ✅ SCROLL AREA */}
        <div className="max-h-[420px] overflow-y-auto overflow-x-auto">
          <table className="w-full border-collapse">
            <thead className="bg-gray-100 sticky top-0 z-10 shadow">
              <tr>
                <th className="p-3">Test ID</th>
                <th className="p-3">Patient Code</th>
                <th className="p-3">Patient</th>
                <th className="p-3">Test</th>
                <th className="p-3">Type</th>
                <th className="p-3">Collection Time</th>
                <th className="p-3">Status</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {samples.map((sample, index) => (
                <SampleCard
                  key={sample.sampleId}
                  sample={sample}
                  even={index % 2 === 0}
                  onView={() => onView(sample)}
                  onEdit={() => onEdit(sample)}
                  onDelete={() => onDelete(sample.sampleId)}
                  onStatusChange={handleStatusChange}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {open && (
        <RegisterSampleModal
          initialData={selectedSample}
          mode={mode}
          onClose={() => setOpen(false)}
          onSuccess={load}
        />
      )}
    </div>
  );
}
