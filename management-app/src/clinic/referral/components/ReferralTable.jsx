import ReferralRow from "./ReferralRow";

export default function ReferralTable({ data }) {
  return (
    <div className="bg-white rounded-xl shadow flex-1 overflow-hidden">

      <div className="h-full overflow-y-auto pb-24">
        <table className="w-full">
          <thead className="sticky top-0 bg-white border-b">
            <tr className="text-sm text-gray-600">
              <th className="p-3">Referral Code</th>
              <th>Patient</th>
              <th>Service</th>
              <th>Status</th>
              <th>Commission</th>
              <th>Created</th>
            </tr>
          </thead>

          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan="6" className="p-6 text-center text-gray-500">
                  No referrals created
                </td>
              </tr>
            ) : (
              data.map(r => (
                <ReferralRow key={r.referralId} data={r} />
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
