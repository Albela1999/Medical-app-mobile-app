import React, { useState, useEffect } from "react";
import { createInvoice } from "../api/billingApi";
import { getPatients } from "../../patient/api/patientApi";
import InvoiceItemsTable from "./InvoiceItemsTable";

export default function CreateInvoiceModal({ onClose }) {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  const [invoice, setInvoice] = useState({
    patientId: "",
    patientName: "",
    patientCode: "",
    testRequestId: "",
    facilityId: localStorage.getItem("facilityId") || "11111111-1111-1111-1111-111111111111",
    facilityName: localStorage.getItem("facilityName") || "MedMeeasy Diagnostic Center",
    paymentStatus: "PAID",
    paymentMode: "CASH",
    amountPaid: 0,
    items: []
  });

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getPatients();
        setPatients(res.data || []);
      } catch (err) {
        console.error("Failed to load patients", err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handlePatientChange = (e) => {
    const patientName = e.target.value;
    const p = patients.find(curr => curr.name === patientName);
    setInvoice({
      ...invoice,
      patientName,
      patientId: p?.patientId || "",
      patientCode: p?.patientCode || ""
    });
  };

  const submit = async () => {
    if (!invoice.patientName) {
      alert("Patient selection required");
      return;
    }

    if (invoice.items.length === 0) {
      alert("Add at least one service/test");
      return;
    }

    const totalAmount = invoice.items.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);
    const invoiceNumber = `INV-${Date.now()}`;

    let amountPaid = parseFloat(invoice.amountPaid) || 0;
    if (invoice.paymentStatus === "PAID") amountPaid = totalAmount;
    if (invoice.paymentStatus === "UNPAID") amountPaid = 0;

    const requestData = {
      ...invoice,
      invoiceNumber,
      totalAmount,
      amountPaid,
    };

    try {
      await createInvoice(requestData);
      onClose();
    } catch (err) {
      alert(err?.message || "Failed to create invoice");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl p-6 rounded-xl shadow-2xl">
        <h3 className="text-xl font-bold mb-6 text-gray-800 border-b pb-2">Create New Invoice</h3>

        <div className="grid grid-cols-2 gap-4 mb-4">
          {/* Patient Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Select Patient</label>
            <select
              className="w-full border p-2 rounded-lg bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none"
              value={invoice.patientName}
              onChange={handlePatientChange}
            >
              <option value="">{loading ? "Loading..." : "-- Choose Patient --"}</option>
              {patients.map((p) => (
                <option key={p.patientId} value={p.name}>
                  {p.name} ({p.patientCode})
                </option>
              ))}
            </select>
          </div>

          {/* Test Request ID (Manual or Auto-link) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Test ID (Optional)</label>
            <input
              className="w-full border p-2 rounded-lg bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="e.g. TR-2026-X1"
              value={invoice.testRequestId}
              onChange={(e) => setInvoice({ ...invoice, testRequestId: e.target.value })}
            />
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Invoice Items</label>
          <InvoiceItemsTable
            items={invoice.items}
            setItems={(items) => setInvoice({ ...invoice, items })}
          />
        </div>

        {/* Payment Details */}
        <div className="bg-blue-50 p-4 rounded-lg mb-6">
          <h4 className="text-sm font-semibold text-blue-800 mb-3">Payment Information</h4>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-500 uppercase">Status</label>
              <select
                className="w-full border p-2 rounded mt-1 outline-none"
                value={invoice.paymentStatus}
                onChange={(e) => setInvoice({ ...invoice, paymentStatus: e.target.value })}
              >
                <option value="PAID">PAID</option>
                <option value="UNPAID">UNPAID</option>
                <option value="PARTIAL">PARTIAL</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 uppercase">Mode</label>
              <select
                className="w-full border p-2 rounded mt-1 outline-none"
                value={invoice.paymentMode}
                onChange={(e) => setInvoice({ ...invoice, paymentMode: e.target.value })}
              >
                <option>CASH</option>
                <option>UPI</option>
                <option>CARD</option>
              </select>
            </div>

            {invoice.paymentStatus === "PARTIAL" && (
              <div>
                <label className="block text-xs font-medium text-gray-500 uppercase">Initial Payment</label>
                <input
                  className="w-full border p-2 rounded mt-1 outline-none"
                  placeholder="Amount"
                  type="number"
                  value={invoice.amountPaid}
                  onChange={(e) => setInvoice({ ...invoice, amountPaid: e.target.value })}
                />
              </div>
            )}
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t">
          <button 
            className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium" 
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 shadow-md font-medium transition-colors"
            onClick={submit}
          >
            Generate Invoice
          </button>
        </div>
      </div>
    </div>
  );
}
