export default function RevenueCards({ data }) {
  const cards = [
    { label: "Total Revenue", value: data.totalRevenue },
    { label: "Paid Amount", value: data.paidAmount },
    { label: "Pending Amount", value: data.pendingAmount },
    { label: "Total Invoices", value: data.totalInvoices },
  ];

  return (
    <div className="grid grid-cols-4 gap-4 mb-6">
      {cards.map((c) => (
        <div
          key={c.label}
          className="bg-white rounded-xl p-4 shadow-sm border"
        >
          <p className="text-sm text-gray-500">{c.label}</p>
          <p className="text-xl font-semibold mt-1">
            {typeof c.value === "number" ? `₹${c.value}` : c.value}
          </p>
        </div>
      ))}
    </div>
  );
}
