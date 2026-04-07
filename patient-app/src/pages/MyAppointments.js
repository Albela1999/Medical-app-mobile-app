// import React, { useState, useEffect } from 'react';
// import { 
//   Calendar, 
//   Clock, 
//   User, 
//   MapPin, 
//   Phone, 
//   CheckCircle, 
//   AlertCircle, 
//   XCircle,
//   Edit,
//   Trash2
// } from 'lucide-react';

// const MyAppointments = () => {
//   const [appointments, setAppointments] = useState([]);
//   const [filter, setFilter] = useState('all');

//   // Mock appointment data - in real app this would come from API
//   useEffect(() => {
//     import('../utils/api').then(({ getAppointments }) => {
//       getAppointments().then((data) => {
//         setAppointments(data);
//       });
//     });
//     import('../utils/socket').then(({ socket }) => {
//       socket.on('appointment_update', (updatedAppointment) => {
//         setAppointments((prev) => prev.map(a => a.id === updatedAppointment.id ? updatedAppointment : a));
//       });
//       return () => {
//         socket.off('appointment_update');
//       };
//     });
//   }, []);

//   const getStatusColor = (status) => {
//     switch (status) {
//       case 'confirmed':
//         return 'text-green-600 bg-green-100';
//       case 'pending':
//         return 'text-yellow-600 bg-yellow-100';
//       case 'completed':
//         return 'text-blue-600 bg-blue-100';
//       case 'cancelled':
//         return 'text-red-600 bg-red-100';
//       default:
//         return 'text-gray-600 bg-gray-100';
//     }
//   };

//   const getStatusIcon = (status) => {
//     switch (status) {
//       case 'confirmed':
//         return <CheckCircle className="h-5 w-5" />;
//       case 'pending':
//         return <AlertCircle className="h-5 w-5" />;
//       case 'completed':
//         return <CheckCircle className="h-5 w-5" />;
//       case 'cancelled':
//         return <XCircle className="h-5 w-5" />;
//       default:
//         return <AlertCircle className="h-5 w-5" />;
//     }
//   };

//   const filteredAppointments = appointments.filter(appointment => {
//     if (filter === 'all') return true;
//     return appointment.status === filter;
//   });

//   const upcomingAppointments = appointments.filter(appointment => 
//     appointment.status === 'confirmed' || appointment.status === 'pending'
//   );

//   const handleCancelAppointment = (id) => {
//     setAppointments(prev => 
//       prev.map(appointment => 
//         appointment.id === id 
//           ? { ...appointment, status: 'cancelled' }
//           : appointment
//       )
//     );
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 py-12">
//       <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header */}
//         <div className="mb-8">
//           <h1 className="text-3xl font-bold text-gray-900 mb-4">
//             My Appointments
//           </h1>
//           <p className="text-lg text-gray-600">
//             View and manage your healthcare appointments
//           </p>
//         </div>

//         {/* Live Queue Status */}
//         {upcomingAppointments.some(apt => apt.queuePosition) && (
//           <div className="bg-medical-50 border border-medical-200 rounded-xl p-6 mb-8">
//             <h2 className="text-xl font-semibold text-medical-800 mb-4 flex items-center">
//               <Clock className="h-5 w-5 mr-2" />
//               Live Queue Status
//             </h2>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               {upcomingAppointments
//                 .filter(apt => apt.queuePosition)
//                 .map(appointment => (
//                   <div key={appointment.id} className="bg-white rounded-lg p-4 border border-medical-200">
//                     <div className="flex items-center justify-between">
//                       <div>
//                         <p className="font-medium text-gray-900">{appointment.doctorName}</p>
//                         <p className="text-sm text-gray-600">{appointment.date} at {appointment.time}</p>
//                       </div>
//                       <div className="text-center">
//                         <div className="bg-medical-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm mb-1">
//                           {appointment.queuePosition}
//                         </div>
//                         <p className="text-xs text-gray-600">in queue</p>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//             </div>
//           </div>
//         )}

//         {/* Filter Tabs */}
//         <div className="mb-6">
//           <div className="border-b border-gray-200">
//             <nav className="-mb-px flex space-x-8">
//               {[
//                 { id: 'all', label: 'All Appointments' },
//                 { id: 'confirmed', label: 'Confirmed' },
//                 { id: 'pending', label: 'Pending' },
//                 { id: 'completed', label: 'Completed' },
//                 { id: 'cancelled', label: 'Cancelled' }
//               ].map((tab) => (
//                 <button
//                   key={tab.id}
//                   onClick={() => setFilter(tab.id)}
//                   className={`py-2 px-1 border-b-2 font-medium text-sm ${
//                     filter === tab.id
//                       ? 'border-medical-500 text-medical-600'
//                       : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
//                   }`}
//                 >
//                   {tab.label}
//                 </button>
//               ))}
//             </nav>
//           </div>
//         </div>

//         {/* Appointments List */}
//         <div className="space-y-6">
//           {filteredAppointments.length === 0 ? (
//             <div className="text-center py-12">
//               <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
//               <h3 className="text-lg font-medium text-gray-900 mb-2">
//                 No appointments found
//               </h3>
//               <p className="text-gray-600">
//                 {filter === 'all' 
//                   ? "You don't have any appointments yet."
//                   : `No ${filter} appointments found.`}
//               </p>
//             </div>
//           ) : (
//             filteredAppointments.map((appointment) => (
//               <div key={appointment.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
//                 <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
//                   <div className="flex-1">
//                     <div className="flex items-start justify-between mb-4">
//                       <div>
//                         <h3 className="text-xl font-semibold text-gray-900 mb-1">
//                           {appointment.doctorName}
//                         </h3>
//                         <p className="text-medical-600 font-medium">
//                           {appointment.specialty}
//                         </p>
//                       </div>
//                       <div className={`flex items-center space-x-1 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(appointment.status)}`}>
//                         {getStatusIcon(appointment.status)}
//                         <span className="capitalize">{appointment.status}</span>
//                       </div>
//                     </div>

//                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
//                       <div className="flex items-center space-x-2 text-gray-600">
//                         <Calendar className="h-4 w-4" />
//                         <span className="text-sm">{appointment.date}</span>
//                       </div>
//                       <div className="flex items-center space-x-2 text-gray-600">
//                         <Clock className="h-4 w-4" />
//                         <span className="text-sm">{appointment.time}</span>
//                       </div>
//                       <div className="flex items-center space-x-2 text-gray-600">
//                         <MapPin className="h-4 w-4" />
//                         <span className="text-sm">{appointment.location}</span>
//                       </div>
//                       <div className="flex items-center space-x-2 text-gray-600">
//                         <Phone className="h-4 w-4" />
//                         <span className="text-sm">{appointment.phone}</span>
//                       </div>
//                     </div>

//                     {appointment.reason && (
//                       <div className="bg-gray-50 rounded-lg p-3 mb-4">
//                         <p className="text-sm text-gray-600 mb-1">Reason for visit:</p>
//                         <p className="text-sm font-medium text-gray-900">{appointment.reason}</p>
//                       </div>
//                     )}

//                     {appointment.queuePosition && (
//                       <div className="bg-medical-50 rounded-lg p-3 mb-4">
//                         <p className="text-sm text-medical-600">
//                           You are currently #{appointment.queuePosition} in the queue
//                         </p>
//                       </div>
//                     )}
//                   </div>

//                   {/* Action Buttons */}
//                   <div className="flex flex-col sm:flex-row lg:flex-col space-y-2 sm:space-y-0 sm:space-x-2 lg:space-x-0 lg:space-y-2 lg:ml-6">
//                     {appointment.status === 'confirmed' || appointment.status === 'pending' ? (
//                       <>
//                         <button className="bg-medical-500 hover:bg-medical-600 text-white font-medium px-4 py-2 rounded-lg transition-colors flex items-center justify-center space-x-2">
//                           <Edit className="h-4 w-4" />
//                           <span>Reschedule</span>
//                         </button>
//                         <button
//                           onClick={() => handleCancelAppointment(appointment.id)}
//                           className="bg-red-50 hover:bg-red-100 text-red-600 font-medium px-4 py-2 rounded-lg transition-colors flex items-center justify-center space-x-2"
//                         >
//                           <XCircle className="h-4 w-4" />
//                           <span>Cancel</span>
//                         </button>
//                       </>
//                     ) : appointment.status === 'completed' ? (
//                       <button className="bg-blue-50 hover:bg-blue-100 text-blue-600 font-medium px-4 py-2 rounded-lg transition-colors">
//                         View Details
//                       </button>
//                     ) : appointment.status === 'cancelled' ? (
//                       <button className="bg-medical-500 hover:bg-medical-600 text-white font-medium px-4 py-2 rounded-lg transition-colors">
//                         Book Again
//                       </button>
//                     ) : null}
//                   </div>
//                 </div>
//               </div>
//             ))
//           )}
//         </div>

//         {/* Quick Actions */}
//         <div className="mt-12 text-center">
//           <h3 className="text-lg font-semibold text-gray-900 mb-4">
//             Need to schedule a new appointment?
//           </h3>
//           <button className="bg-medical-500 hover:bg-medical-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
//             Book New Appointment
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default MyAppointments;