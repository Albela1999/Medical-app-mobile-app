export default function LowStockMedicines({ list }) {
  const safeList = Array.isArray(list) ? list : [];

  if (safeList.length === 0) {
    return <p className="text-sm text-gray-500">No low stock medicines 🎉</p>;
  }

  return (
    <div className="space-y-2">
      {safeList.map((m, i) => (
        <div
          key={i}
          className="flex justify-between bg-red-50 p-2 rounded"
        >
          <span>{m.medicineName}</span>
          <span className="text-red-600 font-semibold">
            {m.stock}
          </span>
        </div>
      ))}
    </div>
  );
}
