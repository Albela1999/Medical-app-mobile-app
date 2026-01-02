import React, { useState } from "react";
import { createInvoice } from "../api/billingApi";

export default function CreateInvoice({ onClose, onCreated }) {

  const [form, setForm] = useState({
    invoiceNumber: "",
    patientUuid: "",
    patientName: "",
    service: "",
    totalAmount: "",
    amountPaid: 0,
    paymentStatus: "Pending",
    dueDate: "",
  });

  const update = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async () => {
    const res = await createInvoice(form);

    // refresh list in parent page
    if (onCreated) onCreated(res.data);

    // close modal/panel
    if (onClose) onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm flex justify-center items-center p-4">
      <div className="bg-white p-6 rounded-xl w-full max-w-lg shadow-xl">

        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Create Invoice</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-black"
          >
            ✕
          </button>
        </div>

        <div className="grid gap-4">

          <input name="invoiceNumber" className="border p-3 rounded-lg"
                 placeholder="Invoice Number" onChange={update} />

          <input name="patientUuid" className="border p-3 rounded-lg"
                 placeholder="Patient UUID" onChange={update} />

          <input name="patientName" className="border p-3 rounded-lg"
                 placeholder="Patient Name" onChange={update} />

          <input name="service" className="border p-3 rounded-lg"
                 placeholder="Service" onChange={update} />

          <input name="totalAmount" type="number" className="border p-3 rounded-lg"
                 placeholder="Total Amount" onChange={update} />

          <input name="amountPaid" type="number" className="border p-3 rounded-lg"
                 placeholder="Amount Paid" onChange={update} />

          <select name="paymentStatus" className="border p-3 rounded-lg"
                  onChange={update}>
            <option>Pending</option>
            <option>Paid</option>
            <option>Overdue</option>
            <option>Cancelled</option>
          </select>

          <input name="dueDate" type="date" className="border p-3 rounded-lg"
                 onChange={update} />

          <button
            onClick={submit}
            className="bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
          >
            Create Invoice
          </button>

        </div>
      </div>
    </div>
  );
}
