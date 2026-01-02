import React, { useEffect, useState } from "react";
import { getInvoice } from "../api/billingApi";
import { Link, useParams } from "react-router-dom";
import { invoiceAPI } from "../../../utils/api";   // ⭐ IMPORTANT

export default function ViewInvoice() {
  const { id } = useParams();
  const [inv, setInv] = useState(null);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const res = await getInvoice(id);
    setInv(res.data);
  };

  // ⭐ FIXED — Uses apiClient (NOT axios on localhost:3000)
  const handleDownload = async () => {
    try {
      const response = await invoiceAPI.download(inv.invoiceId);

      const blob = new Blob([response.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = `invoice-${inv.invoiceNumber}.pdf`;
      a.click();

      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Download error:", err);
    }
  };

  if (!inv) return <div className="p-6">Loading invoice…</div>;

  const statusClass = {
    Paid: "bg-green-100 text-green-700",
    Pending: "bg-yellow-100 text-yellow-700",
    Overdue: "bg-red-100 text-red-700",
    Cancelled: "bg-gray-200 text-gray-600",
  }[inv.paymentStatus];

  return (
    <div className="p-6 max-w-3xl mx-auto">

      <Link to="/clinic/billing" className="text-blue-600 underline mb-4 inline-block">
        ← Back to Billing
      </Link>

      <div className="bg-white p-8 rounded-2xl shadow-md border">

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-semibold">Invoice Details</h2>

          <span className={`px-4 py-1 rounded-full text-sm font-semibold ${statusClass}`}>
            {inv.paymentStatus}
          </span>
        </div>

        <p className="text-gray-600 mb-8">
          <strong>Invoice #:</strong> {inv.invoiceNumber}
        </p>

        <div className="grid grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-semibold mb-2">Patient Information</h3>
            <p className="text-gray-700"><strong>Name:</strong> {inv.patientName}</p>
            <p className="text-gray-700"><strong>UUID:</strong> {inv.patientUuid}</p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">Invoice Details</h3>
            <p className="text-gray-700"><strong>Invoice Date:</strong> {inv.invoiceDate}</p>
            <p className="text-gray-700"><strong>Due Date:</strong> {inv.dueDate}</p>
          </div>
        </div>

        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-2">Service Information</h3>
          <p className="text-gray-700"><strong>Service:</strong> {inv.service}</p>
        </div>

        <div className="bg-gray-50 p-6 rounded-xl border mb-8">
          <h3 className="text-lg font-semibold mb-4">Amount Summary</h3>

          <div className="grid grid-cols-2 text-gray-700 mb-2">
            <span>Total Amount:</span>
            <span className="font-semibold text-right">₹{inv.totalAmount}</span>
          </div>

          <div className="grid grid-cols-2 text-gray-700 mb-2">
            <span>Amount Paid:</span>
            <span className="font-semibold text-right">₹{inv.amountPaid}</span>
          </div>

          <div className="grid grid-cols-2 text-gray-700">
            <span>Balance:</span>
            <span className="font-semibold text-right">
              ₹{(inv.totalAmount - inv.amountPaid).toFixed(2)}
            </span>
          </div>
        </div>

        {/* ⭐ FIXED BUTTONS */}
        <div className="flex gap-4">
          <button
            onClick={handleDownload}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            Download Invoice
          </button>

          <button
            onClick={() => window.print()}
            className="bg-gray-800 text-white px-6 py-3 rounded-lg hover:bg-black"
          >
            Print
          </button>
        </div>

      </div>
    </div>
  );
}
