export default function MostPerformedTests({ data }) {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border">
      <h3 className="font-semibold mb-4">Most Performed Tests</h3>

      {data.length === 0 ? (
        <p className="text-sm text-gray-400">No data available</p>
      ) : (
        <ul className="space-y-2">
          {data.map((item, idx) => (
            <li
              key={idx}
              className="flex justify-between text-sm"
            >
              <span>{item.test}</span>
              <span className="font-medium">{item.count}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
