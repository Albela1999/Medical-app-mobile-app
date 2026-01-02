// src/diagnostic/testrequest/components/TestRequestStats.jsx
export default function TestRequestStats({ data = [] }) {

  const getStatus = (d) => d.reportStatus || d.status || "";

  const generated = data.filter(d => getStatus(d) === "GENERATED").length;
  const verified  = data.filter(d => getStatus(d) === "VERIFIED").length;
  const published = data.filter(d => getStatus(d) === "PUBLISHED").length;
  const urgent    = data.filter(d => getStatus(d) === "URGENT").length;

  return (
    <div className="grid grid-cols-4 gap-4 mb-6">
      <StatCard title="Generated" value={generated} color="blue" />
      <StatCard title="Verified" value={verified} color="green" />
      <StatCard title="Published" value={published} color="purple" />
      <StatCard
        title="Urgent"
        value={urgent}
        color="red"
        flash={urgent > 0}   // 🚨 ONLY FLASH WHEN > 0
      />
    </div>
  );
}

/* ---------------------------------- */
/*            CARD COMPONENT          */
/* ---------------------------------- */
function StatCard({ title, value, color, flash = false }) {
  const base =
    "p-5 rounded-xl border transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg";

  const styles = {
    blue: "bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100",
    green: "bg-green-50 border-green-200 text-green-700 hover:bg-green-100",
    purple: "bg-purple-50 border-purple-200 text-purple-700 hover:bg-purple-100",
    red: "bg-red-50 border-red-300 text-red-700 hover:bg-red-100",
  };

  return (
    <div
      className={`${base} ${styles[color]} ${
        flash ? "animate-pulse ring-2 ring-red-400" : ""
      }`}
    >
      <p className="text-sm font-medium opacity-80">{title}</p>
      <p className="text-3xl font-bold mt-1">{value}</p>
    </div>
  );
}
