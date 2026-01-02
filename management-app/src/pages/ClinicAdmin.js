import React, { useState, useEffect } from 'react';
import DummyDataService from '../utils/DummyDataService';
import { 
  Users, Calendar, FileText, BarChart3, Settings, 
  Stethoscope, Activity, Pill, Receipt, MessageSquare, 
  BookOpen, Microscope, Phone, IndianRupee, Shield, Search, Edit, Eye, Plus, UserPlus, CheckCircle, AlertTriangle, User, Clock, TrendingUp, FlaskConical
} from 'lucide-react';
import { useParams } from 'react-router-dom';

import ClinicAppointmentsPage from "../clinic/appointments/pages/ClinicAppointmentsPage";
import ClinicPatientsPage from "../clinic/patients/pages/ClinicPatientsPage";
import ClinicDoctorsPage from "../clinic/doctors/pages/ClinicDoctorsPage";
import ClinicEmrPage from "../clinic/emr/pages/ClinicEmrPage";
import PharmacyManagement from "../clinic/pharmacy/pages/PharmacyManagement";
import TeleconsultationPage from "../clinic/teleconsultation/pages/TeleconsultationPage";

import BillingList from "../clinic/billing/pages/BillingList";
import CreateInvoice from "../clinic/billing/pages/CreateInvoice";
// import ViewInvoice from "../clinic/billing/pages/ViewInvoice";
import LabList from "../clinic/lab/pages/LabList";

// ✅ correct import (MATCH FILE NAME EXACTLY)
import ClinicReferralPage from "../clinic/referral/pages/ClinicReferralPage";
import ClinicDashboard from "../clinic/dashboard/pages/ClinicDashboard";














const ClinicAdmin = ({ user }) => {
  const { moduleId } = useParams();
  const [activeModule, setActiveModule] = useState('dashboard');
  const [patientSearchTerm, setPatientSearchTerm] = useState('');
  
  // Set active module based on URL parameters
  useEffect(() => {
    if (moduleId) {
      setActiveModule(moduleId);
    } else {
      setActiveModule('dashboard');
    }
  }, [moduleId]);

  // Module content renderer
  const renderModuleContent = () => {
    switch(activeModule) {
      case "dashboard":
    return <ClinicDashboard />;
      case 'appointments':
    return <ClinicAppointmentsPage />;

      case "patients":
    return <ClinicPatientsPage />;

      case "doctors":
    return <ClinicDoctorsPage />;


      case "emr":
  return <ClinicEmrPage />;

      case "pharmacy":
  return <PharmacyManagement />;
      case "lab":
      return <LabList />;
      case "billing":
  return <BillingList />;

      case "teleconsult":
  return <TeleconsultationPage />;

      case 'referrals': // ✅ FIXED
    return <ClinicReferralPage />;
      case 'ayushman':
        return renderAyushmanBharat();
      case 'compliance':
        return renderCompliance();
      case 'settings':
        return renderSettings();
       default:
    return <ClinicDashboard />;
}

  };

  // // Get dashboard stats from DummyDataService
  // const dashboardStats = DummyDataService.getDashboardStats();
  
  // const stats = [
  //   { title: 'OPD Patients Today', value: dashboardStats.todayAppointments.toString(), icon: Users, color: 'bg-blue-500' },
  //   { title: 'Total Patients', value: dashboardStats.totalPatients.toString(), icon: Calendar, color: 'bg-green-500' },
  //   { title: 'Lab Tests Pending', value: dashboardStats.pendingReports.toString(), icon: Microscope, color: 'bg-amber-500' },
  //   { title: 'Revenue (₹)', value: (dashboardStats.revenue.today / 1000).toFixed(0) + 'K', icon: IndianRupee, color: 'bg-purple-500' }
  // ];

  // // Use real appointment data from DummyDataService
  // const appointments = DummyDataService.appointments;

  // const staff = [
  //   { name: 'Dr. Anand Gupta', role: 'General Physician', status: 'Available' },
  //   { name: 'Nurse Meena Kumari', role: 'Head Nurse', status: 'Available' },
  //   { name: 'Dr. Shalini Reddy', role: 'Pediatrician', status: 'In Appointment' },
  //   { name: 'Nurse Prakash Joshi', role: 'Assistant', status: 'Break' }
  // ];
  
  // // Ayushman Bharat beneficiaries
  // const ayushmanBeneficiaries = [
  //   { name: 'Ram Prasad', id: 'PMJAY-1234-5678', lastVisit: '12 Jul 2023', treatments: 3 },
  //   { name: 'Laxmi Devi', id: 'PMJAY-8765-4321', lastVisit: '23 Aug 2023', treatments: 1 },
  //   { name: 'Suresh Yadav', id: 'PMJAY-2468-1357', lastVisit: '05 Sep 2023', treatments: 2 }
  // ];
  
  // // Pharmacy inventory items
  // const pharmacyItems = [
  //   { name: 'Paracetamol 500mg', stock: 235, status: 'Adequate' },
  //   { name: 'Amoxicillin 250mg', stock: 42, status: 'Low' },
  //   { name: 'Metformin 500mg', stock: 156, status: 'Adequate' },
  //   { name: 'B-Complex Vitamins', stock: 28, status: 'Low' }
  // ];

  // // Dashboard Module
  // const renderDashboard = () => (
  //   <div className="space-y-6">
  //     <div className="bg-white rounded-xl shadow p-6">
  //       <h2 className="text-xl font-semibold text-gray-900 mb-6">Clinic Overview</h2>
  //       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
  //         {stats.map((stat, index) => {
  //           const Icon = stat.icon;
  //           return (
  //             <div key={index} className="bg-gray-50 rounded-lg p-6">
  //               <div className="flex items-center space-x-4">
  //                 <div className={`${stat.color} p-3 rounded-lg`}>
  //                   <Icon className="h-6 w-6 text-white" />
  //                 </div>
  //                 <div>
  //                   <p className="text-sm text-gray-600">{stat.title}</p>
  //                   <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
  //                 </div>
  //               </div>
  //             </div>
  //           );
  //         })}
  //       </div>
  //     </div>

  //     <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
  //       {/* Today's Appointments */}
  //       <div className="bg-white rounded-xl shadow p-6">
  //         <div className="flex items-center justify-between mb-6">
  //           <h2 className="text-xl font-semibold text-gray-900">Today's OPD Appointments</h2>
  //           <button className="text-medical-600 hover:text-medical-700 text-sm font-medium">View All</button>
  //         </div>
          
  //         <div className="space-y-4">
  //           {appointments.map((appointment, index) => (
  //             <div 
  //               key={index} 
  //               className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
  //             >
  //               <div>
  //                 <p className="font-medium text-gray-900">{appointment.patient}</p>
  //                 <div className="flex items-center text-sm text-gray-600">
  //                   <span>{appointment.time}</span>
  //                   <span className="mx-2">•</span>
  //                   <span>{appointment.type}</span>
  //                 </div>
  //               </div>
  //               <div>
  //                 <span className={`px-3 py-1 rounded-full text-xs font-medium ${
  //                   appointment.status === 'Confirmed'
  //                     ? 'bg-green-100 text-green-800'
  //                     : appointment.status === 'In Progress'
  //                     ? 'bg-blue-100 text-blue-800'
  //                     : 'bg-amber-100 text-amber-800'
  //                 }`}>
  //                   {appointment.status}
  //                 </span>
  //               </div>
  //             </div>
  //           ))}
  //         </div>
  //       </div>

  //       {/* Staff on Duty */}
  //       <div className="bg-white rounded-xl shadow p-6">
  //         <div className="flex items-center justify-between mb-6">
  //           <h2 className="text-xl font-semibold text-gray-900">Staff on Duty</h2>
  //           <button className="text-medical-600 hover:text-medical-700 text-sm font-medium">Manage Staff</button>
  //         </div>
          
  //         <div className="space-y-4">
  //           {staff.map((person, index) => (
  //             <div 
  //               key={index} 
  //               className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
  //             >
  //               <div>
  //                 <p className="font-medium text-gray-900">{person.name}</p>
  //                 <p className="text-sm text-gray-600">{person.role}</p>
  //               </div>
  //               <div>
  //                 <span className={`px-3 py-1 rounded-full text-xs font-medium ${
  //                   person.status === 'Available'
  //                     ? 'bg-green-100 text-green-800'
  //                     : person.status === 'In Appointment'
  //                     ? 'bg-blue-100 text-blue-800'
  //                     : 'bg-amber-100 text-amber-800'
  //                 }`}>
  //                   {person.status}
  //                 </span>
  //               </div>
  //             </div>
  //           ))}
  //         </div>
  //       </div>
  //     </div>

  //     <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
  //       {/* Pharmacy Inventory */}
  //       <div className="bg-white rounded-xl shadow p-6">
  //         <div className="flex items-center justify-between mb-6">
  //           <h2 className="text-xl font-semibold text-gray-900">Pharmacy Inventory</h2>
  //           <button className="text-medical-600 hover:text-medical-700 text-sm font-medium">Manage Inventory</button>
  //         </div>
          
  //         <div className="space-y-4">
  //           {pharmacyItems.map((item, index) => (
  //             <div 
  //               key={index} 
  //               className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
  //             >
  //               <div>
  //                 <p className="font-medium text-gray-900">{item.name}</p>
  //                 <p className="text-sm text-gray-600">Stock: {item.stock} units</p>
  //               </div>
  //               <div>
  //                 <span className={`px-3 py-1 rounded-full text-xs font-medium ${
  //                   item.status === 'Adequate'
  //                     ? 'bg-green-100 text-green-800'
  //                     : 'bg-amber-100 text-amber-800'
  //                 }`}>
  //                   {item.status}
  //                 </span>
  //               </div>
  //             </div>
  //           ))}
  //         </div>
  //       </div>

  //       {/* Ayushman Bharat Beneficiaries */}
  //       <div className="bg-white rounded-xl shadow p-6">
  //         <div className="flex items-center justify-between mb-6">
  //           <h2 className="text-xl font-semibold text-gray-900">Ayushman Bharat Patients</h2>
  //           <button className="text-medical-600 hover:text-medical-700 text-sm font-medium">View All</button>
  //         </div>
          
  //         <div className="space-y-4">
  //           {ayushmanBeneficiaries.map((patient, index) => (
  //             <div 
  //               key={index} 
  //               className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
  //             >
  //               <div>
  //                 <p className="font-medium text-gray-900">{patient.name}</p>
  //                 <p className="text-sm text-gray-600">ID: {patient.id}</p>
  //                 <p className="text-xs text-gray-500">Last Visit: {patient.lastVisit}</p>
  //               </div>
  //               <div>
  //                 <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
  //                   {patient.treatments} Treatments
  //                 </span>
  //               </div>
  //             </div>
  //           ))}
  //         </div>
  //       </div>
  //     </div>

  //     {/* Quick Actions */}
  //     <div className="bg-white rounded-xl shadow p-6">
  //       <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
        
  //       <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
  //         <button className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
  //           <Calendar className="h-6 w-6 text-medical-600 mb-2" />
  //           <span className="font-medium text-gray-900 text-sm text-center">New Appointment</span>
  //         </button>
          
  //         <button className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
  //           <Users className="h-6 w-6 text-medical-600 mb-2" />
  //           <span className="font-medium text-gray-900 text-sm text-center">Register Patient</span>
  //         </button>
          
  //         <button className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
  //           <Activity className="h-6 w-6 text-medical-600 mb-2" />
  //           <span className="font-medium text-gray-900 text-sm text-center">Record Vitals</span>
  //         </button>
          
  //         <button className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
  //           <Receipt className="h-6 w-6 text-medical-600 mb-2" />
  //           <span className="font-medium text-gray-900 text-sm text-center">Generate Bill</span>
  //         </button>
          
  //         <button className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
  //           <MessageSquare className="h-6 w-6 text-medical-600 mb-2" />
  //           <span className="font-medium text-gray-900 text-sm text-center">Teleconsultation</span>
  //         </button>
          
  //         <button className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
  //           <BookOpen className="h-6 w-6 text-medical-600 mb-2" />
  //           <span className="font-medium text-gray-900 text-sm text-center">Verify Ayushman</span>
  //         </button>
  //       </div>
  //     </div>
  //   </div>
  // );

  // Appointments Module
  // const renderAppointments = () => (
  //   <div className="space-y-6">
  //     <div className="bg-white rounded-xl shadow p-6">
  //       <div className="flex items-center justify-between mb-6">
  //         <h2 className="text-xl font-semibold text-gray-900">OPD Appointments Management</h2>
  //         <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center">
  //           <Plus className="h-4 w-4 mr-2" />
  //           New Appointment
  //         </button>
  //       </div>
        
  //       <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
  //         <div className="bg-blue-50 p-4 rounded-lg">
  //           <div className="flex items-center">
  //             <Calendar className="h-5 w-5 text-blue-600 mr-2" />
  //             <div>
  //               <p className="text-sm text-blue-600">Today's Total</p>
  //               <p className="text-2xl font-bold text-blue-800">{DummyDataService.appointments.length}</p>
  //             </div>
  //           </div>
  //         </div>
  //         <div className="bg-green-50 p-4 rounded-lg">
  //           <div className="flex items-center">
  //             <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
  //             <div>
  //               <p className="text-sm text-green-600">Confirmed</p>
  //               <p className="text-2xl font-bold text-green-800">{DummyDataService.appointments.filter(apt => apt.status === 'confirmed').length}</p>
  //             </div>
  //           </div>
  //         </div>
  //         <div className="bg-orange-50 p-4 rounded-lg">
  //           <div className="flex items-center">
  //             <Calendar className="h-5 w-5 text-orange-600 mr-2" />
  //             <div>
  //               <p className="text-sm text-orange-600">Pending</p>
  //               <p className="text-2xl font-bold text-orange-800">{DummyDataService.appointments.filter(apt => apt.status === 'pending').length}</p>
  //             </div>
  //           </div>
  //         </div>
  //         <div className="bg-purple-50 p-4 rounded-lg">
  //           <div className="flex items-center">
  //             <Users className="h-5 w-5 text-purple-600 mr-2" />
  //             <div>
  //               <p className="text-sm text-purple-600">Walk-ins</p>
  //               <p className="text-2xl font-bold text-purple-800">{DummyDataService.appointments.filter(apt => apt.type === 'walk-in').length}</p>
  //             </div>
  //           </div>
  //         </div>
  //       </div>

  //       <div className="overflow-x-auto">
  //         <table className="w-full table-auto">
  //           <thead>
  //             <tr className="bg-gray-50">
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Time</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Patient</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Doctor</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Department</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Status</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Actions</th>
  //             </tr>
  //           </thead>
  //           <tbody className="divide-y divide-gray-200">
  //             {DummyDataService.appointments.slice(0, 10).map((appointment) => (
  //               <tr key={appointment.id} className="hover:bg-gray-50">
  //                 <td className="px-4 py-3 text-sm font-medium text-gray-900">{appointment.time}</td>
  //                 <td className="px-4 py-3 text-sm text-gray-700">{appointment.patientName}</td>
  //                 <td className="px-4 py-3 text-sm text-gray-700">{appointment.doctorName}</td>
  //                 <td className="px-4 py-3 text-sm text-gray-700">{appointment.department}</td>
  //                 <td className="px-4 py-3">
  //                   <span className={`px-2 py-1 text-xs font-medium rounded-full ${
  //                     appointment.status === 'confirmed' ? 'bg-green-100 text-green-800' :
  //                     appointment.status === 'completed' ? 'bg-blue-100 text-blue-800' :
  //                     'bg-orange-100 text-orange-800'
  //                   }`}>
  //                     {appointment.status}
  //                   </span>
  //                 </td>
  //                 <td className="px-4 py-3">
  //                   <div className="flex space-x-2">
  //                     <button className="text-blue-600 hover:text-blue-800">
  //                       <Eye className="h-4 w-4" />
  //                     </button>
  //                     <button className="text-green-600 hover:text-green-800">
  //                       <Edit className="h-4 w-4" />
  //                     </button>
  //                   </div>
  //                 </td>
  //               </tr>
  //             ))}
  //           </tbody>
  //         </table>
  //       </div>
  //     </div>
  //   </div>
  // );

  // Patients Module
  // const renderPatients = () => {
  //   const patients = DummyDataService.patients.filter(patient =>
  //     patient.name.toLowerCase().includes(patientSearchTerm.toLowerCase()) ||
  //     patient.id.toLowerCase().includes(patientSearchTerm.toLowerCase())
  //   );

  //   return (
  //     <div className="bg-white rounded-xl shadow p-6">
  //       <div className="flex items-center justify-between mb-6">
  //         <h2 className="text-xl font-semibold text-gray-900">Patient Registry</h2>
  //         <div className="flex items-center space-x-4">
  //           <div className="flex items-center space-x-2">
  //             <Search className="h-5 w-5 text-gray-400" />
  //             <input
  //               type="text"
  //               placeholder="Search patients..."
  //               value={patientSearchTerm}
  //               onChange={(e) => setPatientSearchTerm(e.target.value)}
  //               className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
  //             />
  //           </div>
  //           <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center">
  //             <Plus className="h-4 w-4 mr-2" />
  //             Register Patient
  //           </button>
  //         </div>
  //       </div>

  //       <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
  //         <div className="bg-blue-50 p-4 rounded-lg">
  //           <div className="flex items-center justify-between">
  //             <div>
  //               <p className="text-sm font-medium text-blue-700">Total Patients</p>
  //               <p className="text-2xl font-bold text-blue-900">{DummyDataService.patients.length}</p>
  //             </div>
  //             <Users className="h-8 w-8 text-blue-600" />
  //           </div>
  //         </div>
  //         <div className="bg-green-50 p-4 rounded-lg">
  //           <div className="flex items-center justify-between">
  //             <div>
  //               <p className="text-sm font-medium text-green-700">ABHA Registered</p>
  //               <p className="text-2xl font-bold text-green-900">{DummyDataService.patients.filter(p => p.abhaId).length}</p>
  //             </div>
  //             <Shield className="h-8 w-8 text-green-600" />
  //           </div>
  //         </div>
  //         <div className="bg-yellow-50 p-4 rounded-lg">
  //           <div className="flex items-center justify-between">
  //             <div>
  //               <p className="text-sm font-medium text-yellow-700">Insured</p>
  //               <p className="text-2xl font-bold text-yellow-900">{DummyDataService.patients.filter(p => p.insuranceId).length}</p>
  //             </div>
  //             <FileText className="h-8 w-8 text-yellow-600" />
  //           </div>
  //         </div>
  //         <div className="bg-red-50 p-4 rounded-lg">
  //           <div className="flex items-center justify-between">
  //             <div>
  //               <p className="text-sm font-medium text-red-700">Critical Cases</p>
  //               <p className="text-2xl font-bold text-red-900">{DummyDataService.patients.filter(p => p.medicalHistory.some(h => h.includes('Critical'))).length}</p>
  //             </div>
  //             <AlertTriangle className="h-8 w-8 text-red-600" />
  //           </div>
  //         </div>
  //       </div>

  //       <div className="space-y-4">
  //         {patients.map((patient) => (
  //           <div key={patient.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
  //             <div className="flex items-center justify-between mb-3">
  //               <div className="flex items-center space-x-4">
  //                 <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
  //                   <User className="h-6 w-6 text-indigo-600" />
  //                 </div>
  //                 <div>
  //                   <div className="flex items-center space-x-2 mb-1">
  //                     <h3 className="font-medium text-gray-900">{patient.name}</h3>
  //                     {patient.abhaId && (
  //                       <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">ABHA</span>
  //                     )}
  //                   </div>
  //                   <p className="text-sm text-gray-600">
  //                     ID: {patient.id} • Age: {patient.age} • {patient.gender} • {patient.bloodGroup}
  //                   </p>
  //                   <p className="text-sm text-gray-500">Last Visit: {patient.lastVisit}</p>
  //                 </div>
  //               </div>
  //               <div className="text-right">
  //                 <p className="text-sm text-gray-600 mb-1">{patient.phoneNumber}</p>
  //                 <div className="flex space-x-2">
  //                   <button className="text-indigo-600 hover:text-indigo-700 text-sm font-medium">View</button>
  //                   <button className="text-green-600 hover:text-green-700 text-sm font-medium">Edit</button>
  //                 </div>
  //               </div>
  //             </div>
              
  //             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
  //               <div className="bg-gray-50 p-3 rounded-lg">
  //                 <p className="text-sm font-medium text-gray-700 mb-1">Medical History</p>
  //                 <div className="flex flex-wrap gap-1">
  //                   {patient.medicalHistory.length > 0 ? (
  //                     patient.medicalHistory.map((condition, index) => (
  //                       <span key={index} className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full">
  //                         {condition}
  //                       </span>
  //                     ))
  //                   ) : (
  //                     <span className="text-sm text-gray-500">No significant history</span>
  //                   )}
  //                 </div>
  //               </div>
  //               <div className="bg-gray-50 p-3 rounded-lg">
  //                 <p className="text-sm font-medium text-gray-700 mb-1">Allergies</p>
  //                 <div className="flex flex-wrap gap-1">
  //                   {patient.allergies.length > 0 ? (
  //                     patient.allergies.map((allergy, index) => (
  //                       <span key={index} className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full">
  //                         {allergy}
  //                       </span>
  //                     ))
  //                   ) : (
  //                     <span className="text-sm text-gray-500">No known allergies</span>
  //                   )}
  //                 </div>
  //               </div>
  //             </div>
  //           </div>
  //         ))}
  //       </div>
  //     </div>
  //   );
  // };

  // Doctor Management Module
  // const renderDoctors = () => {
  //   const doctors = DummyDataService.doctors;
    
  //   return (
  //     <div className="bg-white rounded-xl shadow p-6">
  //       <div className="flex items-center justify-between mb-6">
  //         <h2 className="text-xl font-semibold text-gray-900">Doctor Management</h2>
  //         <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center">
  //           <Plus className="h-4 w-4 mr-2" />
  //           Add Doctor
  //         </button>
  //       </div>

  //       <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
  //         <div className="bg-blue-50 p-4 rounded-lg">
  //           <div className="flex items-center justify-between">
  //             <div>
  //               <p className="text-sm font-medium text-blue-700">Total Doctors</p>
  //               <p className="text-2xl font-bold text-blue-900">{doctors.length}</p>
  //             </div>
  //             <User className="h-8 w-8 text-blue-600" />
  //           </div>
  //         </div>
  //         <div className="bg-green-50 p-4 rounded-lg">
  //           <div className="flex items-center justify-between">
  //             <div>
  //               <p className="text-sm font-medium text-green-700">Specialties</p>
  //               <p className="text-2xl font-bold text-green-900">{new Set(doctors.map(d => d.specialty)).size}</p>
  //             </div>
  //             <Stethoscope className="h-8 w-8 text-green-600" />
  //           </div>
  //         </div>
  //         <div className="bg-purple-50 p-4 rounded-lg">
  //           <div className="flex items-center justify-between">
  //             <div>
  //               <p className="text-sm font-medium text-purple-700">Avg Rating</p>
  //               <p className="text-2xl font-bold text-purple-900">{(doctors.reduce((sum, d) => sum + d.rating, 0) / doctors.length).toFixed(1)}</p>
  //             </div>
  //             <TrendingUp className="h-8 w-8 text-purple-600" />
  //           </div>
  //         </div>
  //       </div>

  //       <div className="space-y-4">
  //         {doctors.map((doctor) => (
  //           <div key={doctor.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
  //             <div className="flex items-center justify-between mb-4">
  //               <div className="flex items-center space-x-4">
  //                 <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center">
  //                   <User className="h-7 w-7 text-blue-600" />
  //                 </div>
  //                 <div>
  //                   <h3 className="font-medium text-gray-900">{doctor.name}</h3>
  //                   <p className="text-sm text-blue-600">{doctor.specialty}</p>
  //                   <p className="text-sm text-gray-600">{doctor.qualification}</p>
  //                   <p className="text-sm text-gray-500">Experience: {doctor.experience}</p>
  //                 </div>
  //               </div>
  //               <div className="text-right">
  //                 <div className="flex items-center space-x-1 mb-1">
  //                   <span className="text-yellow-500">★</span>
  //                   <span className="text-sm font-medium">{doctor.rating}</span>
  //                 </div>
  //                 <p className="text-sm text-gray-600">{doctor.totalPatients} patients</p>
  //                 <p className="text-sm text-green-600 font-medium">₹{doctor.consultationFee}</p>
  //               </div>
  //             </div>

  //             <div className="bg-gray-50 p-3 rounded-lg mb-3">
  //               <p className="text-sm font-medium text-gray-700 mb-2">Weekly Schedule</p>
  //               <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm">
  //                 {Object.entries(doctor.schedule).map(([day, times]) => (
  //                   <div key={day} className="bg-white p-2 rounded border">
  //                     <p className="font-medium capitalize text-gray-800">{day}</p>
  //                     {times.map((time, index) => (
  //                       <p key={index} className="text-gray-600 text-xs">{time}</p>
  //                     ))}
  //                   </div>
  //                 ))}
  //               </div>
  //             </div>

  //             <div className="flex items-center justify-between">
  //               <div className="flex items-center text-sm text-gray-600">
  //                 <Phone className="h-4 w-4 mr-1" />
  //                 <span>{doctor.phoneNumber}</span>
  //               </div>
  //               <div className="flex space-x-2">
  //                 <button className="text-indigo-600 hover:text-indigo-700 text-sm font-medium flex items-center">
  //                   <Edit className="h-4 w-4 mr-1" />
  //                   Edit
  //                 </button>
  //                 <button className="text-green-600 hover:text-green-700 text-sm font-medium flex items-center">
  //                   <Calendar className="h-4 w-4 mr-1" />
  //                   Schedule
  //                 </button>
  //                 <button className="text-purple-600 hover:text-purple-700 text-sm font-medium flex items-center">
  //                   <Eye className="h-4 w-4 mr-1" />
  //                   Profile
  //                 </button>
  //               </div>
  //             </div>
  //           </div>
  //         ))}
  //       </div>
  //     </div>
  //   );
  // };

  // EMR Module
  // const renderEMR = () => (
  //   <div className="space-y-6">
  //     <div className="bg-white rounded-xl shadow p-6">
  //       <div className="flex items-center justify-between mb-6">
  //         <h2 className="text-xl font-semibold text-gray-900">Vitals & Electronic Medical Records</h2>
  //         <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center">
  //           <FileText className="h-4 w-4 mr-2" />
  //           New EMR Record
  //         </button>
  //       </div>

  //       <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
  //         <div className="bg-blue-50 p-4 rounded-lg">
  //           <div className="flex items-center">
  //             <FileText className="h-5 w-5 text-blue-600 mr-2" />
  //             <div>
  //               <p className="text-sm text-blue-600">EMR Records</p>
  //               <p className="text-2xl font-bold text-blue-800">{DummyDataService.clinicEmrRecords.length}</p>
  //             </div>
  //           </div>
  //         </div>
  //         <div className="bg-green-50 p-4 rounded-lg">
  //           <div className="flex items-center">
  //             <Activity className="h-5 w-5 text-green-600 mr-2" />
  //             <div>
  //               <p className="text-sm text-green-600">Vitals Recorded</p>
  //               <p className="text-2xl font-bold text-green-800">{DummyDataService.patientVitals.length}</p>
  //             </div>
  //           </div>
  //         </div>
  //         <div className="bg-purple-50 p-4 rounded-lg">
  //           <div className="flex items-center">
  //             <Users className="h-5 w-5 text-purple-600 mr-2" />
  //             <div>
  //               <p className="text-sm text-purple-600">Active Patients</p>
  //               <p className="text-2xl font-bold text-purple-800">{DummyDataService.patients.length}</p>
  //             </div>
  //           </div>
  //         </div>
  //       </div>

  //       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
  //         {DummyDataService.clinicEmrRecords.map((emr) => (
  //           <div key={emr.id} className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl">
  //             <div className="flex items-center justify-between mb-4">
  //               <div>
  //                 <h3 className="text-lg font-semibold text-gray-900">{emr.patientName}</h3>
  //                 <p className="text-sm text-gray-600">Visit: {emr.visitDate} • Dr. {emr.doctorName}</p>
  //               </div>
  //               <div className="bg-white p-2 rounded-lg">
  //                 <FileText className="h-6 w-6 text-indigo-600" />
  //               </div>
  //             </div>
              
  //             <div className="space-y-3">
  //               <div>
  //                 <p className="text-sm font-medium text-gray-700">Chief Complaint:</p>
  //                 <p className="text-sm text-gray-600">{emr.chiefComplaint}</p>
  //               </div>
  //               <div>
  //                 <p className="text-sm font-medium text-gray-700">Diagnosis:</p>
  //                 <p className="text-sm text-gray-600">{emr.diagnosis}</p>
  //               </div>
  //               <div>
  //                 <p className="text-sm font-medium text-gray-700">Treatment:</p>
  //                 <p className="text-sm text-gray-600">{emr.treatment}</p>
  //               </div>
  //               <div className="flex justify-between items-center pt-2 border-t">
  //                 <span className="text-xs text-gray-500">Follow-up: {emr.followUp}</span>
  //                 <div className="flex space-x-2">
  //                   <button className="text-blue-600 hover:text-blue-800">
  //                     <Eye className="h-4 w-4" />
  //                   </button>
  //                   <button className="text-green-600 hover:text-green-800">
  //                     <Edit className="h-4 w-4" />
  //                   </button>
  //                 </div>
  //               </div>
  //             </div>
  //           </div>
  //         ))}
  //       </div>
  //     </div>
  //   </div>
  // );

  // Pharmacy Module
  // const renderPharmacy = () => (
  //   <div className="space-y-6">
  //     <div className="bg-white rounded-xl shadow p-6">
  //       <div className="flex items-center justify-between mb-6">
  //         <h2 className="text-xl font-semibold text-gray-900">Pharmacy Management</h2>
  //         <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center">
  //           <Pill className="h-4 w-4 mr-2" />
  //           Add Medicine
  //         </button>
  //       </div>

  //       <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
  //         <div className="bg-blue-50 p-4 rounded-lg">
  //           <div className="flex items-center">
  //             <Pill className="h-5 w-5 text-blue-600 mr-2" />
  //             <div>
  //               <p className="text-sm text-blue-600">Total Medicines</p>
  //               <p className="text-2xl font-bold text-blue-800">{DummyDataService.clinicPharmacy.length}</p>
  //             </div>
  //           </div>
  //         </div>
  //         <div className="bg-red-50 p-4 rounded-lg">
  //           <div className="flex items-center">
  //             <AlertTriangle className="h-5 w-5 text-red-600 mr-2" />
  //             <div>
  //               <p className="text-sm text-red-600">Low Stock</p>
  //               <p className="text-2xl font-bold text-red-800">{DummyDataService.clinicPharmacy.filter(med => med.currentStock <= med.minimumStock).length}</p>
  //             </div>
  //           </div>
  //         </div>
  //         <div className="bg-orange-50 p-4 rounded-lg">
  //           <div className="flex items-center">
  //             <Calendar className="h-5 w-5 text-orange-600 mr-2" />
  //             <div>
  //               <p className="text-sm text-orange-600">Expiring Soon</p>
  //               <p className="text-2xl font-bold text-orange-800">2</p>
  //             </div>
  //           </div>
  //         </div>
  //         <div className="bg-green-50 p-4 rounded-lg">
  //           <div className="flex items-center">
  //             <IndianRupee className="h-5 w-5 text-green-600 mr-2" />
  //             <div>
  //               <p className="text-sm text-green-600">Inventory Value</p>
  //               <p className="text-2xl font-bold text-green-800">₹{DummyDataService.clinicPharmacy.reduce((total, med) => total + (med.currentStock * med.unitPrice), 0).toLocaleString('en-IN')}</p>
  //             </div>
  //           </div>
  //         </div>
  //       </div>

  //       <div className="overflow-x-auto">
  //         <table className="w-full table-auto">
  //           <thead>
  //             <tr className="bg-gray-50">
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Medicine</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Strength</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Stock</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Min. Stock</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Unit Price</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Expiry</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Status</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Actions</th>
  //             </tr>
  //           </thead>
  //           <tbody className="divide-y divide-gray-200">
  //             {DummyDataService.clinicPharmacy.map((medicine) => (
  //               <tr key={medicine.id} className="hover:bg-gray-50">
  //                 <td className="px-4 py-3">
  //                   <div>
  //                     <p className="text-sm font-medium text-gray-900">{medicine.medicineName}</p>
  //                     <p className="text-xs text-gray-500">{medicine.manufacturer}</p>
  //                   </div>
  //                 </td>
  //                 <td className="px-4 py-3 text-sm text-gray-700">{medicine.strength}</td>
  //                 <td className="px-4 py-3 text-sm font-medium text-gray-900">{medicine.currentStock}</td>
  //                 <td className="px-4 py-3 text-sm text-gray-700">{medicine.minimumStock}</td>
  //                 <td className="px-4 py-3 text-sm text-gray-700">₹{medicine.unitPrice}</td>
  //                 <td className="px-4 py-3 text-sm text-gray-700">{medicine.expiryDate}</td>
  //                 <td className="px-4 py-3">
  //                   <span className={`px-2 py-1 text-xs font-medium rounded-full ${
  //                     medicine.currentStock <= medicine.minimumStock ? 'bg-red-100 text-red-800' :
  //                     medicine.currentStock <= medicine.minimumStock * 1.5 ? 'bg-orange-100 text-orange-800' :
  //                     'bg-green-100 text-green-800'
  //                   }`}>
  //                     {medicine.currentStock <= medicine.minimumStock ? 'Low Stock' :
  //                      medicine.currentStock <= medicine.minimumStock * 1.5 ? 'Reorder' : 'In Stock'}
  //                   </span>
  //                 </td>
  //                 <td className="px-4 py-3">
  //                   <div className="flex space-x-2">
  //                     <button className="text-blue-600 hover:text-blue-800">
  //                       <Eye className="h-4 w-4" />
  //                     </button>
  //                     <button className="text-green-600 hover:text-green-800">
  //                       <Edit className="h-4 w-4" />
  //                     </button>
  //                   </div>
  //                 </td>
  //               </tr>
  //             ))}
  //           </tbody>
  //         </table>
  //       </div>
  //     </div>
  //   </div>
  // );

  // Lab Tests Module
  // const renderLabTests = () => {
  //   const labTests = DummyDataService.labTests.slice(0, 6);
  //   return (
  //     <div className="bg-white rounded-xl shadow p-6">
  //       <div className="flex items-center justify-between mb-6">
  //         <h2 className="text-xl font-semibold text-gray-900">Laboratory Tests</h2>
  //         <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center">
  //           <Plus className="h-4 w-4 mr-2" />
  //           Order Test
  //         </button>
  //       </div>
        
  //       <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
  //         <div className="bg-blue-50 p-4 rounded-lg">
  //           <div className="flex items-center justify-between">
  //             <div>
  //               <p className="text-sm font-medium text-blue-700">Total Tests</p>
  //               <p className="text-2xl font-bold text-blue-900">{DummyDataService.labTests.length}</p>
  //             </div>
  //             <FlaskConical className="h-8 w-8 text-blue-600" />
  //           </div>
  //         </div>
  //         <div className="bg-yellow-50 p-4 rounded-lg">
  //           <div className="flex items-center justify-between">
  //             <div>
  //               <p className="text-sm font-medium text-yellow-700">Pending</p>
  //               <p className="text-2xl font-bold text-yellow-900">{DummyDataService.labTests.filter(t => t.status === 'Sample Collected').length}</p>
  //             </div>
  //             <Clock className="h-8 w-8 text-yellow-600" />
  //           </div>
  //         </div>
  //         <div className="bg-green-50 p-4 rounded-lg">
  //           <div className="flex items-center justify-between">
  //             <div>
  //               <p className="text-sm font-medium text-green-700">Completed</p>
  //               <p className="text-2xl font-bold text-green-900">{DummyDataService.labTests.filter(t => t.status === 'Report Ready').length}</p>
  //             </div>
  //             <CheckCircle className="h-8 w-8 text-green-600" />
  //           </div>
  //         </div>
  //       </div>
        
  //       <div className="space-y-4">
  //         {labTests.map((test) => {
  //           const patient = DummyDataService.patients.find(p => p.id === test.patientId);
  //           return (
  //             <div key={test.id} className="border border-gray-200 rounded-lg p-4">
  //               <div className="flex items-center justify-between mb-2">
  //                 <div className="flex items-center space-x-3">
  //                   <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
  //                     <FlaskConical className="h-5 w-5 text-purple-600" />
  //                   </div>
  //                   <div>
  //                     <h3 className="font-medium text-gray-900">{patient?.name || 'Unknown Patient'}</h3>
  //                     <p className="text-sm text-gray-600">{test.testName} • {test.testDate}</p>
  //                   </div>
  //                 </div>
  //                 <span className={`px-2 py-1 rounded-full text-xs font-medium ${
  //                   test.status === 'Report Ready' ? 'bg-green-100 text-green-800' :
  //                   test.status === 'Sample Collected' ? 'bg-yellow-100 text-yellow-800' :
  //                   'bg-blue-100 text-blue-800'
  //                 }`}>
  //                   {test.status}
  //                 </span>
  //               </div>
  //               <div className="flex items-center justify-between text-sm text-gray-600">
  //                 <span>Test ID: {test.id} • Cost: ₹{test.cost}</span>
  //                 <button className="text-indigo-600 hover:text-indigo-700 font-medium">View Report</button>
  //               </div>
  //             </div>
  //           );
  //         })}
  //       </div>
  //     </div>
  //   );
  // };

  // Billing Module
  // const renderBilling = () => {
  //   const billingRecords = DummyDataService.billingRecords.slice(0, 6);
  //   return (
  //     <div className="bg-white rounded-xl shadow p-6">
  //       <div className="flex items-center justify-between mb-6">
  //         <h2 className="text-xl font-semibold text-gray-900">Billing & Invoices</h2>
  //         <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center">
  //           <Plus className="h-4 w-4 mr-2" />
  //           Create Invoice
  //         </button>
  //       </div>
        
  //       <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
  //         <div className="bg-green-50 p-4 rounded-lg">
  //           <div className="flex items-center justify-between">
  //             <div>
  //               <p className="text-sm font-medium text-green-700">Total Revenue</p>
  //               <p className="text-2xl font-bold text-green-900">₹{DummyDataService.billingRecords.reduce((sum, b) => sum + parseFloat(b.totalAmount), 0).toLocaleString()}</p>
  //             </div>
  //             <IndianRupee className="h-8 w-8 text-green-600" />
  //           </div>
  //         </div>
  //         <div className="bg-blue-50 p-4 rounded-lg">
  //           <div className="flex items-center justify-between">
  //             <div>
  //               <p className="text-sm font-medium text-blue-700">Paid</p>
  //               <p className="text-2xl font-bold text-blue-900">{DummyDataService.billingRecords.filter(b => b.paymentStatus === 'Paid').length}</p>
  //             </div>
  //             <CheckCircle className="h-8 w-8 text-blue-600" />
  //           </div>
  //         </div>
  //         <div className="bg-yellow-50 p-4 rounded-lg">
  //           <div className="flex items-center justify-between">
  //             <div>
  //               <p className="text-sm font-medium text-yellow-700">Pending</p>
  //               <p className="text-2xl font-bold text-yellow-900">{DummyDataService.billingRecords.filter(b => b.paymentStatus === 'Pending').length}</p>
  //             </div>
  //             <Clock className="h-8 w-8 text-yellow-600" />
  //           </div>
  //         </div>
  //         <div className="bg-red-50 p-4 rounded-lg">
  //           <div className="flex items-center justify-between">
  //             <div>
  //               <p className="text-sm font-medium text-red-700">Overdue</p>
  //               <p className="text-2xl font-bold text-red-900">{DummyDataService.billingRecords.filter(b => b.paymentStatus === 'Overdue').length}</p>
  //             </div>
  //             <AlertTriangle className="h-8 w-8 text-red-600" />
  //           </div>
  //         </div>
  //       </div>
        
  //       <div className="space-y-4">
  //         {billingRecords.map((bill) => {
  //           const patient = DummyDataService.patients.find(p => p.id === bill.patientId);
  //           return (
  //             <div key={bill.id} className="border border-gray-200 rounded-lg p-4">
  //               <div className="flex items-center justify-between mb-2">
  //                 <div className="flex items-center space-x-3">
  //                   <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
  //                     <IndianRupee className="h-5 w-5 text-green-600" />
  //                   </div>
  //                   <div>
  //                     <h3 className="font-medium text-gray-900">{patient?.name || 'Unknown Patient'}</h3>
  //                     <p className="text-sm text-gray-600">Invoice #{bill.invoiceNumber} • {bill.invoiceDate}</p>
  //                   </div>
  //                 </div>
  //                 <div className="text-right">
  //                   <p className="font-medium text-gray-900">₹{bill.totalAmount}</p>
  //                   <span className={`px-2 py-1 rounded-full text-xs font-medium ${
  //                     bill.paymentStatus === 'Paid' ? 'bg-green-100 text-green-800' :
  //                     bill.paymentStatus === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
  //                     'bg-red-100 text-red-800'
  //                   }`}>
  //                     {bill.paymentStatus}
  //                   </span>
  //                 </div>
  //               </div>
  //               <div className="flex items-center justify-between text-sm text-gray-600">
  //                 <span>Service: {bill.serviceType}</span>
  //                 <div className="flex space-x-2">
  //                   <button className="text-indigo-600 hover:text-indigo-700 font-medium">View</button>
  //                   <button className="text-green-600 hover:text-green-700 font-medium">Print</button>
  //                 </div>
  //               </div>
  //             </div>
  //           );
  //         })}
  //       </div>
  //     </div>
  //   );
  // };

  // Teleconsultation Module
  // const renderTeleconsultation = () => {
  //   const teleconsults = DummyDataService.teleconsultations.slice(0, 5);
  //   return (
  //     <div className="bg-white rounded-xl shadow p-6">
  //       <div className="flex items-center justify-between mb-6">
  //         <h2 className="text-xl font-semibold text-gray-900">Teleconsultation</h2>
  //         <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center">
  //           <Plus className="h-4 w-4 mr-2" />
  //           Schedule Session
  //         </button>
  //       </div>
        
  //       <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
  //         <div className="bg-blue-50 p-4 rounded-lg">
  //           <p className="text-sm font-medium text-blue-700">Today's Sessions</p>
  //           <p className="text-2xl font-bold text-blue-900">{teleconsults.filter(t => t.status === 'Scheduled').length}</p>
  //         </div>
  //         <div className="bg-green-50 p-4 rounded-lg">
  //           <p className="text-sm font-medium text-green-700">Completed</p>
  //           <p className="text-2xl font-bold text-green-900">{teleconsults.filter(t => t.status === 'Completed').length}</p>
  //         </div>
  //         <div className="bg-purple-50 p-4 rounded-lg">
  //           <p className="text-sm font-medium text-purple-700">Total Revenue</p>
  //           <p className="text-2xl font-bold text-purple-900">₹{(teleconsults.length * 500).toLocaleString()}</p>
  //         </div>
  //       </div>
        
  //       <div className="space-y-4">
  //         {teleconsults.map((consult) => {
  //           const patient = DummyDataService.patients.find(p => p.id === consult.patientId);
  //           return (
  //             <div key={consult.id} className="border border-gray-200 rounded-lg p-4">
  //               <div className="flex items-center justify-between">
  //                 <div className="flex items-center space-x-3">
  //                   <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
  //                     <MessageSquare className="h-5 w-5 text-blue-600" />
  //                   </div>
  //                   <div>
  //                     <h3 className="font-medium text-gray-900">{patient?.name}</h3>
  //                     <p className="text-sm text-gray-600">{consult.scheduledTime} • {consult.platform}</p>
  //                   </div>
  //                 </div>
  //                 <div className="flex items-center space-x-2">
  //                   <span className={`px-2 py-1 rounded-full text-xs font-medium ${
  //                     consult.status === 'Completed' ? 'bg-green-100 text-green-800' :
  //                     consult.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
  //                     'bg-yellow-100 text-yellow-800'
  //                   }`}>
  //                     {consult.status}
  //                   </span>
  //                   <button className="text-indigo-600 hover:text-indigo-700 text-sm font-medium">
  //                     {consult.status === 'Scheduled' ? 'Join' : 'View'}
  //                   </button>
  //                 </div>
  //               </div>
  //             </div>
  //           );
  //         })}
  //       </div>
  //     </div>
  //   );
  // };

  // // Referrals Module
  // const renderReferrals = () => (
  //   <div className="bg-white rounded-xl shadow p-6">
  //     <div className="flex items-center justify-between mb-6">
  //       <h2 className="text-xl font-semibold text-gray-900">Referral Management</h2>
  //       <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center">
  //         <Plus className="h-4 w-4 mr-2" />
  //         New Referral
  //       </button>
  //     </div>
      
  //     <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
  //       <div className="bg-blue-50 p-4 rounded-lg">
  //         <p className="text-sm font-medium text-blue-700">Total Referrals</p>
  //         <p className="text-2xl font-bold text-blue-900">45</p>
  //       </div>
  //       <div className="bg-yellow-50 p-4 rounded-lg">
  //         <p className="text-sm font-medium text-yellow-700">Pending</p>
  //         <p className="text-2xl font-bold text-yellow-900">12</p>
  //       </div>
  //       <div className="bg-green-50 p-4 rounded-lg">
  //         <p className="text-sm font-medium text-green-700">Completed</p>
  //         <p className="text-2xl font-bold text-green-900">33</p>
  //       </div>
  //     </div>
      
  //     <div className="text-center py-8 text-gray-500">
  //       <Users className="h-12 w-12 mx-auto mb-4 text-gray-300" />
  //       <p>Referral tracking system ready for implementation</p>
  //     </div>
  //   </div>
  // );

  // Ayushman Bharat Module
  const renderAyushmanBharat = () => (
    <div className="bg-white rounded-xl shadow p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Ayushman Bharat Integration</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-green-50 p-4 rounded-lg">
          <p className="text-sm font-medium text-green-700">Eligible Patients</p>
          <p className="text-2xl font-bold text-green-900">{DummyDataService.patients.filter(p => p.abhaId).length}</p>
        </div>
        <div className="bg-blue-50 p-4 rounded-lg">
          <p className="text-sm font-medium text-blue-700">Claims Processed</p>
          <p className="text-2xl font-bold text-blue-900">127</p>
        </div>
        <div className="bg-purple-50 p-4 rounded-lg">
          <p className="text-sm font-medium text-purple-700">Reimbursements</p>
          <p className="text-2xl font-bold text-purple-900">₹2,45,000</p>
        </div>
      </div>
      
      <div className="bg-green-50 p-6 rounded-lg">
        <div className="flex items-center mb-4">
          <Shield className="h-6 w-6 text-green-600 mr-2" />
          <h3 className="font-medium text-green-900">ABHA Integration Status</h3>
        </div>
        <p className="text-green-800">Clinic is successfully integrated with Ayushman Bharat Digital Mission</p>
      </div>
    </div>
  );

  // Compliance Module
  const renderCompliance = () => {
    const complianceData = DummyDataService.clinicCompliance;
    return (
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Regulatory Compliance</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h3 className="font-medium text-gray-900">License Status</h3>
            {complianceData.licenses.map((license, index) => (
              <div key={index} className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-900">{license.type}</h4>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    license.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {license.status}
                  </span>
                </div>
                <p className="text-sm text-gray-600">License No: {license.licenseNumber}</p>
                <p className="text-sm text-gray-600">Valid until: {license.validUntil}</p>
                <p className="text-sm text-gray-600">Renewal due: {license.renewalDue}</p>
              </div>
            ))}
          </div>
          
          <div className="space-y-4">
            <h3 className="font-medium text-gray-900">Certifications</h3>
            {complianceData.certifications.map((cert, index) => (
              <div key={index} className="bg-blue-50 p-4 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-blue-900">{cert.type}</h4>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    cert.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {cert.status}
                  </span>
                </div>
                <p className="text-sm text-blue-800">Certified by: {cert.certifiedBy}</p>
                <p className="text-sm text-blue-600">Valid until: {cert.validUntil}</p>
                <p className="text-sm text-blue-600">Valid until: {cert.validUntil}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // Settings Module
  const renderSettings = () => (
    <div className="bg-white rounded-xl shadow p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Clinic Settings</h2>
      
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h3 className="font-medium text-gray-900">Clinic Information</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700">Clinic Name</label>
                <input type="text" defaultValue="MedMeeasy Clinic" className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Contact Number</label>
                <input type="text" defaultValue="+91 9876543210" className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <input type="email" defaultValue="info@medmeeasy.com" className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2" />
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="font-medium text-gray-900">System Preferences</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Auto-backup</span>
                <input type="checkbox" defaultChecked className="rounded" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">SMS Notifications</span>
                <input type="checkbox" defaultChecked className="rounded" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Email Reports</span>
                <input type="checkbox" defaultChecked className="rounded" />
              </div>
            </div>
          </div>
        </div>
        <div className="flex space-x-4">
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">Save Changes</button>
          <button className="border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50">Cancel</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {renderModuleContent()}
    </div>
  );
};

export default ClinicAdmin;