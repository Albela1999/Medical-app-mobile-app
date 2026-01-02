export default function DashboardStats({ revenue, bloodTests }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Stat title="Billing Revenue (₹)" value={revenue} />
      <Stat title="Blood Tests" value={bloodTests} />
    </div>
  );
}

function Stat({ title, value }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <p className="text-gray-500 text-sm">{title}</p>
      <h3 className="text-2xl font-bold">{value}</h3>
    </div>
  );
}
