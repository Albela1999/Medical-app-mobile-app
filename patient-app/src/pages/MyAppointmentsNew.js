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
//   Trash2,
//   RefreshCw
// } from 'lucide-react';
// import { appointmentAPI, patientAPI } from '../utils/api';
// import LoadingSpinner from '../components/LoadingSpinner';
// import ErrorMessage from '../components/ErrorMessage';
// import SuccessMessage from '../components/SuccessMessage';

// const MyAppointmentsNew = () => {
//   const [appointments, setAppointments] = useState([]);
//   const [filter, setFilter] = useState('all');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [success, setSuccess] = useState('');
//   const [patientId, setPatientId] = useState('');

//   // Load appointments on mount
//   useEffect(() => {
//     loadPatientAppointments();
//   }, []);

//   const loadPatientAppointments = async () => {
//     try {
//       setLoading(true);
//       setError('');

//       // Get patient ID from localStorage or prompt user
//       let storedPatientId = localStorage.getItem('patientId');
      
//       if (!storedPatientId) {
//         // Try to get from email
//         const storedEmail = localStorage.getItem('userEmail');
//         if (storedEmail) {
//           try {
//             const patient = await patientAPI.getByEmail(storedEmail);
//             storedPatientId = patient.patientId;
//             localStorage.setItem('patientId', storedPatientId);
//           } catch (err) {
//             setError('Please login to view your appointments');
//             setLoading(false);
//             return;
//           }
//         } else {
//           setError('Please login to view your appointments');
//           setLoading(false);
//           return;
//         }
//       }

//       setPatientId(storedPatientId);

//       // Fetch all appointments for this patient
//       const response = await appointmentAPI.getPatientAppointments(storedPatientId, 0, 100);
//       setAppointments(response);
      
//     } catch (err) {
//       setError(err.message || 'Failed to load appointments. Please try again.');
//       console.error('Error loading appointments:', err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCancelAppointment = async (appointmentId) => {
//     if (!window.confirm('Are you sure you want to cancel this appointment?')) {
//       return;
//     }

//     try {
//       setLoading(true);
//       setError('');
//       setSuccess('');

//       await appointmentAPI.cancel(appointmentId);
      
//       // Update local state
//       setAppointments(prev => 
//         prev.map(apt => 
//           apt.appointmentId === appointmentId 
//             ? { ...apt, status: 'CANCELLED' }
//             : apt
//         )
//       );
      
//       setSuccess('Appointment cancelled successfully');
      
//     } catch (err) {
//       setError(err.message || 'Failed to cancel appointment. Please try again.');
//       console.error('Error cancelling appointment:', err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleRefresh = () => {
//     loadPatientAppointments();
//   };

//   const getStatusColor = (status) => {
//     switch (status?.toUpperCase()) {
//       case 'CONFIRMED':
//         return 'text-green-600 bg-green-100';
//       case 'PENDING':
//         return 'text-yellow-600 bg-yellow-100';
//       case 'COMPLETED':
//         return 'text-blue-600 bg-blue-100';
//       case 'CANCELLED':
//         return 'text-red-600 bg-red-100';
//       case 'RESCHEDULED':
//         return 'text-purple-600 bg-purple-100';
//       default:
//         return 'text-gray-600 bg-gray-100';
//     }
//   };

//   const getStatusIcon = (status) => {
//     switch (status?.toUpperCase()) {
//       case 'CONFIRMED':
//         return <CheckCircle className="h-5 w-5" />;
//       case 'PENDING':
//         return <AlertCircle className="h-5 w-5" />;
//       case 'COMPLETED':
//         return <CheckCircle className="h-5 w-5" />;
//       case 'CANCELLED':
//         return <XCircle className="h-5 w-5" />;
//       case 'RESCHEDULED':
//         return <RefreshCw className="h-5 w-5" />;
//       default:
//         return <AlertCircle className="h-5 w-5" />;
//     }
//   };

//   const formatDateTime = (dateTimeString) => {
//     if (!dateTimeString) return { date: 'N/A', time: 'N/A' };
    
//     try {
//       const dt = new Date(dateTimeString);
//       const date = dt.toLocaleDateString('en-US', { 
//         year: 'numeric', 
//         month: 'long', 
//         day: 'numeric' 
//       });
//       const time = dt.toLocaleTimeString('en-US', { 
//         hour: '2-digit', 
//         minute: '2-digit' 
//       });
//       return { date, time };
//     } catch (err) {
//       return { date: 'N/A', time: 'N/A' };
//     }
//   };

//   const filteredAppointments = appointments.filter(appointment => {
//     if (filter === 'all') return true;
//     return appointment.appointmentStatus?.toUpperCase() === filter.toUpperCase();
//   });

//   const upcomingAppointments = appointments.filter(appointment => 
//     appointment.appointmentStatus === 'CONFIRMED' || appointment.appointmentStatus === 'PENDING'
//   );

//   // Count by status
//   const statusCounts = {
//     all: appointments.length,
//     confirmed: appointments.filter(a => a.status === 'CONFIRMED').length,
//     pending: appointments.filter(a => a.status === 'PENDING').length,
//     completed: appointments.filter(a => a.status === 'COMPLETED').length,
//     cancelled: appointments.filter(a => a.status === 'CANCELLED').length
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 py-12">
//       <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header */}
//         <div className="mb-8 flex items-center justify-between">
//           <div>
//             <h1 className="text-3xl font-bold text-gray-900 mb-4">
//               My Appointments
//             </h1>
//             <p className="text-lg text-gray-600">
//               View and manage your healthcare appointments
//             </p>
//           </div>
//           <button
//             onClick={handleRefresh}
//             disabled={loading}
//             className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg transition-colors disabled:bg-gray-400"
//           >
//             <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
//             <span>Refresh</span>
//           </button>
//         </div>

//         {/* Error and Success Messages */}
//         <ErrorMessage message={error} onClose={() => setError('')} />
//         <SuccessMessage message={success} onClose={() => setSuccess('')} />

//         {/* Loading State */}
//         {loading && <LoadingSpinner size="lg" message="Loading appointments..." />}

//         {!loading && (
//           <>
//             {/* Filter Tabs */}
//             <div className="mb-6">
//               <div className="border-b border-gray-200">
//                 <nav className="-mb-px flex space-x-8 overflow-x-auto">
//                   {[
//                     { id: 'all', label: 'All Appointments' },
//                     { id: 'confirmed', label: 'Confirmed' },
//                     { id: 'pending', label: 'Pending' },
//                     { id: 'completed', label: 'Completed' },
//                     { id: 'cancelled', label: 'Cancelled' }
//                   ].map((tab) => (
//                     <button
//                       key={tab.id}
//                       onClick={() => setFilter(tab.id)}
//                       className={`py-2 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
//                         filter === tab.id
//                           ? 'border-blue-600 text-blue-600'
//                           : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
//                       }`}
//                     >
//                       {tab.label} ({statusCounts[tab.id] || 0})
//                     </button>
//                   ))}
//                 </nav>
//               </div>
//             </div>

//             {/* Appointments List */}
//             <div className="space-y-6">
//               {filteredAppointments.length === 0 ? (
//                 <div className="text-center py-12 bg-white rounded-xl shadow-sm">
//                   <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
//                   <h3 className="text-lg font-medium text-gray-900 mb-2">
//                     No appointments found
//                   </h3>
//                   <p className="text-gray-600 mb-6">
//                     {filter === 'all' 
//                       ? "You don't have any appointments yet."
//                       : `No ${filter} appointments found.`}
//                   </p>
//                   <button
//                     onClick={() => window.location.href = '/book-appointment'}
//                     className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
//                   >
//                     Book New Appointment
//                   </button>
//                 </div>
//               ) : (
//                 filteredAppointments.map((appointment) => {
//                   const { date, time } = formatDateTime(appointment.appointmentDateTime);
                  
//                   return (
//                     <div key={appointment.appointmentId} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
//                       <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
//                         <div className="flex-1">
//                           <div className="flex items-start justify-between mb-4">
//                             <div>
//                               <div className="flex items-center space-x-2 mb-2">
//                                 <h3 className="text-xl font-semibold text-gray-900">
//                                   Appointment #{appointment.appointmentId}
//                                 </h3>
//                                 <div className={`flex items-center space-x-1 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(appointment.appointmentStatus)}`}>
//                                   {getStatusIcon(appointment.appointmentStatus)}
//                                   <span className="capitalize">{appointment.appointmentStatus?.toLowerCase()}</span>
//                                 </div>
//                               </div>
//                               <p className="text-blue-600 font-medium">
//                                 Doctor: {appointment.doctorName}
//                               </p>
//                             </div>
//                           </div>

//                           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
//                             <div className="flex items-center space-x-2 text-gray-600">
//                               <Calendar className="h-4 w-4 flex-shrink-0" />
//                               <span className="text-sm">{date}</span>
//                             </div>
//                             <div className="flex items-center space-x-2 text-gray-600">
//                               <Clock className="h-4 w-4 flex-shrink-0" />
//                               <span className="text-sm">{time}</span>
//                             </div>
//                             <div className="flex items-center space-x-2 text-gray-600">
//                               <User className="h-4 w-4 flex-shrink-0" />
//                               <span className="text-sm capitalize">
//                                 {appointment.appointmentType?.toLowerCase().replace('_', ' ') || 'In-Person'}
//                               </span>
//                             </div>
//                           </div>

//                           {appointment.reasonForVisit && (
//                             <div className="bg-gray-50 rounded-lg p-3 mb-4">
//                               <p className="text-sm text-gray-600 mb-1">Reason for visit:</p>
//                               <p className="text-sm font-medium text-gray-900">{appointment.reasonForVisit}</p>
//                             </div>
//                           )}

//                           {appointment.notes && (
//                             <div className="bg-blue-50 rounded-lg p-3 mb-4">
//                               <p className="text-sm text-blue-600 mb-1">Notes:</p>
//                               <p className="text-sm text-blue-900">{appointment.notes}</p>
//                             </div>
//                           )}

//                           {appointment.prescriptionNotes && (
//                             <div className="bg-green-50 rounded-lg p-3 mb-4">
//                               <p className="text-sm text-green-600 mb-1">Prescription:</p>
//                               <p className="text-sm text-green-900">{appointment.prescriptionNotes}</p>
//                             </div>
//                           )}
//                         </div>

//                         {/* Action Buttons */}
//                         <div className="flex flex-row sm:flex-col space-x-2 sm:space-x-0 sm:space-y-2 lg:ml-6 mt-4 lg:mt-0">
//                           {(appointment.appointmentStatus === 'CONFIRMED' || appointment.appointmentStatus === 'PENDING') && (
//                             <>
//                               <button
//                                 onClick={() => handleCancelAppointment(appointment.appointmentId)}
//                                 disabled={loading}
//                                 className="flex-1 sm:flex-none bg-red-50 hover:bg-red-100 text-red-600 font-medium px-4 py-2 rounded-lg transition-colors flex items-center justify-center space-x-2 disabled:bg-gray-100"
//                               >
//                                 <XCircle className="h-4 w-4" />
//                                 <span>Cancel</span>
//                               </button>
//                             </>
//                           )}
                          
//                           {appointment.appointmentStatus === 'CANCELLED' && (
//                             <button
//                               onClick={() => window.location.href = '/book-appointment'}
//                               className="flex-1 sm:flex-none bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg transition-colors"
//                             >
//                               Book Again
//                             </button>
//                           )}
//                         </div>
//                       </div>
//                     </div>
//                   );
//                 })
//               )}
//             </div>

//             {/* Quick Actions */}
//             {appointments.length > 0 && (
//               <div className="mt-12 text-center bg-white rounded-xl shadow-sm p-8">
//                 <h3 className="text-lg font-semibold text-gray-900 mb-4">
//                   Need to schedule a new appointment?
//                 </h3>
//                 <button
//                   onClick={() => window.location.href = '/book-appointment'}
//                   className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
//                 >
//                   Book New Appointment
//                 </button>
//               </div>
//             )}
//           </>
//         )}
//       </div>
//     </div>
//   );
// };

// export default MyAppointmentsNew;
