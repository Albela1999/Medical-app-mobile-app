import React, { useState } from "react";

export default function AddMedicineModal({ isOpen, onClose, onSubmit }) {
  const [form, setForm] = useState({
    medicineName: "",
    manufacturer: "",
    strength: "",
    stock: "",
    minStock: "",
    unitPrice: "",
    expiryDate: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => onSubmit(form);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg w-[450px] shadow-xl">
        <h2 className="text-xl font-semibold mb-4">Add Medicine</h2>

        <div className="grid grid-cols-2 gap-4">
          <input name="medicineName" placeholder="Medicine Name" className="input" onChange={handleChange} />
          <input name="manufacturer" placeholder="Manufacturer" className="input" onChange={handleChange} />
          <input name="strength" placeholder="Strength" className="input" onChange={handleChange} />
          <input name="stock" placeholder="Stock" type="number" className="input" onChange={handleChange} />
          <input name="minStock" placeholder="Min Stock" type="number" className="input" onChange={handleChange} />
          <input name="unitPrice" placeholder="Unit Price" type="number" className="input" onChange={handleChange} />
          <input name="expiryDate" type="date" className="input col-span-2" onChange={handleChange} />
        </div>

        <div className="flex justify-end gap-3 mt-5">
          <button className="px-4 py-2 bg-gray-200 rounded" onClick={onClose}>Cancel</button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded" onClick={handleSubmit}>
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
