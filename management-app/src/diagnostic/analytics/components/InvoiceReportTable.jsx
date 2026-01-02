export default function InvoiceReportTable({ invoices }) {
  return (
    <table className="min-w-full text-sm">
      <thead className="sticky top-0 bg-gray-100 z-10">
        <tr className="text-left text-gray-600">
          <th className="px-4 py-3">Invoice #</th>
          <th className="px-4 py-3">Patient</th>
          <th className="px-4 py-3">Total</th>
          <th className="px-4 py-3">Paid</th>
          <th className="px-4 py-3">Status</th>
          <th className="px-4 py-3">Date</th>
        </tr>
      </thead>

      <tbody>
        {invoices.map((inv) => (
          <tr key={inv.invoiceId} className="border-t hover:bg-gray-50">
            <td className="px-4 py-3">{inv.invoiceNumber}</td>
            <td className="px-4 py-3">{inv.patientName}</td>
            <td className="px-4 py-3">₹{inv.totalAmount}</td>
            <td className="px-4 py-3">₹{inv.amountPaid}</td>
            <td className="px-4 py-3">
              <span className={`px-2 py-1 rounded text-xs font-medium ${
                inv.paymentStatus === "PAID"
                  ? "bg-green-100 text-green-700"
                  : inv.paymentStatus === "PARTIAL"
                  ? "bg-yellow-100 text-yellow-700"
                  : "bg-red-100 text-red-700"
              }`}>
                {inv.paymentStatus}
              </span>
            </td>
            <td className="px-4 py-3">{inv.invoiceDate}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
