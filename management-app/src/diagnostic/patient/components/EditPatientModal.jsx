// import { useState } from "react";

// export default function EditPatientModal({ patient, onSave, onClose }) {
//   const [form, setForm] = useState(patient);

//   const submit = () => onSave(form);

//   return (
//     <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
//       <div className="bg-white p-6 rounded-xl w-[400px]">
//         <h3 className="text-lg font-semibold mb-4">Edit Patient</h3>

//         <input
//           className="w-full border p-2 mb-3"
//           value={form.first_name}
//           onChange={(e) =>
//             setForm({ ...form, first_name: e.target.value })
//           }
//         />

//         <input
//           className="w-full border p-2 mb-3"
//           value={form.last_name}
//           onChange={(e) =>
//             setForm({ ...form, last_name: e.target.value })
//           }
//         />

//         <input
//           type="number"
//           className="w-full border p-2 mb-3"
//           value={form.age}
//           onChange={(e) =>
//             setForm({ ...form, age: e.target.value })
//           }
//         />

//         <input
//           className="w-full border p-2 mb-4"
//           value={form.contact_phone}
//           onChange={(e) =>
//             setForm({ ...form, contact_phone: e.target.value })
//           }
//         />

//         <div className="flex justify-end gap-3">
//           <button onClick={onClose}>Cancel</button>
//           <button
//             className="bg-teal-600 text-white px-4 py-2 rounded"
//             onClick={submit}
//           >
//             Save
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }
