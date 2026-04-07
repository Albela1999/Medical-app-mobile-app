import React from "react";
import { motion } from "framer-motion";

export default function FacilityViewModal({ facility, onClose }) {
  if (!facility) return null;

  // string / number safe getter
  const get = (key) =>
    facility[key] !== undefined &&
    facility[key] !== null &&
    facility[key] !== ""
      ? facility[key]
      : "—";

  // boolean safe renderer
  const yesNo = (val) =>
    val === true ? "Yes" : val === false ? "No" : "—";

  const Item = ({ label, value }) => (
    <div className="flex justify-between py-1 text-sm">
      <span className="font-medium text-gray-600">{label}</span>
      <span className="text-gray-800 max-w-[55%] text-right break-words">
        {value}
      </span>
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
          <Item label="Name" value={get("facilityName")} />
          <Item label="Type" value={get("facilityType")} />
          <Item label="Facility UUID" value={get("facilityId")} />
          <Item label="Phone" value={get("phone")} />
          <Item label="Email" value={get("email")} />
        </Section>

        {/* ADDRESS */}
        <Section title="Address">
          <Item label="Address Line 1" value={get("addressLine1")} />
          <Item label="Address Line 2" value={get("addressLine2")} />
          <Item label="City" value={get("city")} />
          <Item label="State" value={get("state")} />
          <Item label="Pincode" value={get("pincode")} />
        </Section>

        {/* LOCATION */}
        <Section title="Location">
          <Item label="Latitude" value={get("latitude")} />
          <Item label="Longitude" value={get("longitude")} />
          <Item label="Geocode" value={get("geocode")} />
        </Section>

        {/* OPERATIONAL */}
        <Section title="Operational Details">
          <Item label="Operating Hours Start" value={get("operatingHoursStart")} />
          <Item label="Operating Hours End" value={get("operatingHoursEnd")} />
          <Item
            label="Emergency Services"
            value={yesNo(facility.emergencyServices)}
          />
        </Section>

        {/* COMPLIANCE */}
        <Section title="Compliance">
          <Item label="HFR ID" value={get("hfrId")} />
          <Item label="ROHINI ID" value={get("rohiniId")} />
          <Item label="NHCX Provider Code" value={get("nhcxProviderCode")} />
          <Item label="NABH Accredited" value={yesNo(facility.nabhAccredited)} />
          <Item label="NABL Accredited" value={yesNo(facility.nablAccredited)} />
        </Section>

        {/* CONTACT PERSON */}
        <Section title="Contact Person">
          <Item label="Name" value={get("contactPersonName")} />
          <Item label="Designation" value={get("contactPersonDesignation")} />
          <Item label="Phone" value={get("contactPersonPhone")} />
          <Item label="Email" value={get("contactPersonEmail")} />
        </Section>

        {/* STATUS */}
        <Section title="Status">
          <Item label="Active" value={yesNo(facility.isActive)} />
          <Item label="Verified" value={yesNo(facility.isVerified)} />
          <Item label="Rejection Reason" value={get("rejectionReason")} />
        </Section>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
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
