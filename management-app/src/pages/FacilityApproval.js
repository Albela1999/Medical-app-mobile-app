// import React, { useState, useEffect } from 'react';
// import { CheckCircle, XCircle, Eye, MapPin, Phone, Mail, Clock, Building2, AlertCircle } from 'lucide-react';
// import axios from 'axios';

// const FacilityApproval = () => {
//   const [pendingFacilities, setPendingFacilities] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [selectedFacility, setSelectedFacility] = useState(null);

//   const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8081/api';

//   useEffect(() => {
//     fetchPendingFacilities();
//   }, []);

//   const fetchPendingFacilities = async () => {
//     try {
//       setLoading(true);
//       setError(null);
//       const response = await axios.get(`${API_BASE_URL}/v1/facilities/pending`);
      
//       if (response.data.success) {
//         setPendingFacilities(response.data.facilities || []);
//       }
//     } catch (err) {
//       console.error('Error fetching pending facilities:', err);
//       setError('Failed to load pending facilities. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleApprove = async (facilityId, facilityName) => {
//     if (!window.confirm(`Are you sure you want to approve "${facilityName}"?`)) {
//       return;
//     }

//     try {
//       const response = await axios.put(`${API_BASE_URL}/v1/facilities/${facilityId}/verify`);
      
//       if (response.data.success) {
//         alert(`✅ ${facilityName} has been approved successfully!`);
//         // Remove from pending list
//         setPendingFacilities(prev => prev.filter(f => f.facilityId !== facilityId));
//         setSelectedFacility(null);
//       }
//     } catch (err) {
//       console.error('Error approving facility:', err);
//       alert('Failed to approve facility. Please try again.');
//     }
//   };

//   const handleReject = async (facilityId, facilityName) => {
//     if (!window.confirm(`Are you sure you want to REJECT "${facilityName}"? This will permanently delete the facility.`)) {
//       return;
//     }

//     try {
//       const response = await axios.delete(`${API_BASE_URL}/v1/facilities/${facilityId}/reject`);
      
//       if (response.data.success) {
//         alert(`❌ ${facilityName} has been rejected and removed.`);
//         // Remove from pending list
//         setPendingFacilities(prev => prev.filter(f => f.facilityId !== facilityId));
//         setSelectedFacility(null);
//       }
//     } catch (err) {
//       console.error('Error rejecting facility:', err);
//       alert('Failed to reject facility. Please try again.');
//     }
//   };

//   const formatDate = (dateString) => {
//     if (!dateString) return 'N/A';
//     return new Date(dateString).toLocaleString('en-IN', {
//       dateStyle: 'medium',
//       timeStyle: 'short'
//     });
//   };

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center min-h-screen">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading pending facilities...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="p-6 bg-gray-50 min-h-screen">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
//           <div className="flex items-center justify-between">
//             <div>
//               <h1 className="text-3xl font-bold text-gray-800">Facility Approval</h1>
//               <p className="text-gray-600 mt-1">Review and approve facility registrations</p>
//             </div>
//             <div className="flex items-center space-x-4">
//               <div className="text-center">
//                 <div className="text-3xl font-bold text-orange-600">{pendingFacilities.length}</div>
//                 <div className="text-sm text-gray-600">Pending</div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {error && (
//           <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-center">
//             <AlertCircle className="text-red-600 mr-3" size={20} />
//             <p className="text-red-800">{error}</p>
//           </div>
//         )}

//         {pendingFacilities.length === 0 ? (
//           <div className="bg-white rounded-lg shadow-sm p-12 text-center">
//             <CheckCircle className="mx-auto text-green-500 mb-4" size={64} />
//             <h3 className="text-xl font-semibold text-gray-800 mb-2">All Caught Up!</h3>
//             <p className="text-gray-600">No pending facilities to review.</p>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//             {/* Pending Facilities List */}
//             <div className="space-y-4">
//               <h2 className="text-xl font-semibold text-gray-800 mb-4">Pending Approvals</h2>
//               {pendingFacilities.map((facility) => (
//                 <div
//                   key={facility.facilityId}
//                   className={`bg-white rounded-lg shadow-sm p-4 cursor-pointer transition-all border-2 ${
//                     selectedFacility?.facilityId === facility.facilityId
//                       ? 'border-blue-500 shadow-md'
//                       : 'border-transparent hover:border-gray-300'
//                   }`}
//                   onClick={() => setSelectedFacility(facility)}
//                 >
//                   <div className="flex items-start justify-between">
//                     <div className="flex-1">
//                       <div className="flex items-center space-x-2 mb-2">
//                         <Building2 className="text-blue-600" size={20} />
//                         <h3 className="font-semibold text-gray-800">{facility.facilityName}</h3>
//                       </div>
//                       <div className="space-y-1 text-sm text-gray-600">
//                         <div className="flex items-center space-x-2">
//                           <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
//                             {facility.facilityType}
//                           </span>
//                         </div>
//                         <div className="flex items-center space-x-1">
//                           <MapPin size={14} />
//                           <span>{facility.city}, {facility.state}</span>
//                         </div>
//                         <div className="flex items-center space-x-1">
//                           <Clock size={14} />
//                           <span>{formatDate(facility.createdAt)}</span>
//                         </div>
//                       </div>
//                     </div>
//                     <Eye 
//                       className="text-gray-400 hover:text-blue-600 transition-colors" 
//                       size={20}
//                     />
//                   </div>
//                 </div>
//               ))}
//             </div>

//             {/* Facility Details Panel */}
//             <div className="lg:sticky lg:top-6 self-start">
//               {selectedFacility ? (
//                 <div className="bg-white rounded-lg shadow-sm p-6">
//                   <h2 className="text-xl font-semibold text-gray-800 mb-4">Facility Details</h2>
                  
//                   <div className="space-y-4">
//                     <div>
//                       <label className="text-sm font-medium text-gray-600">Facility Name</label>
//                       <p className="text-gray-800 font-semibold">{selectedFacility.facilityName}</p>
//                     </div>

//                     <div>
//                       <label className="text-sm font-medium text-gray-600">Type</label>
//                       <p className="text-gray-800">{selectedFacility.facilityType}</p>
//                     </div>

//                     <div className="grid grid-cols-2 gap-4">
//                       <div>
//                         <label className="text-sm font-medium text-gray-600 flex items-center">
//                           <Mail size={14} className="mr-1" /> Email
//                         </label>
//                         <p className="text-gray-800 text-sm">{selectedFacility.email}</p>
//                       </div>
//                       <div>
//                         <label className="text-sm font-medium text-gray-600 flex items-center">
//                           <Phone size={14} className="mr-1" /> Phone
//                         </label>
//                         <p className="text-gray-800 text-sm">{selectedFacility.phone}</p>
//                       </div>
//                     </div>

//                     <div>
//                       <label className="text-sm font-medium text-gray-600 flex items-center">
//                         <MapPin size={14} className="mr-1" /> Address
//                       </label>
//                       <p className="text-gray-800 text-sm">
//                         {selectedFacility.addressLine1}
//                         {selectedFacility.addressLine2 && `, ${selectedFacility.addressLine2}`}
//                         <br />
//                         {selectedFacility.city}, {selectedFacility.state} - {selectedFacility.pincode}
//                       </p>
//                     </div>

//                     {selectedFacility.operatingHoursStart && selectedFacility.operatingHoursEnd && (
//                       <div>
//                         <label className="text-sm font-medium text-gray-600 flex items-center">
//                           <Clock size={14} className="mr-1" /> Operating Hours
//                         </label>
//                         <p className="text-gray-800 text-sm">
//                           {selectedFacility.operatingHoursStart} - {selectedFacility.operatingHoursEnd}
//                         </p>
//                       </div>
//                     )}

//                     <div>
//                       <label className="text-sm font-medium text-gray-600">Emergency Services</label>
//                       <p className="text-gray-800">
//                         {selectedFacility.emergencyServices ? (
//                           <span className="text-green-600 font-medium">✓ Available</span>
//                         ) : (
//                           <span className="text-gray-500">Not Available</span>
//                         )}
//                       </p>
//                     </div>

//                     <div>
//                       <label className="text-sm font-medium text-gray-600">Registration Date</label>
//                       <p className="text-gray-800 text-sm">{formatDate(selectedFacility.createdAt)}</p>
//                     </div>

//                     <div className="pt-4 border-t border-gray-200">
//                       <label className="text-sm font-medium text-gray-600 mb-2 block">Location Coordinates</label>
//                       <div className="grid grid-cols-2 gap-2 text-sm">
//                         <div>
//                           <span className="text-gray-600">Latitude:</span>
//                           <span className="ml-2 text-gray-800">{selectedFacility.latitude}</span>
//                         </div>
//                         <div>
//                           <span className="text-gray-600">Longitude:</span>
//                           <span className="ml-2 text-gray-800">{selectedFacility.longitude}</span>
//                         </div>
//                       </div>
//                     </div>
//                   </div>

//                   {/* Action Buttons */}
//                   <div className="mt-6 flex space-x-3">
//                     <button
//                       onClick={() => handleApprove(selectedFacility.facilityId, selectedFacility.facilityName)}
//                       className="flex-1 bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-lg flex items-center justify-center space-x-2 transition-colors"
//                     >
//                       <CheckCircle size={20} />
//                       <span>Approve</span>
//                     </button>
//                     <button
//                       onClick={() => handleReject(selectedFacility.facilityId, selectedFacility.facilityName)}
//                       className="flex-1 bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-4 rounded-lg flex items-center justify-center space-x-2 transition-colors"
//                     >
//                       <XCircle size={20} />
//                       <span>Reject</span>
//                     </button>
//                   </div>
//                 </div>
//               ) : (
//                 <div className="bg-gray-100 rounded-lg p-12 text-center">
//                   <Eye className="mx-auto text-gray-400 mb-4" size={48} />
//                   <p className="text-gray-600">Select a facility to view details</p>
//                 </div>
//               )}
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default FacilityApproval;
