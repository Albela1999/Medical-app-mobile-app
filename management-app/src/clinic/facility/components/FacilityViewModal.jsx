import React from "react";
import { motion } from "framer-motion";

export default function FacilityViewModal({ facility, onClose }) {
  if (!facility) return null;

  const Item = ({ label, value }) => (
    <div className="flex justify-between py-1">
      <span className="font-medium text-gray-600">{label}</span>
      <span className="text-gray-800">{value ?? "—"}</span>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white w-[650px] max-h-[85vh] overflow-y-auto rounded-xl shadow-2xl p-6"
      >
        <h2 className="text-2xl font-bold text-gray-700 border-b pb-3">
          Facility Details
        </h2>

        {/* BASIC DETAILS */}
        <Section title="Basic Details">
          <Item label="Name" value={facility.facilityName} />
          <Item label="Type" value={facility.facilityType} />
          <Item label="Registration Number" value={facility.registrationNumber} />
          <Item label="Facility UUID" value={facility.facilityId} />
          <Item label="Phone" value={facility.phone} />
          <Item label="Email" value={facility.email} />
        </Section>

        {/* ADDRESS */}
        <Section title="Address">
          <Item label="Address Line 1" value={facility.addressLine1} />
          <Item label="Address Line 2" value={facility.addressLine2} />
          <Item label="City" value={facility.city} />
          <Item label="State" value={facility.state} />
          <Item label="Pincode" value={facility.postalCode} />
          <Item label="Country" value={facility.country} />
          <Item label="Landmark" value={facility.landmark} />
        </Section>

        {/* LOCATION */}
        <Section title="Location">
          <Item label="Latitude" value={facility.latitude} />
          <Item label="Longitude" value={facility.longitude} />
          <Item label="Geocode" value={facility.geocode} />
        </Section>

        {/* OPERATIONAL */}
        <Section title="Operational Details">
          <Item label="Operating Hours Start" value={facility.operatingHoursStart} />
          <Item label="Operating Hours End" value={facility.operatingHoursEnd} />
          <Item label="Emergency Services" value={facility.emergencyServices ? "Yes" : "No"} />
        </Section>

        {/* CAPACITY */}
        <Section title="Beds & Capacity">
          <Item label="Total Beds" value={facility.totalBeds} />
          <Item label="Available Beds" value={facility.availableBeds} />
          <Item label="Total ICU Beds" value={facility.totalIcuBeds} />
          <Item label="Available ICU Beds" value={facility.availableIcuBeds} />
        </Section>

        {/* STATUS */}
        <Section title="Status">
          <Item label="Active" value={facility.isActive ? "Yes" : "No"} />
          <Item label="Verified" value={facility.isVerified ? "Yes" : "No"} />
          <Item label="HIP ID" value={facility.hipId} />
        </Section>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onClose}
          className="mt-6 w-full py-3 bg-gray-800 text-white rounded-lg"
        >
          Close
        </motion.button>
      </motion.div>
    </div>
  );
}

const Section = ({ title, children }) => (
  <div className="mt-6 border rounded-lg p-4 bg-gray-50">
    <h3 className="font-semibold text-gray-700 mb-2">{title}</h3>
    <div className="space-y-1">{children}</div>
  </div>
);
