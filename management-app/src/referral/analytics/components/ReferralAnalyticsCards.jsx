export default function ReferralAnalyticsCards({ data }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <Card title="Total Referrals" value={data.totalReferrals} />
      <Card title="Completed Referrals" value={data.completedReferrals} />
      <Card title="Conversion Rate (%)" value={data.conversionRate?.toFixed(1)} />
      <Card title="Total Commission (₹)" value={data.totalCommission} />
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow border">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-2xl font-semibold mt-2">{value}</p>
    </div>
  );
}
