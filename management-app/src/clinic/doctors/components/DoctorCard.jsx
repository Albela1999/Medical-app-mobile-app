// /doctors/components/DoctorCard.jsx
import React from "react";

export default function DoctorCard({ doctor, onEdit, onDelete }) {
  const schedule = doctor.weekly_schedule || {};

  return (
    <div
      className="
        group relative
        bg-white
        rounded-2xl
        border
        p-6
        shadow-md
        transition-all duration-300 ease-out
        hover:-translate-y-1
        hover:shadow-2xl
        hover:bg-gradient-to-br
        hover:from-yellow-50 hover:via-amber-50 hover:to-orange-100
      "
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-4">
          
          {/* Avatar */}
          <div
            className="
              w-14 h-14 rounded-full
              flex items-center justify-center
              bg-yellow-100 text-yellow-700
              transition
              group-hover:bg-yellow-500
              group-hover:text-white
            "
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M12 11c2.21 0 4-1.79 4-4S14.21 3 12 3 8 4.79 8 7s1.79 4 4 4zM6 20a6 6 0 0112 0"
              />
            </svg>
          </div>

          {/* Name & Info */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 group-hover:text-yellow-800 transition">
              Dr. {doctor.first_name} {doctor.last_name}
            </h3>
            <div className="text-sm text-yellow-700 font-medium">
              {doctor.title || doctor.specialty}
            </div>
            <div className="text-sm text-gray-500">
              {doctor.department}
            </div>
          </div>
        </div>

        {/* Rating */}
        <div className="text-right">
          <div className="text-xs text-gray-500">Rating</div>
          <div className="text-lg font-semibold text-gray-800">
            {doctor.rating ?? "—"}
          </div>
        </div>
      </div>

      {/* Experience */}
      <div className="mt-4 text-sm">
        <div className="font-semibold text-gray-700">
          {doctor.qualification}
        </div>
        <div className="text-gray-600">
          Experience:{" "}
          {doctor.experienceYears
            ? `${doctor.experienceYears} years`
            : doctor.experience || "—"}
        </div>
      </div>

      {/* Weekly Schedule */}
      <div className="mt-5">
        <div className="font-semibold mb-3 text-gray-700">
          Weekly Schedule
        </div>

        <div className="grid grid-cols-2 gap-3">
          {[
            "monday",
            "tuesday",
            "wednesday",
            "thursday",
            "friday",
            "saturday",
            "sunday",
          ].map((day) => (
            <div
              key={day}
              className="
                bg-gray-50
                group-hover:bg-white/70
                transition
                p-3 rounded-lg min-h-[56px]
              "
            >
              <div className="text-xs font-semibold text-gray-700">
                {day.charAt(0).toUpperCase() + day.slice(1)}
              </div>
              <div className="text-sm mt-1 text-gray-600">
                {schedule[day]?.length ? (
                  schedule[day].map((s, i) => (
                    <div key={i}>{s}</div>
                  ))
                ) : (
                  <span className="text-gray-400">—</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-6 flex items-center justify-between">
        <div className="text-sm text-yellow-700 flex items-center gap-2 font-medium">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 5a2 2 0 012-2h.5a2 2 0 012 2v1M7 13v2a2 2 0 002 2h6a2 2 0 002-2v-2M21 8v6a2 2 0 01-2 2H5"
            />
          </svg>
          {doctor.contact_number || "—"}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onEdit(doctor.doctor_uuid)}
            className="
              px-4 py-2 rounded-full text-sm font-medium
              bg-yellow-400 hover:bg-yellow-500
              text-white shadow transition
            "
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(doctor.doctor_uuid)}
            className="
              px-4 py-2 rounded-full text-sm font-medium
              bg-red-500 hover:bg-red-600
              text-white shadow transition
            "
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
