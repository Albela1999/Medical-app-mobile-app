import React from "react";
import BillingStatusBadge from "./BillingStatusBadge";
import { Link } from "react-router-dom";

export default function BillingCard({ invoice }) {
  return (
    <div className="p-4 mb-3 border rounded-xl shadow-sm hover:shadow-md transition bg-white">
      <div className="flex justify-between items-center">
        
        {/* Patient info */}
        <div>
          <h3 className="font-semibold text-lg">{invoice.patientName}</h3>
          <p className="text-gray-500 text-sm">Service: {invoice.service}</p>
        </div>

        {/* Amount, status & actions */}
        <div className="flex items-center gap-4 text-right">

          <p className="font-semibold text-gray-700 text-lg">
            ₹{invoice.totalAmount}
          </p>

          <BillingStatusBadge status={invoice.paymentStatus} />

          <Link
            to={`/clinic/billing/${invoice.invoiceId}`}
            className="text-blue-600 underline"
          >
            View
          </Link>

          <a
            href={`/clinic/billing/download/${invoice.invoiceId}`}
            className="text-purple-600 underline"
          >
            Print
          </a>
        </div>
      </div>
    </div>
  );
}
