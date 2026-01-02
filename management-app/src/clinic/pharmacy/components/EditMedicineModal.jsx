import React, { useState, useEffect } from "react";
import { FiX } from "react-icons/fi";

export default function EditMedicineModal({ open, onClose, medicine, onSave }) {
  const [form, setForm] = useState({
    medicineName: "",
    category: "",
    stock: "",
    expiryDate: "",
    manufacturer: "",
    price: "",
    description: "",
  });

  useEffect(() => {
    if (medicine) {
      setForm({ ...medicine });
    }
  }, [medicine]);

  if (!open || !medicine) return null;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    onSave(form);
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
      <div
        className="
          w-[600px]
          max-h-[90vh]
          overflow-y-auto
          bg-gradient-to-br from-sky-50 via-blue-100 to-violet-50
          rounded-2xl
          shadow-2xl
          p-8
          relative
        "
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-gray-600 hover:text-gray-800 transition"
        >
          <FiX size={24} />
        </button>

        {/* Header */}
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          ✏️ Edit Medicine
        </h2>

        {/* Form */}
        <div className="grid grid-cols-2 gap-5">

          <input
            type="text"
            name="medicineName"
            value={form.medicineName}
            onChange={handleChange}
            placeholder="Medicine Name"
            className="col-span-2 input-style"
          />

          <input
            type="text"
            name="category"
            value={form.category}
            onChange={handleChange}
            placeholder="Category"
            className="input-style"
          />

          <input
            type="number"
            name="stock"
            value={form.stock}
            onChange={handleChange}
            placeholder="Stock"
            className="input-style"
          />

          <input
            type="date"
            name="expiryDate"
            value={form.expiryDate}
            onChange={handleChange}
            className="input-style"
          />

          <input
            type="text"
            name="manufacturer"
            value={form.manufacturer}
            onChange={handleChange}
            placeholder="Manufacturer"
            className="input-style"
          />

          <input
            type="number"
            name="price"
            value={form.price}
            onChange={handleChange}
            placeholder="Unit Price (₹)"
            className="input-style"
          />

          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Description"
            className="col-span-2 input-style h-28 resize-none"
          />
        </div>

        {/* Save Button */}
        <button
          onClick={handleSubmit}
          className="
            w-full mt-8 py-3
            bg-gradient-to-r from-sky-500 to-blue-600
            hover:from-sky-600 hover:to-blue-700
            text-white font-semibold rounded-xl
            shadow-md transition
          "
        >
          Save Changes
        </button>
      </div>

      {/* Input Style */}
      <style>
        {`
          .input-style {
            width: 100%;
            padding: 12px;
            border-radius: 12px;
            background: rgba(255,255,255,0.8);
            outline: none;
            border: 1px solid rgba(0,0,0,0.08);
            font-size: 14px;
          }

          .input-style:focus {
            border-color: #60a5fa;
            box-shadow: 0 0 0 2px rgba(96,165,250,0.2);
          }
        `}
      </style>
    </div>
  );
}
