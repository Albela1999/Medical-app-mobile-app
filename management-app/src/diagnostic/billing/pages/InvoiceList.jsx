import React, { useEffect, useMemo, useState } from "react";
import {
  getInvoices,
  deleteInvoice as deleteInvoiceApi,
  downloadInvoice as downloadInvoiceApi,
} from "../api/billingApi";
import CreateInvoiceModal from "../components/CreateInvoiceModal";
import ConfirmModal from "../components/common/ConfirmModal";

export default function InvoiceList() {
  const [invoices, setInvoices] = useState([]);
  const [open, setOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  // 🔍 Search & sort state
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState("createdAt");
  const [sortDir, setSortDir] = useState("desc");

  const loadInvoices = async () => {
    const res = await getInvoices();
    setInvoices(res.data || []);
  };

  useEffect(() => {
    loadInvoices();
  }, []);

  // ⬇ Download Invoice
  const downloadInvoice = async (id) => {
    const res = await downloadInvoiceApi(id);
    const blob = new Blob([res.data], { type: "application/pdf" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `invoice-${id}.pdf`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  // 🔁 Sort handler
  const handleSort = (field) => {
    if (field === sortField) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDir("asc");
    }
  };

  // 🔍 Filter + sort invoices
  const filteredInvoices = useMemo(() => {
    let data = [...invoices];

    // Search
    if (search) {
      data = data.filter(
        (i) =>
          i.invoiceNumber?.toLowerCase().includes(search.toLowerCase()) ||
          i.patientName?.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Sort
    data.sort((a, b) => {
      let x = a[sortField];
      let y = b[sortField];

      if (sortField === "createdAt") {
        x = x ? new Date(x).getTime() : 0;
        y = y ? new Date(y).getTime() : 0;
      }

      if (typeof x === "string") x = x.toLowerCase();
      if (typeof y === "string") y = y.toLowerCase();

      return sortDir === "asc" ? (x > y ? 1 : -1) : (x < y ? 1 : -1);
    });

    return data;
  }, [invoices, search, sortField, sortDir]);

  const Arrow = ({ field }) =>
    sortField === field ? (sortDir === "asc" ? " ▲" : " ▼") : "";

  // Calculate summary from filtered invoices
  const summary = useMemo(() => {
    const totalAmount = filteredInvoices.reduce((sum, inv) => sum + (inv.totalAmount || 0), 0);
    const paidAmount = filteredInvoices.reduce((sum, inv) => sum + (inv.amountPaid || 0), 0);
    const unpaidAmount = Math.max(0, totalAmount - paidAmount);
    const totalCount = filteredInvoices.length;
    const paidCount = filteredInvoices.filter(inv => inv.paymentStatus === "PAID").length;
    const partialCount = filteredInvoices.filter(inv => inv.paymentStatus === "PARTIAL").length;
    const unpaidCount = filteredInvoices.filter(inv => inv.paymentStatus === "UNPAID").length;
    return { totalAmount, paidAmount, unpaidAmount, totalCount, paidCount, partialCount, unpaidCount };
  }, [filteredInvoices]);

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Billing & Invoices</h2>
        <div className="flex gap-2">
          <button
            onClick={loadInvoices}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Refresh
          </button>
          <button
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            onClick={() => setOpen(true)}
          >
            + Create Invoice
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg shadow border">
          <p className="text-sm text-gray-500">Total Amount</p>
          <p className="text-2xl font-semibold">₹{summary.totalAmount.toFixed(2)}</p>
          <p className="text-xs text-gray-400">{summary.totalCount} invoices</p>
        </div>
        <div className="bg-green-50 p-4 rounded-lg shadow border">
          <p className="text-sm text-gray-500">Paid Amount</p>
          <p className="text-2xl font-semibold text-green-700">₹{summary.paidAmount}</p>
          <p className="text-xs text-gray-400">{summary.paidCount} paid, {summary.partialCount} partial</p>
        </div>
        <div className="bg-red-50 p-4 rounded-lg shadow border">
          <p className="text-sm text-gray-500">Unpaid Amount</p>
          <p className="text-2xl font-semibold text-red-700">₹{summary.unpaidAmount}</p>
          <p className="text-xs text-gray-400">{summary.unpaidCount} unpaid</p>
        </div>
      </div>

      {/* Search */}
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search by invoice no or patient"
        className="border px-3 py-2 rounded w-80 mb-4"
      />

      {/* Table */}
      <div className="bg-white rounded-lg shadow">
  <div className="max-h-[420px] overflow-y-auto overflow-x-auto">
    <table className="w-full border-collapse">
      <thead className="sticky top-0 bg-white z-10 shadow-sm">
        <tr className="border-b text-left text-gray-600">
          <th
            className="p-3 cursor-pointer"
            onClick={() => handleSort("invoiceNumber")}
          >
            Invoice No <Arrow field="invoiceNumber" />
          </th>
          <th className="p-3">Patient Code</th>

          <th
            className="p-3 cursor-pointer"
            onClick={() => handleSort("patientName")}
          >
            Patient <Arrow field="patientName" />
          </th>

          <th
            className="p-3 cursor-pointer"
            onClick={() => handleSort("totalAmount")}
          >
            Total <Arrow field="totalAmount" />
          </th>

          <th className="p-3">Status</th>

          <th
            className="p-3 cursor-pointer"
            onClick={() => handleSort("createdAt")}
          >
            Date <Arrow field="createdAt" />
          </th>

          <th className="p-3 text-right">Actions</th>
        </tr>
      </thead>

      <tbody>
        {filteredInvoices.length === 0 && (
          <tr>
            <td colSpan="6" className="p-4 text-center text-gray-500">
              No invoices found
            </td>
          </tr>
        )}

        {filteredInvoices.map((inv) => (
          <tr key={inv.invoiceId} className="border-b hover:bg-gray-50">
            <td className="p-3">{inv.invoiceNumber}</td>
            <td className="p-3">{inv.patientCode || "-"}</td>
            <td className="p-3">{inv.patientName}</td>
            <td className="p-3">₹{inv.totalAmount}</td>

            <td className="p-3">
              <span
                className={`px-2 py-1 rounded text-sm ${
                  inv.paymentStatus === "PAID"
                    ? "bg-green-100 text-green-700"
                    : inv.paymentStatus === "PARTIAL"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {inv.paymentStatus}
              </span>
            </td>

            <td className="p-3">
              {inv.createdAt
                ? new Date(inv.createdAt).toLocaleDateString("en-IN")
                : "-"}
            </td>

            <td className="p-3 flex justify-end gap-2">
              <button
                onClick={() => downloadInvoice(inv.invoiceId)}
                className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                Download
              </button>

              <button
                onClick={() => setDeleteId(inv.invoiceId)}
                className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600"
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</div>


      {open && (
        <CreateInvoiceModal
          onClose={() => {
            setOpen(false);
            loadInvoices();
          }}
        />
      )}

      <ConfirmModal
        open={!!deleteId}
        title="Delete Invoice"
        message="This invoice will be permanently deleted."
        confirmText="Delete"
        onClose={() => setDeleteId(null)}
        onConfirm={async () => {
          await deleteInvoiceApi(deleteId);
          setDeleteId(null);
          loadInvoices();
        }}
      />
    </div>
  );
}
