import React, { useEffect, useState } from "react";
import { getInvoices } from "../api/billingApi";
import BillingStats from "../components/BillingStats";
import BillingCard from "../components/BillingCard";
import CreateInvoice from "./CreateInvoice";
import { Link } from "react-router-dom";

export default function BillingList() {
  const [invoices, setInvoices] = useState([]);
  const [showCreate, setShowCreate] = useState(false);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const res = await getInvoices();
    setInvoices(res.data);
  };

  // Stats
  const paidCount = invoices.filter(i => i.paymentStatus === "Paid").length;
  const pendingCount = invoices.filter(i => i.paymentStatus === "Pending").length;
  const overdueCount = invoices.filter(i => i.paymentStatus === "Overdue").length;

  const totalRevenue = invoices
    .filter(i => i.paymentStatus === "Paid")
    .reduce((sum, inv) => sum + Number(inv.totalAmount), 0);

  return (
    <div className="p-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Billing & Invoices</h2>

        <button
          onClick={() => setShowCreate(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          + Create Invoice
        </button>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="p-4 bg-green-100 border border-green-300 rounded-xl">
          <p className="text-gray-500 text-sm">Total Revenue</p>
          <h3 className="text-2xl font-bold text-green-700">₹{totalRevenue}</h3>
        </div>

        <div className="p-4 bg-blue-100 border border-blue-300 rounded-xl">
          <p className="text-gray-500 text-sm">Paid</p>
          <h3 className="text-2xl font-bold text-blue-700">{paidCount}</h3>
        </div>

        <div className="p-4 bg-yellow-100 border border-yellow-300 rounded-xl">
          <p className="text-gray-500 text-sm">Pending</p>
          <h3 className="text-2xl font-bold text-yellow-700">{pendingCount}</h3>
        </div>

        <div className="p-4 bg-red-100 border border-red-300 rounded-xl">
          <p className="text-gray-500 text-sm">Overdue</p>
          <h3 className="text-2xl font-bold text-red-700">{overdueCount}</h3>
        </div>
      </div>

      {/* --------------------------------------------- */}
      {/* SCROLLABLE INVOICE LIST                       */}
      {/* --------------------------------------------- */}
      <div className="max-h-[65vh] overflow-y-auto pr-2">

        {invoices.length === 0 && (
          <p className="text-gray-500 text-center mt-20">No invoices found.</p>
        )}

        {invoices.map(inv => (
          <div
            key={inv.invoiceId}
            className="p-4 mb-3 border rounded-xl shadow-sm hover:shadow-md transition"
          >
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-semibold text-lg">{inv.patientName}</h3>
                <p className="text-gray-500 text-sm">Service: {inv.service}</p>
              </div>

              <div className="flex items-center gap-4">
                <p className="font-semibold text-gray-700">₹{inv.totalAmount}</p>

                <span
                  className={`px-3 py-1 rounded-full text-sm ${
                    inv.paymentStatus === "Paid"
                      ? "bg-green-100 text-green-700"
                      : inv.paymentStatus === "Pending"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {inv.paymentStatus}
                </span>

                {/* VIEW */}
                <Link
                  to={`/clinic/billing/view/${inv.invoiceId}`}
                  className="text-blue-600 underline"
                >
                  View
                </Link>

                {/* PRINT */}
                <Link
                  to={`/clinic/billing/download/${inv.invoiceId}`}
                  className="text-purple-600 underline"
                >
                  Print
                </Link>
              </div>
            </div>
          </div>
        ))}

      </div>

      {/* CREATE INVOICE MODAL */}
      {showCreate && (
        <CreateInvoice onClose={() => setShowCreate(false)} onCreated={load} />
      )}
    </div>
  );
}
