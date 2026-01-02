import React from "react";

export default function SampleTypesBar({ counts }) {
  return (
    <div className="flex gap-3 mb-4 text-sm">
      <span className="px-3 py-1 rounded-full bg-red-100 text-red-700">
        Blood ({counts.blood})
      </span>
      <span className="px-3 py-1 rounded-full bg-yellow-100 text-yellow-700">
        Urine ({counts.urine})
      </span>
      <span className="px-3 py-1 rounded-full bg-green-100 text-green-700">
        Stool ({counts.stool})
      </span>
      <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700">
        Sputum ({counts.sputum})
      </span>
    </div>
  );
}
