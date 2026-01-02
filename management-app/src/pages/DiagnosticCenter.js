import React, { useState, useEffect } from 'react';
import DummyDataService from '../utils/DummyDataService';
import { 
  FlaskConical, Calendar, FileText, BarChart3, Settings, 
  Microscope, Activity, Receipt, MessageSquare, 
  Users, Shield, Search, Truck, Clipboard,
  CheckCircle2, AlertTriangle, Beaker, FilePlus2,
  UserCheck, IndianRupee, Building2, Scan, HeartPulse,
  SquareCode, Droplets, FileBarChart2, Phone, Edit, Eye, Plus,
  Clock, Play, CheckCircle, UserPlus, Heart, Download, Send, CreditCard
} from 'lucide-react';
import { useParams } from 'react-router-dom';


import SampleList from "../diagnostic/samples/pages/SampleList";
import ReportList from '../diagnostic/reports/pages/ReportList';
import TestRequestList from "../diagnostic/testrequest/pages/TestRequestList";
import ViewTestRequestModal from "../diagnostic/testrequest/components/ViewTestRequestModal";
import EditTestRequestModal from "../diagnostic/testrequest/components/EditTestRequestModal";

import EquipmentManagementPage from "../diagnostic/equipment/pages/EquipmentManagementPage";

// Home Collection
import HomeCollectionPage from "../diagnostic/homecollection/pages/HomeCollectionPage";

import QualityControlPage from "../diagnostic/qualitycontrol/pages/QualityControlPage";

import PatientRecordsPage from "../diagnostic/patient/pages/PatientRecordsPage";

import InvoiceList from "../diagnostic/billing/pages/InvoiceList";

import AnalyticsDashboard from "../diagnostic/analytics/pages/AnalyticsDashboard";

import DiagnosticDashboard from "../diagnostic/dashboard/pages/DiagnosticDashboard";

import DiagnosticIncomingReferrals from "../diagnostic/referral/pages/DiagnosticIncomingReferrals";







const DiagnosticCenter = ({ user }) => {
  const { moduleId } = useParams();
  const [activeModule, setActiveModule] = useState('dashboard');
  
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
  return <DiagnosticDashboard />;
      case 'test-requests':
  return <TestRequestList />;
     case "patients":
  return <PatientRecordsPage />;

       case "samples":
    return <SampleList />; 
      case 'reports':
        return <ReportList />;
       case "equipment":
    return <EquipmentManagementPage />;
     case "quality-control":
  return <QualityControlPage />;

      case 'billing':
        return <InvoiceList />;
       case "home-collection":
    return <HomeCollectionPage />;
      case 'referrals':
  return <DiagnosticIncomingReferrals />;

      case 'nabl-compliance':
        return renderNABLCompliance();
      case "analytics":
  return <AnalyticsDashboard />;

      case 'settings':
        return renderSettings();
      default:
        return <DiagnosticDashboard />;
    }
  };

  // Get dashboard stats from DummyDataService
  const dashboardStats = DummyDataService.getDashboardStats();
  
  const stats = [
    { title: 'Test Requests Today', value: DummyDataService.diagnosticTests.length.toString(), icon: FlaskConical, color: 'bg-teal-500' },
    { title: 'Pending Reports', value: dashboardStats.pendingReports.toString(), icon: FileText, color: 'bg-amber-500' },
    { title: 'Lab Tests Total', value: DummyDataService.labTests.length.toString(), icon: Droplets, color: 'bg-blue-500' },
    { title: 'Revenue (₹)', value: (dashboardStats.revenue.today / 1000).toFixed(0) + 'K', icon: IndianRupee, color: 'bg-green-500' }
  ];

  const pendingTests = DummyDataService.diagnosticTests.slice(0, 5).map(test => ({
    patient: test.patientName,
    test: test.testName,
    doctor: DummyDataService.doctors.find(d => d.id === test.doctorId)?.name || 'Dr. Unknown',
    priority: test.priority,
    time: test.scheduledTime
  }));

  const recentReports = DummyDataService.labTests.slice(0, 4).map(test => ({
    patient: test.patientName,
    test: test.testName,
    status: test.status === 'completed' ? 'Completed' : test.status === 'abnormal' ? 'Abnormal Result' : 'In Progress',
    time: test.reportDate ? new Date(test.reportDate).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) : 'Processing'
  }));
  
  // Quality control statistics from DummyDataService
  const qualityMetrics = DummyDataService.qualityMetrics;
  const qualityStats = [
    { parameter: 'Sample Rejection Rate', value: qualityMetrics.sampleRejectionRate, status: 'Within Limit' },
    { parameter: 'Result Accuracy', value: qualityMetrics.resultAccuracy, status: 'Excellent' },
    { parameter: 'TAT Compliance', value: qualityMetrics.tatCompliance, status: 'Good' },
    { parameter: 'External QC Pass Rate', value: qualityMetrics.externalQcPassRate, status: 'Excellent' }
  ];
  
  // Most performed tests from DummyDataService
  const testCounts = {};
  DummyDataService.diagnosticTests.forEach(test => {
    testCounts[test.testName] = (testCounts[test.testName] || 0) + 1;
  });
  
  const topTests = Object.entries(testCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, count]) => ({
      name,
      count,
      revenue: `₹${(count * 400).toLocaleString('en-IN')}`
    }));

  // Dashboard Module
  // const renderDashboard = () => (
  //   <div className="space-y-6">
  //     <div className="bg-white rounded-xl shadow p-6">
  //       <div className="flex items-center justify-between mb-6">
  //         <h2 className="text-xl font-semibold text-gray-900">Diagnostic Center Overview</h2>
  //         <div className="flex items-center bg-teal-50 px-3 py-1 rounded-lg">
  //           <Shield className="h-4 w-4 text-teal-600 mr-2" />
  //           <span className="text-sm font-medium text-teal-700">NABL Accredited</span>
  //         </div>
  //       </div>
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
  //       {/* Today's Test Requests */}
  //       <div className="bg-white rounded-xl shadow p-6">
  //         <div className="flex items-center justify-between mb-4">
  //           <h3 className="text-lg font-semibold text-gray-900">Pending Test Requests</h3>
  //           <div className="flex items-center">
  //             <button className="flex items-center bg-teal-50 hover:bg-teal-100 text-teal-700 px-3 py-1 rounded-lg text-sm font-medium transition-colors">
  //               <CheckCircle2 className="h-4 w-4 mr-1" />
  //               Process All
  //             </button>
  //           </div>
  //         </div>
  //         <div className="overflow-x-auto">
  //           <table className="min-w-full divide-y divide-gray-200">
  //             <thead>
  //               <tr>
  //                 <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Patient</th>
  //                 <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Test</th>
  //                 <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Referring Doctor</th>
  //                 <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Priority</th>
  //                 <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
  //               </tr>
  //             </thead>
  //             <tbody className="bg-white divide-y divide-gray-200">
  //               {pendingTests.map((test, index) => (
  //                 <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
  //                   <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">{test.patient}</td>
  //                   <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600">{test.test}</td>
  //                   <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600">{test.doctor}</td>
  //                   <td className="px-4 py-3 whitespace-nowrap">
  //                     <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
  //                       test.priority === 'High' ? 'bg-yellow-100 text-yellow-800' :
  //                       test.priority === 'Urgent' ? 'bg-red-100 text-red-800' :
  //                       'bg-green-100 text-green-800'
  //                     }`}>
  //                       {test.priority}
  //                     </span>
  //                   </td>
  //                   <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600">{test.time}</td>
  //                 </tr>
  //               ))}
  //             </tbody>
  //           </table>
  //         </div>
  //       </div>

  //       {/* Recent Reports */}
  //       <div className="bg-white rounded-xl shadow p-6">
  //         <div className="flex items-center justify-between mb-4">
  //           <h3 className="text-lg font-semibold text-gray-900">Recent Reports</h3>
  //           <a href="#" className="text-teal-600 hover:text-teal-700 text-sm font-medium">View All</a>
  //         </div>
  //         <div className="space-y-4">
  //           {recentReports.map((report, index) => (
  //             <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
  //               <div>
  //                 <h4 className="font-medium text-gray-900">{report.patient}</h4>
  //                 <div className="flex items-center text-sm text-gray-600">
  //                   <Microscope className="h-3 w-3 mr-1" />
  //                   <span>{report.test}</span>
  //                 </div>
  //               </div>
  //               <div className="flex flex-col items-end">
  //                 <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
  //                   report.status === 'Abnormal Result' ? 'bg-orange-100 text-orange-800' : 'bg-green-100 text-green-800'
  //                 }`}>
  //                   {report.status}
  //                 </span>
  //                 <span className="text-xs text-gray-500 mt-1">{report.time}</span>
  //               </div>
  //             </div>
  //           ))}
  //         </div>
  //       </div>
  //     </div>

  //     <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
  //       {/* Quality Metrics */}
  //       <div className="bg-white rounded-xl shadow p-6">
  //         <div className="flex items-center justify-between mb-4">
  //           <h3 className="text-lg font-semibold text-gray-900">Quality Metrics</h3>
  //           <div className="flex items-center bg-blue-50 px-3 py-1 rounded-lg">
  //             <Shield className="h-4 w-4 text-blue-600 mr-1" />
  //             <span className="text-xs font-medium text-blue-700">NABL Standards</span>
  //           </div>
  //         </div>
  //         <div className="space-y-4">
  //           {qualityStats.map((stat, index) => (
  //             <div key={index} className="flex items-center justify-between">
  //               <div className="flex items-center">
  //                 <div className={`p-2 rounded-lg ${
  //                   stat.status === 'Excellent' ? 'bg-green-100' :
  //                   stat.status === 'Good' ? 'bg-blue-100' :
  //                   'bg-yellow-100'
  //                 }`}>
  //                   <ActivityIcon className={`h-4 w-4 ${
  //                     stat.status === 'Excellent' ? 'text-green-600' :
  //                     stat.status === 'Good' ? 'text-blue-600' :
  //                     'text-yellow-600'
  //                   }`} />
  //                 </div>
  //                 <span className="ml-3 text-sm font-medium text-gray-900">{stat.parameter}</span>
  //               </div>
  //               <div className="text-right">
  //                 <p className="text-sm font-bold text-gray-900">{stat.value}</p>
  //                 <p className="text-xs text-gray-600">{stat.status}</p>
  //               </div>
  //             </div>
  //           ))}
  //         </div>
  //       </div>

  //       {/* Top Tests */}
  //       <div className="bg-white rounded-xl shadow p-6">
  //         <div className="flex items-center justify-between mb-4">
  //           <h3 className="text-lg font-semibold text-gray-900">Most Performed Tests</h3>
  //           <a href="#" className="text-teal-600 hover:text-teal-700 text-sm font-medium">Full Analytics</a>
  //         </div>
  //         <div className="space-y-4">
  //           {topTests.map((test, index) => (
  //             <div key={index} className="flex items-center justify-between">
  //               <div>
  //                 <h4 className="font-medium text-gray-900">{test.name}</h4>
  //                 <p className="text-sm text-gray-600">{test.count} tests</p>
  //               </div>
  //               <div className="text-right">
  //                 <p className="text-sm font-bold text-gray-900">{test.revenue}</p>
  //                 <div className="w-24 bg-gray-200 h-1.5 rounded-full mt-1">
  //                   <div 
  //                     className="bg-teal-500 h-1.5 rounded-full" 
  //                     style={{ width: `${(test.count / topTests[0].count) * 100}%` }}
  //                   ></div>
  //                 </div>
  //               </div>
  //             </div>
  //           ))}
  //         </div>
  //       </div>
  //     </div>
  //   </div>
  // );

  // Test Requests Module
  // const renderTestRequests = () => (
  //   <div className="space-y-6">
  //     <div className="bg-white rounded-xl shadow p-6">
  //       <div className="flex items-center justify-between mb-6">
  //         <h2 className="text-xl font-semibold text-gray-900">Test Request Management</h2>
  //         <button className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 flex items-center">
  //           <Plus className="h-4 w-4 mr-2" />
  //           New Test Request
  //         </button>
  //       </div>
        
  //       <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
  //         <div className="bg-orange-50 p-4 rounded-lg">
  //           <div className="flex items-center">
  //             <Clock className="h-5 w-5 text-orange-600 mr-2" />
  //             <div>
  //               <p className="text-sm text-orange-600">Pending</p>
  //               <p className="text-2xl font-bold text-orange-800">{DummyDataService.diagnosticTests.filter(t => t.status === 'pending').length}</p>
  //             </div>
  //           </div>
  //         </div>
  //         <div className="bg-blue-50 p-4 rounded-lg">
  //           <div className="flex items-center">
  //             <Play className="h-5 w-5 text-blue-600 mr-2" />
  //             <div>
  //               <p className="text-sm text-blue-600">In Progress</p>
  //               <p className="text-2xl font-bold text-blue-800">{DummyDataService.diagnosticTests.filter(t => t.status === 'processing').length}</p>
  //             </div>
  //           </div>
  //         </div>
  //         <div className="bg-green-50 p-4 rounded-lg">
  //           <div className="flex items-center">
  //             <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
  //             <div>
  //               <p className="text-sm text-green-600">Completed</p>
  //               <p className="text-2xl font-bold text-green-800">{DummyDataService.diagnosticTests.filter(t => t.status === 'completed').length}</p>
  //             </div>
  //           </div>
  //         </div>
  //         <div className="bg-purple-50 p-4 rounded-lg">
  //           <div className="flex items-center">
  //             <AlertTriangle className="h-5 w-5 text-purple-600 mr-2" />
  //             <div>
  //               <p className="text-sm text-purple-600">Urgent</p>
  //               <p className="text-2xl font-bold text-purple-800">{DummyDataService.diagnosticTests.filter(t => t.priority === 'urgent').length}</p>
  //             </div>
  //           </div>
  //         </div>
  //       </div>

  //       <div className="overflow-x-auto">
  //         <table className="w-full table-auto">
  //           <thead>
  //             <tr className="bg-gray-50">
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Test ID</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Patient</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Test Name</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Priority</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Status</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Scheduled</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Actions</th>
  //             </tr>
  //           </thead>
  //           <tbody className="divide-y divide-gray-200">
  //             {DummyDataService.diagnosticTests.slice(0, 10).map((test) => (
  //               <tr key={test.id} className="hover:bg-gray-50">
  //                 <td className="px-4 py-3 text-sm font-medium text-gray-900">{test.id}</td>
  //                 <td className="px-4 py-3 text-sm text-gray-700">{test.patientName}</td>
  //                 <td className="px-4 py-3 text-sm text-gray-700">{test.testName}</td>
  //                 <td className="px-4 py-3">
  //                   <span className={`px-2 py-1 text-xs font-medium rounded-full ${
  //                     test.priority === 'urgent' ? 'bg-red-100 text-red-800' :
  //                     test.priority === 'high' ? 'bg-orange-100 text-orange-800' :
  //                     'bg-green-100 text-green-800'
  //                   }`}>
  //                     {test.priority}
  //                   </span>
  //                 </td>
  //                 <td className="px-4 py-3">
  //                   <span className={`px-2 py-1 text-xs font-medium rounded-full ${
  //                     test.status === 'completed' ? 'bg-green-100 text-green-800' :
  //                     test.status === 'processing' ? 'bg-blue-100 text-blue-800' :
  //                     'bg-gray-100 text-gray-800'
  //                   }`}>
  //                     {test.status}
  //                   </span>
  //                 </td>
  //                 <td className="px-4 py-3 text-sm text-gray-700">{test.scheduledTime}</td>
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
  // const renderPatients = () => (
  //   <div className="space-y-6">
  //     <div className="bg-white rounded-xl shadow p-6">
  //       <div className="flex items-center justify-between mb-6">
  //         <h2 className="text-xl font-semibold text-gray-900">Patient Records</h2>
  //         <div className="flex space-x-3">
  //           <div className="relative">
  //             <Search className="h-4 w-4 absolute left-3 top-3 text-gray-400" />
  //             <input
  //               type="text"
  //               placeholder="Search patients..."
  //               className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
  //             />
  //           </div>
  //           <button className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 flex items-center">
  //             <UserPlus className="h-4 w-4 mr-2" />
  //             Add Patient
  //           </button>
  //         </div>
  //       </div>

  //       <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
  //         <div className="bg-blue-50 p-4 rounded-lg">
  //           <div className="flex items-center">
  //             <Users className="h-5 w-5 text-blue-600 mr-2" />
  //             <div>
  //               <p className="text-sm text-blue-600">Total Patients</p>
  //               <p className="text-2xl font-bold text-blue-800">{DummyDataService.patients.length}</p>
  //             </div>
  //           </div>
  //         </div>
  //         <div className="bg-green-50 p-4 rounded-lg">
  //           <div className="flex items-center">
  //             <Calendar className="h-5 w-5 text-green-600 mr-2" />
  //             <div>
  //               <p className="text-sm text-green-600">Today's Tests</p>
  //               <p className="text-2xl font-bold text-green-800">{DummyDataService.diagnosticTests.filter(t => t.appointmentTime && (t.appointmentTime.includes('AM') || t.appointmentTime.includes('PM'))).length}</p>
  //             </div>
  //           </div>
  //         </div>
  //         <div className="bg-yellow-50 p-4 rounded-lg">
  //           <div className="flex items-center">
  //             <FileText className="h-5 w-5 text-yellow-600 mr-2" />
  //             <div>
  //               <p className="text-sm text-yellow-600">Pending Reports</p>
  //               <p className="text-2xl font-bold text-yellow-800">{DummyDataService.labTests.filter(t => t.status === 'Sample Collected').length}</p>
  //             </div>
  //           </div>
  //         </div>
  //         <div className="bg-purple-50 p-4 rounded-lg">
  //           <div className="flex items-center">
  //             <Heart className="h-5 w-5 text-purple-600 mr-2" />
  //             <div>
  //               <p className="text-sm text-purple-600">Critical Cases</p>
  //               <p className="text-2xl font-bold text-purple-800">{DummyDataService.patients.filter(p => p.medicalHistory && p.medicalHistory.some(h => h.includes('Critical'))).length}</p>
  //             </div>
  //           </div>
  //         </div>
  //       </div>

  //       <div className="overflow-x-auto">
  //         <table className="w-full table-auto">
  //           <thead>
  //             <tr className="bg-gray-50">
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Patient ID</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Name</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Age</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Phone</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Last Visit</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Tests Done</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Actions</th>
  //             </tr>
  //           </thead>
  //           <tbody className="divide-y divide-gray-200">
  //             {DummyDataService.patients.slice(0, 10).map((patient) => (
  //               <tr key={patient.id} className="hover:bg-gray-50">
  //                 <td className="px-4 py-3 text-sm font-medium text-gray-900">{patient.id}</td>
  //                 <td className="px-4 py-3">
  //                   <div className="flex items-center">
  //                     <div className="h-8 w-8 bg-teal-100 rounded-full flex items-center justify-center mr-3">
  //                       <span className="text-sm font-medium text-teal-600">
  //                         {patient.name.split(' ').map(n => n[0]).join('')}
  //                       </span>
  //                     </div>
  //                     <div>
  //                       <p className="text-sm font-medium text-gray-900">{patient.name}</p>
  //                       <p className="text-sm text-gray-500">{patient.gender}</p>
  //                     </div>
  //                   </div>
  //                 </td>
  //                 <td className="px-4 py-3 text-sm text-gray-700">{patient.age}</td>
  //                 <td className="px-4 py-3 text-sm text-gray-700">{patient.phone}</td>
  //                 <td className="px-4 py-3 text-sm text-gray-700">{patient.lastVisit}</td>
  //                 <td className="px-4 py-3 text-sm text-gray-700">
  //                   {DummyDataService.diagnosticTests.filter(t => t.patientName === patient.name).length}
  //                 </td>
  //                 <td className="px-4 py-3">
  //                   <div className="flex space-x-2">
  //                     <button className="text-blue-600 hover:text-blue-800">
  //                       <Eye className="h-4 w-4" />
  //                     </button>
  //                     <button className="text-green-600 hover:text-green-800">
  //                       <FileText className="h-4 w-4" />
  //                     </button>
  //                     <button className="text-gray-600 hover:text-gray-800">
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

  // Sample Collection Module
  // const renderSamples = () => (
  //   <div className="space-y-6">
  //     <div className="bg-white rounded-xl shadow p-6">
  //       <div className="flex items-center justify-between mb-6">
  //         <h2 className="text-xl font-semibold text-gray-900">Sample Management</h2>
  //         <button className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 flex items-center">
  //           <Droplets className="h-4 w-4 mr-2" />
  //           Register Sample
  //         </button>
  //       </div>

  //       <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
  //         <div className="bg-blue-50 p-4 rounded-lg">
  //           <div className="flex items-center">
  //             <FlaskConical className="h-5 w-5 text-blue-600 mr-2" />
  //             <div>
  //               <p className="text-sm text-blue-600">Collected Today</p>
  //               <p className="text-2xl font-bold text-blue-800">{DummyDataService.labTests.filter(t => t.sampleCollected).length}</p>
  //             </div>
  //           </div>
  //         </div>
  //         <div className="bg-yellow-50 p-4 rounded-lg">
  //           <div className="flex items-center">
  //             <Clock className="h-5 w-5 text-yellow-600 mr-2" />
  //             <div>
  //               <p className="text-sm text-yellow-600">Processing</p>
  //               <p className="text-2xl font-bold text-yellow-800">{DummyDataService.labTests.filter(t => t.status === 'processing').length}</p>
  //             </div>
  //           </div>
  //         </div>
  //         <div className="bg-red-50 p-4 rounded-lg">
  //           <div className="flex items-center">
  //             <AlertTriangle className="h-5 w-5 text-red-600 mr-2" />
  //             <div>
  //               <p className="text-sm text-red-600">Rejected</p>
  //               <p className="text-2xl font-bold text-red-800">3</p>
  //             </div>
  //           </div>
  //         </div>
  //         <div className="bg-green-50 p-4 rounded-lg">
  //           <div className="flex items-center">
  //             <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
  //             <div>
  //               <p className="text-sm text-green-600">Completed</p>
  //               <p className="text-2xl font-bold text-green-800">{DummyDataService.labTests.filter(t => t.status === 'completed').length}</p>
  //             </div>
  //           </div>
  //         </div>
  //       </div>

  //       <div className="bg-gray-50 p-4 rounded-lg mb-6">
  //         <div className="flex items-center justify-between">
  //           <div className="flex items-center space-x-4">
  //             <div className="flex items-center">
  //               <Droplets className="h-5 w-5 text-blue-600 mr-2" />
  //               <span className="text-sm font-medium text-gray-700">Sample Types:</span>
  //             </div>
  //             <div className="flex space-x-4">
  //               <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs">Blood (45)</span>
  //               <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs">Urine (23)</span>
  //               <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">Stool (8)</span>
  //               <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">Sputum (5)</span>
  //             </div>
  //           </div>
  //         </div>
  //       </div>

  //       <div className="overflow-x-auto">
  //         <table className="w-full table-auto">
  //           <thead>
  //             <tr className="bg-gray-50">
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Sample ID</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Patient</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Test</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Type</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Collection Time</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Status</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Actions</th>
  //             </tr>
  //           </thead>
  //           <tbody className="divide-y divide-gray-200">
  //             {DummyDataService.labTests.slice(0, 10).map((test) => (
  //               <tr key={test.id} className="hover:bg-gray-50">
  //                 <td className="px-4 py-3 text-sm font-medium text-gray-900">{test.id}</td>
  //                 <td className="px-4 py-3 text-sm text-gray-700">{test.patientName}</td>
  //                 <td className="px-4 py-3 text-sm text-gray-700">{test.testName}</td>
  //                 <td className="px-4 py-3 text-sm text-gray-700">{test.sampleType || 'Blood'}</td>
  //                 <td className="px-4 py-3 text-sm text-gray-700">{test.collectionDate}</td>
  //                 <td className="px-4 py-3">
  //                   <span className={`px-2 py-1 text-xs font-medium rounded-full ${
  //                     test.status === 'completed' ? 'bg-green-100 text-green-800' :
  //                     test.status === 'processing' ? 'bg-blue-100 text-blue-800' :
  //                     'bg-gray-100 text-gray-800'
  //                   }`}>
  //                     {test.status}
  //                   </span>
  //                 </td>
  //                 <td className="px-4 py-3">
  //                   <div className="flex space-x-2">
  //                     <button className="text-blue-600 hover:text-blue-800">
  //                       <FlaskConical className="h-4 w-4" />
  //                     </button>
  //                     <button className="text-green-600 hover:text-green-800">
  //                       <Eye className="h-4 w-4" />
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

  // Reports Module
  // const renderReports = () => (
  //   <div className="space-y-6">
  //     <div className="bg-white rounded-xl shadow p-6">
  //       <div className="flex items-center justify-between mb-6">
  //         <h2 className="text-xl font-semibold text-gray-900">Report Generation</h2>
  //         <div className="flex space-x-3">
  //           <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center">
  //             <FileText className="h-4 w-4 mr-2" />
  //             Generate Report
  //           </button>
  //           <button className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 flex items-center">
  //             <Download className="h-4 w-4 mr-2" />
  //             Bulk Download
  //           </button>
  //         </div>
  //       </div>

  //       <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
  //         <div className="bg-blue-50 p-4 rounded-lg">
  //           <div className="flex items-center">
  //             <FileText className="h-5 w-5 text-blue-600 mr-2" />
  //             <div>
  //               <p className="text-sm text-blue-600">Reports Today</p>
  //               <p className="text-2xl font-bold text-blue-800">{DummyDataService.labTests.filter(t => t.reportDate).length}</p>
  //             </div>
  //           </div>
  //         </div>
  //         <div className="bg-green-50 p-4 rounded-lg">
  //           <div className="flex items-center">
  //             <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
  //             <div>
  //               <p className="text-sm text-green-600">Verified</p>
  //               <p className="text-2xl font-bold text-green-800">{DummyDataService.labTests.filter(t => t.status === 'completed').length}</p>
  //             </div>
  //           </div>
  //         </div>
  //         <div className="bg-yellow-50 p-4 rounded-lg">
  //           <div className="flex items-center">
  //             <Clock className="h-5 w-5 text-yellow-600 mr-2" />
  //             <div>
  //               <p className="text-sm text-yellow-600">Pending Review</p>
  //               <p className="text-2xl font-bold text-yellow-800">{DummyDataService.labTests.filter(t => t.status === 'pending').length}</p>
  //             </div>
  //           </div>
  //         </div>
  //         <div className="bg-red-50 p-4 rounded-lg">
  //           <div className="flex items-center">
  //             <AlertTriangle className="h-5 w-5 text-red-600 mr-2" />
  //             <div>
  //               <p className="text-sm text-red-600">Critical Values</p>
  //               <p className="text-2xl font-bold text-red-800">{DummyDataService.labTests.filter(t => t.status === 'abnormal').length}</p>
  //             </div>
  //           </div>
  //         </div>
  //       </div>

  //       <div className="bg-gradient-to-r from-teal-50 to-blue-50 p-4 rounded-lg mb-6">
  //         <div className="flex items-center justify-between">
  //           <div>
  //             <h3 className="text-lg font-semibold text-gray-800">Report Statistics</h3>
  //             <p className="text-sm text-gray-600">Average TAT: 2.4 hours | Quality Score: {DummyDataService.qualityMetrics.resultAccuracy}</p>
  //           </div>
  //           <div className="flex items-center space-x-4">
  //             <div className="text-center">
  //               <p className="text-2xl font-bold text-teal-600">98.5%</p>
  //               <p className="text-xs text-gray-600">On-time Delivery</p>
  //             </div>
  //             <div className="text-center">
  //               <p className="text-2xl font-bold text-blue-600">4.8/5</p>
  //               <p className="text-xs text-gray-600">Patient Rating</p>
  //             </div>
  //           </div>
  //         </div>
  //       </div>

  //       <div className="overflow-x-auto">
  //         <table className="w-full table-auto">
  //           <thead>
  //             <tr className="bg-gray-50">
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Report ID</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Patient</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Test</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Status</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Generated</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Verified By</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Actions</th>
  //             </tr>
  //           </thead>
  //           <tbody className="divide-y divide-gray-200">
  //             {DummyDataService.labTests.slice(0, 10).map((test) => (
  //               <tr key={test.id} className="hover:bg-gray-50">
  //                 <td className="px-4 py-3 text-sm font-medium text-gray-900">{test.id}</td>
  //                 <td className="px-4 py-3 text-sm text-gray-700">{test.patientName}</td>
  //                 <td className="px-4 py-3 text-sm text-gray-700">{test.testName}</td>
  //                 <td className="px-4 py-3">
  //                   <span className={`px-2 py-1 text-xs font-medium rounded-full ${
  //                     test.status === 'completed' ? 'bg-green-100 text-green-800' :
  //                     test.status === 'abnormal' ? 'bg-red-100 text-red-800' :
  //                     test.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
  //                     'bg-blue-100 text-blue-800'
  //                   }`}>
  //                     {test.status}
  //                   </span>
  //                 </td>
  //                 <td className="px-4 py-3 text-sm text-gray-700">{test.reportDate || 'Processing'}</td>
  //                 <td className="px-4 py-3 text-sm text-gray-700">{test.verifiedBy || 'Dr. Pathologist'}</td>
  //                 <td className="px-4 py-3">
  //                   <div className="flex space-x-2">
  //                     <button className="text-blue-600 hover:text-blue-800">
  //                       <Eye className="h-4 w-4" />
  //                     </button>
  //                     <button className="text-green-600 hover:text-green-800">
  //                       <Download className="h-4 w-4" />
  //                     </button>
  //                     <button className="text-purple-600 hover:text-purple-800">
  //                       <Send className="h-4 w-4" />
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

  // Equipment Module
  const renderEquipment = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Equipment Management</h2>
          <button className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 flex items-center">
            <Plus className="h-4 w-4 mr-2" />
            Add Equipment
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-green-50 p-4 rounded-lg">
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
              <div>
                <p className="text-sm text-green-600">Active Equipment</p>
                <p className="text-2xl font-bold text-green-800">{DummyDataService.equipment.filter(e => e.status === 'active').length}</p>
              </div>
            </div>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg">
            <div className="flex items-center">
              <Clock className="h-5 w-5 text-yellow-600 mr-2" />
              <div>
                <p className="text-sm text-yellow-600">Due for Calibration</p>
                <p className="text-2xl font-bold text-yellow-800">{DummyDataService.equipment.filter(e => e.calibrationDue).length}</p>
              </div>
            </div>
          </div>
          <div className="bg-red-50 p-4 rounded-lg">
            <div className="flex items-center">
              <AlertTriangle className="h-5 w-5 text-red-600 mr-2" />
              <div>
                <p className="text-sm text-red-600">Under Maintenance</p>
                <p className="text-2xl font-bold text-red-800">{DummyDataService.equipment.filter(e => e.status === 'maintenance').length}</p>
              </div>
            </div>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex items-center">
              <Settings className="h-5 w-5 text-blue-600 mr-2" />
              <div>
                <p className="text-sm text-blue-600">Total Equipment</p>
                <p className="text-2xl font-bold text-blue-800">{DummyDataService.equipment.length}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full table-auto">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Equipment ID</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Name</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Model</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Status</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Last Calibration</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Next Service</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {DummyDataService.equipment.map((equipment) => (
                <tr key={equipment.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{equipment.id}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{equipment.name}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{equipment.model}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      equipment.status === 'active' ? 'bg-green-100 text-green-800' :
                      equipment.status === 'maintenance' ? 'bg-red-100 text-red-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {equipment.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">{equipment.lastCalibration}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{equipment.nextService}</td>
                  <td className="px-4 py-3">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-800">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="text-green-600 hover:text-green-800">
                        <Settings className="h-4 w-4" />
                      </button>
                      <button className="text-gray-600 hover:text-gray-800">
                        <Edit className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  // Quality Control Module
  // const renderQualityControl = () => (
  //   <div className="bg-white rounded-xl shadow p-6">
  //     <h2 className="text-xl font-semibold text-gray-900 mb-6">Quality Control</h2>
  //     <p className="text-gray-600">Track quality control measures and protocols</p>
  //   </div>
  // );

  // Billing Module
  // const renderBilling = () => (
  //   <div className="space-y-6">
  //     <div className="bg-white rounded-xl shadow p-6">
  //       <div className="flex items-center justify-between mb-6">
  //         <h2 className="text-xl font-semibold text-gray-900">Billing Management</h2>
  //         <div className="flex space-x-3">
  //           <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center">
  //             <IndianRupee className="h-4 w-4 mr-2" />
  //             New Invoice
  //           </button>
  //           <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center">
  //             <FileText className="h-4 w-4 mr-2" />
  //             Financial Report
  //           </button>
  //         </div>
  //       </div>

  //       <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
  //         <div className="bg-green-50 p-4 rounded-lg">
  //           <div className="flex items-center">
  //             <IndianRupee className="h-5 w-5 text-green-600 mr-2" />
  //             <div>
  //               <p className="text-sm text-green-600">Today's Revenue</p>
  //               <p className="text-2xl font-bold text-green-800">₹{DummyDataService.getDashboardStats().revenue.today.toLocaleString('en-IN')}</p>
  //             </div>
  //           </div>
  //         </div>
  //         <div className="bg-blue-50 p-4 rounded-lg">
  //           <div className="flex items-center">
  //             <CreditCard className="h-5 w-5 text-blue-600 mr-2" />
  //             <div>
  //               <p className="text-sm text-blue-600">Pending Payments</p>
  //               <p className="text-2xl font-bold text-blue-800">₹{DummyDataService.billingRecords.filter(b => b.status === 'pending').reduce((sum, b) => sum + b.amount, 0).toLocaleString('en-IN')}</p>
  //             </div>
  //           </div>
  //         </div>
  //         <div className="bg-yellow-50 p-4 rounded-lg">
  //           <div className="flex items-center">
  //             <Clock className="h-5 w-5 text-yellow-600 mr-2" />
  //             <div>
  //               <p className="text-sm text-yellow-600">Outstanding</p>
  //               <p className="text-2xl font-bold text-yellow-800">{DummyDataService.billingRecords.filter(b => b.status === 'overdue').length}</p>
  //             </div>
  //           </div>
  //         </div>
  //         <div className="bg-purple-50 p-4 rounded-lg">
  //           <div className="flex items-center">
  //             <Shield className="h-5 w-5 text-purple-600 mr-2" />
  //             <div>
  //               <p className="text-sm text-purple-600">Insurance Claims</p>
  //               <p className="text-2xl font-bold text-purple-800">{DummyDataService.billingRecords.filter(b => b.paymentMethod === 'insurance').length}</p>
  //             </div>
  //           </div>
  //         </div>
  //       </div>

  //       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
  //         <div className="bg-gradient-to-r from-green-50 to-blue-50 p-4 rounded-lg">
  //           <h3 className="text-lg font-semibold text-gray-800 mb-2">Monthly Revenue Trend</h3>
  //           <div className="flex items-end space-x-2 h-20">
  //             {[65, 78, 82, 95, 88, 92].map((height, index) => (
  //               <div key={index} className="bg-teal-600 rounded-t" style={{height: `${height}%`, width: '20px'}}></div>
  //             ))}
  //           </div>
  //           <p className="text-sm text-gray-600 mt-2">15% increase from last month</p>
  //         </div>
          
  //         <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
  //           <h3 className="text-lg font-semibold text-gray-800 mb-2">Payment Methods</h3>
  //           <div className="space-y-2">
  //             <div className="flex justify-between items-center">
  //               <span className="text-sm text-gray-600">Cash</span>
  //               <span className="text-sm font-medium">45%</span>
  //             </div>
  //             <div className="flex justify-between items-center">
  //               <span className="text-sm text-gray-600">Card/UPI</span>
  //               <span className="text-sm font-medium">35%</span>
  //             </div>
  //             <div className="flex justify-between items-center">
  //               <span className="text-sm text-gray-600">Insurance</span>
  //               <span className="text-sm font-medium">20%</span>
  //             </div>
  //           </div>
  //         </div>
  //       </div>

  //       <div className="overflow-x-auto">
  //         <table className="w-full table-auto">
  //           <thead>
  //             <tr className="bg-gray-50">
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Invoice #</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Patient</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Date</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Amount</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Payment Method</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Status</th>
  //               <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Actions</th>
  //             </tr>
  //           </thead>
  //           <tbody className="divide-y divide-gray-200">
  //             {DummyDataService.billingRecords.slice(0, 10).map((bill) => (
  //               <tr key={bill.invoiceNumber} className="hover:bg-gray-50">
  //                 <td className="px-4 py-3 text-sm font-medium text-gray-900">{bill.invoiceNumber}</td>
  //                 <td className="px-4 py-3 text-sm text-gray-700">{bill.patientName}</td>
  //                 <td className="px-4 py-3 text-sm text-gray-700">{bill.date}</td>
  //                 <td className="px-4 py-3 text-sm font-medium text-gray-900">₹{bill.amount.toLocaleString('en-IN')}</td>
  //                 <td className="px-4 py-3 text-sm text-gray-700 capitalize">{bill.paymentMethod}</td>
  //                 <td className="px-4 py-3">
  //                   <span className={`px-2 py-1 text-xs font-medium rounded-full ${
  //                     bill.status === 'paid' ? 'bg-green-100 text-green-800' :
  //                     bill.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
  //                     'bg-red-100 text-red-800'
  //                   }`}>
  //                     {bill.status}
  //                   </span>
  //                 </td>
  //                 <td className="px-4 py-3">
  //                   <div className="flex space-x-2">
  //                     <button className="text-blue-600 hover:text-blue-800">
  //                       <Eye className="h-4 w-4" />
  //                     </button>
  //                     <button className="text-green-600 hover:text-green-800">
  //                       <Download className="h-4 w-4" />
  //                     </button>
  //                     <button className="text-purple-600 hover:text-purple-800">
  //                       <Send className="h-4 w-4" />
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

  // Home Collection Module
  // const renderHomeCollection = () => (
  //   <div className="bg-white rounded-xl shadow p-6">
  //     <h2 className="text-xl font-semibold text-gray-900 mb-6">Home Collection Services</h2>
  //     <p className="text-gray-600">Manage home sample collection appointments</p>
  //   </div>
  // );

  // // Referrals Module
  // const renderReferrals = () => (
  //   <div className="bg-white rounded-xl shadow p-6">
  //     <h2 className="text-xl font-semibold text-gray-900 mb-6">Doctor Referrals</h2>
  //     <p className="text-gray-600">Manage referring doctors and their commissions</p>
  //   </div>
  // );

  // NABL Compliance Module
  const renderNABLCompliance = () => (
    <div className="bg-white rounded-xl shadow p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">NABL Compliance</h2>
      <p className="text-gray-600">Track compliance with NABL accreditation standards</p>
    </div>
  );

  // Analytics Module
  // const renderAnalytics = () => (
  //   <div className="bg-white rounded-xl shadow p-6">
  //     <h2 className="text-xl font-semibold text-gray-900 mb-6">Analytics & Reports</h2>
  //     <p className="text-gray-600">View business performance and test statistics</p>
  //   </div>
  // );

  // Settings Module
  const renderSettings = () => (
    <div className="bg-white rounded-xl shadow p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Center Settings</h2>
      <p className="text-gray-600">Configure diagnostic center settings and preferences</p>
    </div>
  );

  const ActivityIcon = Activity;

  return (
    <div className="min-h-screen">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Diagnostic Center Dashboard</h1>
        <p className="text-sm text-gray-600">
          Manage your diagnostic services, test results, and patient records
        </p>
        
        {/* Indian Context Badge */}
        <div className="mt-2 flex items-center space-x-2">
          <div className="bg-orange-100 px-3 py-1 rounded-full">
            <span className="text-xs font-medium text-orange-800">ICMR Compliant</span>
          </div>
          <div className="bg-green-100 px-3 py-1 rounded-full">
            <span className="text-xs font-medium text-green-800">NABL Accredited</span>
          </div>
          <div className="bg-blue-100 px-3 py-1 rounded-full">
            <span className="text-xs font-medium text-blue-800">ABDM Integrated</span>
          </div>
        </div>
      </div>

      {/* Module Content */}
      {renderModuleContent()}
    </div>
  );
};

export default DiagnosticCenter;