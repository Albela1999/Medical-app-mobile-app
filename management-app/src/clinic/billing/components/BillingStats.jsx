import React from "react";

export default function BillingStats({ invoices }) {
  const paid = invoices.filter(i => i.paymentStatus === "Paid").length;
  const pending = invoices.filter(i => i.paymentStatus === "Pending").length;
  const overdue = invoices.filter(i => i.paymentStatus === "Overdue").length;

  const revenue = invoices
    .filter(i => i.paymentStatus === "Paid")
    .reduce((sum, i) => sum + Number(i.totalAmount), 0);

  return (
    <div className="grid grid-cols-4 gap-4 mb-6">

      <div className="p-4 bg-green-100 border border-green-300 rounded-xl">
        <p className="text-gray-500 text-sm">Total Revenue</p>
        <h3 className="text-2xl font-bold text-green-700">₹{revenue}</h3>
      </div>

      <div className="p-4 bg-blue-100 border border-blue-300 rounded-xl">
        <p className="text-gray-500 text-sm">Paid</p>
        <h3 className="text-2xl font-bold text-blue-700">{paid}</h3>
      </div>

      <div className="p-4 bg-yellow-100 border border-yellow-300 rounded-xl">
        <p className="text-gray-500 text-sm">Pending</p>
        <h3 className="text-2xl font-bold text-yellow-700">{pending}</h3>
      </div>

      <div className="p-4 bg-red-100 border border-red-300 rounded-xl">
        <p className="text-gray-500 text-sm">Overdue</p>
        <h3 className="text-2xl font-bold text-red-700">{overdue}</h3>
      </div>
    </div>
  );
}
