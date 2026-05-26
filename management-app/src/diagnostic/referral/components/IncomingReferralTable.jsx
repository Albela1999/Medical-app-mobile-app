import IncomingReferralRow from "./IncomingReferralRow";

export default function IncomingReferralTable({ data, onRefresh }) {
  return (
    <div className="bg-white rounded-xl shadow flex-1 overflow-hidden">
      <div className="h-full overflow-y-auto overflow-x-auto pb-24">
        <table className="w-full">
          <thead className="sticky top-0 bg-white border-b">
            <tr className="text-sm text-gray-600">
              <th className="p-3">Referral Code</th>
              <th className="p-3">Patient Code</th>
              <th>Patient</th>
              <th>Service</th>
              <th>Referred By</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan="6" className="p-6 text-center text-gray-500">
                  No incoming referrals
                </td>
              </tr>
            ) : (
              data.map(r => (
                <IncomingReferralRow
                  key={r.referralId}
                  data={r}
                  onRefresh={onRefresh}
                />
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
