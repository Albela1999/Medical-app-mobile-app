// /doctors/components/EditDoctorModal.jsx
import React, { useState } from "react";

export default function EditDoctorModal({ doctor, onClose, onSave }) {

  // Normalize weekly schedule (convert keys to lowercase)
  const normalizeSchedule = (sch) => {
    if (!sch) return {};
    const out = {};
    Object.keys(sch).forEach((k) => {
      const lower = k.toLowerCase();
      out[lower] = Array.isArray(sch[k]) ? sch[k] : [sch[k]];
    });
    return out;
  };

  // FULL FORM → includes ALL DTO FIELDS
  const [form, setForm] = useState({
    first_name: doctor.first_name ?? doctor.firstName ?? "",
    last_name: doctor.last_name ?? doctor.lastName ?? "",
    department: doctor.department ?? "",
    title: doctor.title ?? "",
    specialty: doctor.specialty ?? "",
    qualification: doctor.qualification ?? "",
    experience_years: doctor.experienceYears ?? doctor.experience_years ?? "",
    consultation_fee: doctor.consultationFee ?? doctor.consultation_fee ?? "",
    contact_number: doctor.contact_number ?? doctor.contactNumber ?? "",
    email: doctor.email ?? "",
    rating: doctor.rating ?? "",
    experience: doctor.experience ?? "",
    weekly_schedule: normalizeSchedule(
      doctor.weekly_schedule ?? doctor.weeklySchedule ?? {}
    ),
  });

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleScheduleUpdate = (day, text) => {
    const slots = text
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    setForm((prev) => ({
      ...prev,
      weekly_schedule: { ...prev.weekly_schedule, [day]: slots },
    }));
  };

  const handleSubmit = () => {
    // Ensure lowercase keys for schedule
    const schedule = {};
    Object.keys(form.weekly_schedule).forEach((k) => {
      schedule[k.toLowerCase()] = form.weekly_schedule[k];
    });

    const finalPayload = {
      ...form,
      weekly_schedule: schedule,
    };

    console.log("FINAL PAYLOAD:", finalPayload);  // debug

    onSave(finalPayload);
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg w-[600px] max-h-[90vh] overflow-auto">
        <h2 className="text-xl font-semibold mb-4">Edit Doctor</h2>

        {/* NAME */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <input value={form.first_name} onChange={(e)=>updateField("first_name",e.target.value)} className="border p-2 rounded"/>
          <input value={form.last_name} onChange={(e)=>updateField("last_name",e.target.value)} className="border p-2 rounded"/>
        </div>

        {/* TITLE / DEPARTMENT */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <input value={form.title} onChange={(e)=>updateField("title",e.target.value)} className="border p-2 rounded"/>
          <input value={form.department} onChange={(e)=>updateField("department",e.target.value)} className="border p-2 rounded"/>
        </div>

        {/* SPECIALTY / QUALIFICATION */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <input value={form.specialty} onChange={(e)=>updateField("specialty",e.target.value)} className="border p-2 rounded"/>
          <input value={form.qualification} onChange={(e)=>updateField("qualification",e.target.value)} className="border p-2 rounded"/>
        </div>

        {/* EXPERIENCE YEARS / CONSULTATION FEE */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <input type="number" value={form.experience_years} onChange={(e)=>updateField("experience_years",Number(e.target.value))} className="border p-2 rounded"/>
          <input type="number" value={form.consultation_fee} onChange={(e)=>updateField("consultation_fee",Number(e.target.value))} className="border p-2 rounded"/>
        </div>

        {/* PHONE / EMAIL */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <input value={form.contact_number} onChange={(e)=>updateField("contact_number",e.target.value)} className="border p-2 rounded"/>
          <input value={form.email} onChange={(e)=>updateField("email",e.target.value)} className="border p-2 rounded"/>
        </div>

        {/* RATING */}
        <input type="number" step="0.1" value={form.rating} onChange={(e)=>updateField("rating",Number(e.target.value))} className="border p-2 rounded w-full mb-4"/>

        {/* EXPERIENCE DESCRIPTION */}
        <textarea value={form.experience} onChange={(e)=>updateField("experience",e.target.value)} className="w-full border p-2 rounded mb-4"/>

        {/* WEEKLY SCHEDULE */}
        <div className="mb-4">
          <h3 className="font-semibold mb-2">Weekly Schedule</h3>
          {["monday","tuesday","wednesday","thursday","friday","saturday","sunday"].map((day)=>(
            <div key={day} className="mb-2">
              <label className="capitalize text-sm font-medium">{day}</label>
              <input
                value={(form.weekly_schedule[day] || []).join(", ")}
                onChange={(e)=>handleScheduleUpdate(day, e.target.value)}
                className="border p-2 rounded w-full mt-1"
              />
            </div>
          ))}
        </div>

        {/* BUTTONS */}
        <div className="flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 bg-gray-300 rounded">Cancel</button>
          <button onClick={handleSubmit} className="px-4 py-2 bg-blue-600 text-white rounded">Update</button>
        </div>

      </div>
    </div>
  );
}
