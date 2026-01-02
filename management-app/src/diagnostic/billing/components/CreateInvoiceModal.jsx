import React, { useState } from "react";
import { createInvoice } from "../api/billingApi";
import InvoiceItemsTable from "./InvoiceItemsTable";

export default function CreateInvoiceModal({ onClose }) {

  const [invoice, setInvoice] = useState({
    patientId: "",
    patientName: "",
    facilityId: "11111111-1111-1111-1111-111111111111",
    facilityName: "MedMeeasy Diagnostic Center",
    paymentStatus: "PAID",
    paymentMode: "CASH",
    amountPaid: 0,
    items: []
  });

  const submit = async () => {
    if (!invoice.patientId || !invoice.patientName) {
      alert("Patient details required");
      return;
    }

    if (invoice.items.length === 0) {
      alert("Add at least one service");
      return;
    }

    await createInvoice(invoice);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white w-[720px] p-6 rounded-lg">

        <h3 className="text-lg font-semibold mb-4">Create Invoice</h3>

        <input
          className="border p-2 w-full mb-2"
          placeholder="Patient ID"
          onChange={(e) =>
            setInvoice({ ...invoice, patientId: e.target.value })
          }
        />

        <input
          className="border p-2 w-full mb-4"
          placeholder="Patient Name"
          onChange={(e) =>
            setInvoice({ ...invoice, patientName: e.target.value })
          }
        />

        <InvoiceItemsTable
          items={invoice.items}
          setItems={(items) => setInvoice({ ...invoice, items })}
        />

        {/* Payment */}
        <div className="grid grid-cols-3 gap-3 mt-4">
          <select
            className="border p-2"
            onChange={(e) =>
              setInvoice({ ...invoice, paymentStatus: e.target.value })
            }
          >
            <option value="PAID">PAID</option>
            <option value="UNPAID">UNPAID</option>
            <option value="PARTIAL">PARTIAL</option>
          </select>

          <select
            className="border p-2"
            onChange={(e) =>
              setInvoice({ ...invoice, paymentMode: e.target.value })
            }
          >
            <option>CASH</option>
            <option>UPI</option>
            <option>CARD</option>
          </select>

          {invoice.paymentStatus === "PARTIAL" && (
            <input
              className="border p-2"
              placeholder="Amount Paid"
              type="number"
              onChange={(e) =>
                setInvoice({ ...invoice, amountPaid: e.target.value })
              }
            />
          )}
        </div>

        <div className="flex justify-end gap-3 mt-5">
          <button className="border px-4 py-2" onClick={onClose}>
            Cancel
          </button>
          <button
            className="bg-green-600 text-white px-4 py-2 rounded"
            onClick={submit}
          >
            Save Invoice
          </button>
        </div>
      </div>
    </div>
  );
}
