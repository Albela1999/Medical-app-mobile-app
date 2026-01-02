// src/clinic/emr/pages/ViewEmr.jsx
import React, { useEffect, useState } from "react";
import Modal from "../components/Modal";
import { getEmrById } from "../api/emrApi";

export default function ViewEmr({ id, open = true, onClose }) {
  const [data, setData] = useState(null);

  useEffect(() => {
    if (!id) return;
    getEmrById(id)
      .then(res => {
        const d = res.data ?? res;
        if (d.visitDate && typeof d.visitDate !== "string") {
          d.visitDate = new Date(d.visitDate).toISOString().split("T")[0];
        }
        setData(d);
      })
      .catch(err => {
        console.error("load failed", err);
        setData(null);
      });
  }, [id]);

  if (!open || !data) return null;

  return (
    <Modal open={open} onClose={onClose} panelWidth="w-[700px]" glass>
      {/* Header */}
      <div className="mb-5">
        <h2 className="text-2xl font-bold text-gray-800">
          🩺 EMR Details
        </h2>
        <p className="text-sm text-gray-500">
          Patient medical record overview
        </p>
      </div>

      {/* Content Card */}
      <div
        className="
          rounded-2xl p-6
          bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-50
          border shadow-inner
          space-y-4
        "
      >
        {/* Basic Info */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <div className="text-xs text-gray-500">Patient</div>
            <div className="font-semibold text-gray-800">
              {data.patientName}
            </div>
          </div>

          <div>
            <div className="text-xs text-gray-500">Doctor</div>
            <div className="font-semibold text-gray-800">
              {data.doctorName}
            </div>
          </div>

          <div>
            <div className="text-xs text-gray-500">Visit Date</div>
            <div className="font-medium text-gray-700">
              {data.visitDate}
            </div>
          </div>

          <div>
            <div className="text-xs text-gray-500">Follow-up</div>
            <div className="font-medium text-gray-700">
              {data.followUp || "None"}
            </div>
          </div>
        </div>

        {/* Chief Complaint */}
        <div>
          <div className="text-sm font-semibold text-gray-700">
            Chief Complaint
          </div>
          <div className="mt-1 text-sm text-gray-700 bg-white/70 p-3 rounded-xl">
            {data.chiefComplaint || "—"}
          </div>
        </div>

        {/* Diagnosis */}
        <div>
          <div className="text-sm font-semibold text-gray-700">
            Diagnosis
          </div>
          <div className="mt-1 text-sm text-gray-700 bg-white/70 p-3 rounded-xl">
            {data.diagnosis || "—"}
          </div>
        </div>

        {/* Treatment */}
        <div>
          <div className="text-sm font-semibold text-gray-700">
            Treatment
          </div>
          <div className="mt-1 text-sm text-gray-700 bg-white/70 p-3 rounded-xl">
            {data.treatment || "—"}
          </div>
        </div>

        {/* Vitals */}
        <div>
          <div className="text-sm font-semibold text-gray-700 mb-2">
            🧪 Vitals
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="vital-box">
              <span>BP</span>
              <b>{data.bpSystolic ?? "—"}/{data.bpDiastolic ?? "—"} mmHg</b>
            </div>
            <div className="vital-box">
              <span>Pulse</span>
              <b>{data.pulse ?? "—"} bpm</b>
            </div>
            <div className="vital-box">
              <span>Temp</span>
              <b>{data.temperature ?? "—"} °C</b>
            </div>
            <div className="vital-box">
              <span>SpO₂</span>
              <b>{data.oxygenSaturation ?? "—"} %</b>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end pt-4">
          <button
            onClick={onClose}
            className="
              px-5 py-2 rounded-lg
              bg-gradient-to-r from-sky-500 to-blue-600
              hover:from-sky-600 hover:to-blue-700
              text-white font-semibold
              shadow transition
            "
          >
            Close
          </button>
        </div>
      </div>

      {/* Styles */}
      <style>
        {`
          .vital-box {
            background: rgba(255,255,255,0.75);
            padding: 12px;
            border-radius: 14px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            border: 1px solid rgba(0,0,0,0.06);
          }
          .vital-box span {
            font-size: 12px;
            color: #64748b;
          }
          .vital-box b {
            color: #1f2937;
          }
        `}
      </style>
    </Modal>
  );
}
