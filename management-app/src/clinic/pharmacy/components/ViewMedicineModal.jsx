import React from "react";
import { FiX } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

export default function ViewMedicineModal({ open, onClose, medicine }) {

  return (
    <AnimatePresence>
      {open && medicine && (
        <motion.div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Modal Card */}
          <motion.div
            initial={{ scale: 0.9, y: 40, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 40, opacity: 0 }}
            transition={{
              duration: 0.35,
              ease: "easeOut",
            }}
            className="
              w-[520px]
              bg-gradient-to-br from-yellow-50 via-yellow-100 to-blue-50
              rounded-2xl
              shadow-2xl
              p-8
              relative
            "
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 text-gray-600 hover:text-gray-800 transition"
            >
              <FiX size={24} />
            </button>

            {/* Header */}
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              💊 Medicine Details
            </h2>

            {/* Info Grid */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-4 text-sm text-gray-800">

              <div>
                <p className="text-xs text-gray-500">Name</p>
                <p className="font-semibold">{medicine.medicineName}</p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Category</p>
                <p className="font-semibold">{medicine.category || "—"}</p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Stock</p>
                <p className="font-semibold">{medicine.stock}</p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Expiry Date</p>
                <p className="font-semibold">{medicine.expiryDate}</p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Manufacturer</p>
                <p className="font-semibold">{medicine.manufacturer || "—"}</p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Unit Price</p>
                <p className="font-semibold">₹ {medicine.price}</p>
              </div>
            </div>

            {/* Description */}
            <div className="mt-6">
              <p className="text-xs text-gray-500 mb-1">Description</p>
              <p className="text-gray-700 bg-white/70 rounded-lg p-4 text-sm leading-relaxed">
                {medicine.description || "No description available"}
              </p>
            </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
