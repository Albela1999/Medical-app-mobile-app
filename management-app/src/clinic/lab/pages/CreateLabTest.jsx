import React, { useEffect, useState } from "react";
import { getTestTypes, createLabTest } from "../api/labApi";
import { getPatients } from "../../patients/api/patientApi";
import { useNavigate } from "react-router-dom";

export default function CreateLabTest() {
  const navigate = useNavigate();

  const [patients, setPatients] = useState([]);
  const [testTypes, setTestTypes] = useState([]);

  const [form, setForm] = useState({
    patientId: "",
    testTypeId: "",
    chargedCost: "",
  });

  // ------------------ LOAD DATA ------------------
  useEffect(() => {
    loadPatients();
    loadTypes();
  }, []);

  const loadPatients = async () => {
    try {
      const res = await getPatients();

      // Some APIs return {data: [...]} others return [...]
      const data = res?.data || res;

      setPatients(data);
    } catch (err) {
      console.error("Failed to load patients", err);
    }
  };

  const loadTypes = async () => {
    try {
      const res = await getTestTypes();

      const data = res?.data || res;

      setTestTypes(data);
    } catch (err) {
      console.error("Failed to load lab test types", err);
    }
  };

  // ------------------ FORM HANDLER ------------------
  const handleChange = (e) => {
    const { name, value } = e.target;

    // When selecting test type → auto-fill cost
    if (name === "testTypeId") {
      const selectedType = testTypes.find((t) => t.testTypeId == value);

      setForm({
        ...form,
        testTypeId: value,
        chargedCost: selectedType?.baseCost || "",
      });

      return;
    }

    setForm({ ...form, [name]: value });
  };

  // ------------------ SUBMIT ------------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createLabTest({
        patientId: form.patientId,
        testTypeId: form.testTypeId,
        chargedCost: form.chargedCost,
      });

      navigate("/clinic/lab");
    } catch (err) {
      console.error("Create lab test failed", err);
    }
  };

  // ------------------ UI ------------------
  return (
    <div className="p-6 max-w-xl mx-auto">

      <h2 className="text-2xl font-semibold mb-6">Order Laboratory Test</h2>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 border rounded-xl shadow-sm space-y-5"
      >

        {/* PATIENT */}
        <div>
          <label className="block text-gray-600 mb-1">Select Patient</label>
          <select
            name="patientId"
            className="w-full p-3 border rounded-lg"
            value={form.patientId}
            onChange={handleChange}
            required
          >
            <option value="">-- Select Patient --</option>
            {patients.map((p) => (
              <option key={p.patientId || p.patient_uuid} value={p.patientId || p.patient_uuid}>
                {p.firstName || p.first_name} {p.lastName || p.last_name}
              </option>
            ))}
          </select>
        </div>

        {/* TEST TYPE */}
        <div>
          <label className="block text-gray-600 mb-1">Select Test Type</label>
          <select
            name="testTypeId"
            className="w-full p-3 border rounded-lg"
            value={form.testTypeId}
            onChange={handleChange}
            required
          >
            <option value="">-- Select Test Type --</option>

            {testTypes.map((t) => (
              <option key={t.testTypeId} value={t.testTypeId}>
                {t.testName} (₹{t.baseCost})
              </option>
            ))}

          </select>
        </div>

        {/* COST */}
        <div>
          <label className="block text-gray-600 mb-1">Charged Cost</label>
          <input
            type="number"
            name="chargedCost"
            className="w-full p-3 border rounded-lg"
            value={form.chargedCost}
            onChange={handleChange}
            required
          />
        </div>

        {/* SUBMIT */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg mt-4 hover:bg-blue-700"
        >
          Submit
        </button>

      </form>
    </div>
  );
}
