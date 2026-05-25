import React, { useEffect, useState } from "react";

const DoctorAvailability = () => {
  const [doctors, setDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [search, setSearch] = useState("");

  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");

  const [slots, setSlots] = useState([]);
  const [showModal, setShowModal] = useState(false);

  // FETCH DOCTORS
 // FETCH DOCTORS
// FETCH DOCTORS
useEffect(() => {

  fetch("http://localhost:8080/api/doctors/app")
    .then(res => res.json())

    .then(data => {

      console.log("RAW API:", data);

      // ✅ HANDLE PAGE RESPONSE
      const doctorsArray = Array.isArray(data)
        ? data
        : data.content || [];

      console.log("DOCTORS:", doctorsArray);

      // ✅ GET NEARBY FACILITIES
      const nearbyFacilities = JSON.parse(
        localStorage.getItem("nearbyFacilities") || "[]"
      );

      console.log("NEAR FACILITIES:", nearbyFacilities);

      // ✅ FACILITY IDS
      const nearbyFacilityIds = nearbyFacilities.map(
        f => String(
          f.facility_id || f.facilityId
        ).trim()
      );

      console.log("FACILITY IDS:", nearbyFacilityIds);

      // ✅ FILTER DOCTORS
      const nearbyDoctors = doctorsArray.filter(doc => {

        const doctorFacilityId = String(
          doc.facility_id || doc.facilityId
        ).trim();

        console.log(
          "Doctor:",
          doc.first_name,
          "Facility:",
          doctorFacilityId
        );

        return nearbyFacilityIds.includes(
          doctorFacilityId
        );
      });

      console.log(
        "MATCHED DOCTORS:",
        nearbyDoctors
      );

      // ✅ FORMAT
      const formatted = nearbyDoctors.map(doc => ({

        id: doc.doctor_uuid || doc.doctorUuid,

        name:
          `${doc.title || "Dr."} ${doc.first_name || doc.firstName || ""} ${doc.last_name || doc.lastName || ""}`,

        specialty:
          doc.specialty || "General",

        rating:
          doc.rating || 4.5,

        experience:
          doc.experience_years || doc.experienceYears || 0,

        phone:
          doc.contact_number || doc.contactNumber || "",

        education:
          doc.qualification || "",

        bio:
          doc.experience || "",

        availableSlots:
          doc.available_slots || doc.availableSlots || 0,

        facilityName:
          doc.facility_name || doc.facilityName || "",

        city:
          doc.city || ""
      }));

      console.log("FINAL:", formatted);

      setDoctors(formatted);
      setFilteredDoctors(formatted);
    })

    .catch(err => {
      console.error("Doctor fetch failed", err);
    });

}, []);

  // SEARCH
  useEffect(() => {
    const filtered = doctors.filter(d =>
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.specialty.toLowerCase().includes(search.toLowerCase())
    );

    setFilteredDoctors(filtered);

  }, [search, doctors]);

  // FETCH SLOTS
  const fetchSlots = async (doctorId, date) => {

    const res = await fetch(
      `http://localhost:8080/api/clinic/appointments/available-slots?doctorId=${doctorId}&date=${date}`
    );

    const data = await res.json();

    setSlots(data || []);
  };

  useEffect(() => {

    if (selectedDoctor && selectedDate) {
      fetchSlots(selectedDoctor.id, selectedDate);
    }

  }, [selectedDoctor, selectedDate]);

  const handleViewSlots = (doctor) => {

    if (!selectedDate) {
      alert("Please select date first 📅");
      return;
    }

    setSelectedDoctor(doctor);
  };

  const handleSlotClick = (doctor, slot) => {
    setSelectedDoctor(doctor);
    setSelectedSlot(slot);
    setShowModal(true);
  };

  const confirmBooking = async () => {

    await fetch("http://localhost:8080/api/clinic/appointments", {
      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        doctorId: selectedDoctor.id,
        patientId: localStorage.getItem("patientId"),
        appointmentDate: selectedDate,
        appointmentTime: selectedSlot,
        appointmentStatus: "CONFIRMED"
      })
    });

    alert("Appointment Booked ✅");

    fetchSlots(selectedDoctor.id, selectedDate);

    setShowModal(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 p-6">

      {/* HEADER */}
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        🩺 Find Available Doctors
      </h1>

      {/* FILTER BAR */}
      <div className="bg-white p-4 rounded-xl shadow mb-6 flex flex-col md:flex-row gap-4">

        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="border px-4 py-2 rounded-lg"
        />

        <input
          type="text"
          placeholder="Search doctor..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 border px-4 py-2 rounded-lg"
        />
      </div>

      <p className="text-sm text-gray-500 mb-4">
        {filteredDoctors.length} doctors found
      </p>

      {/* DOCTOR CARDS */}
      {filteredDoctors.map(doc => (

        <div
          key={doc.id}
          className="bg-white p-6 rounded-2xl shadow-md mb-6 hover:shadow-lg transition"
        >

          <div className="flex justify-between items-start">

            <div>

              <h2 className="text-xl font-semibold text-blue-600">
                {doc.name}
              </h2>

              <p className="text-gray-500">
                {doc.specialty}
              </p>

              {/* ✅ FACILITY */}
              <p className="text-sm text-green-700 mt-1">
                🏥 {doc.facilityName}
              </p>

              <p className="text-sm text-gray-500">
                📍 {doc.city}
              </p>

              <p className="text-sm mt-2 text-gray-700">
                {doc.education}
              </p>

              <p className="text-sm text-gray-500">
                {doc.bio}
              </p>

              <div className="flex gap-4 text-sm mt-3 text-gray-600">

                <span>
                  📞 {doc.phone}
                </span>

                <span>
                  ⏱ {doc.experience} yrs
                </span>

                <span>
                  🪑 {doc.availableSlots} slots
                </span>

              </div>

              <button
                onClick={() => handleViewSlots(doc)}
                className="mt-3 px-4 py-1 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700"
              >
                View Slots
              </button>

            </div>

            <div className="text-yellow-500 font-medium">
              ⭐ {doc.rating}
            </div>

          </div>

          {/* SLOT SECTION */}
          {selectedDoctor?.id === doc.id && (

            <div className="mt-5 border-t pt-4">

              <p className="font-semibold mb-2 text-gray-700">
                Available Slots
              </p>

              {slots.length === 0 ? (

                <span className="text-gray-400 text-sm">
                  No slots available
                </span>

              ) : (

                <div className="flex flex-wrap gap-3">

                  {slots.map((slot, i) => (

                    <button
                      key={i}
                      onClick={() => handleSlotClick(doc, slot)}
                      className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm hover:bg-green-200 transition"
                    >
                      {slot}
                    </button>

                  ))}

                </div>

              )}

            </div>

          )}

        </div>

      ))}

      {/* MODAL */}
      {showModal && (

        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">

          <div className="bg-white p-6 rounded-2xl w-96 shadow-xl">

            <h2 className="text-lg font-semibold mb-4">
              Confirm Appointment
            </h2>

            <p className="mb-1">
              Doctor: <b>{selectedDoctor.name}</b>
            </p>

            <p className="mb-1">
              Date: <b>{selectedDate}</b>
            </p>

            <p className="mb-4">
              Time: <b>{selectedSlot}</b>
            </p>

            <div className="flex justify-end gap-3">

              <button
                onClick={() => setShowModal(false)}
                className="px-3 py-1 border rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={confirmBooking}
                className="bg-blue-600 text-white px-4 py-1 rounded-lg"
              >
                Confirm
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
};

export default DoctorAvailability;