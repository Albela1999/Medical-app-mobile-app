import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import DummyDataService from '../utils/DummyDataService';
import { 
  BarChart3, Users, Calendar, Building2, UserCheck, AlertTriangle, Shield, Bed, 
  DollarSign, Archive, Award, PieChart, UserPlus, CalendarPlus, ClipboardList, Bell,
  Stethoscope, HeartPulse, Scan, FlaskConical, Syringe, Activity, Brain, Baby, Heart,
  Building, Store, Clipboard, IndianRupee, CircleDollarSign, ClipboardCheck, HardHat, Search, Edit, Eye, Trash2,
  CheckCircle, Clock, Plus, FileText, AlertCircle
} from 'lucide-react';

import { useParams } from 'react-router-dom';

const HospitalManagement = ({ user }) => {
  const { isCompliantWith } = useAuth();
  const { moduleId } = useParams(); // Get moduleId from route params
  const [activeModule, setActiveModule] = useState('dashboard');
  
  // Set active module based on URL parameters
  React.useEffect(() => {
    if (moduleId) {
      setActiveModule(moduleId);
    } else {
      setActiveModule('dashboard');
    }
  }, [moduleId]);

  // Hospital modules definitions - now used only for module information, not navigation
  const hospitalModules = [
    { id: 'dashboard', title: 'Hospital Dashboard', icon: BarChart3, description: 'Real-time hospital overview and KPIs', color: 'blue' },
    // Patient Care
    { id: 'opd-management', title: 'OPD Management', icon: Stethoscope, description: 'Outpatient department operations', color: 'green' },
    { id: 'ipd-management', title: 'IPD Management', icon: Bed, description: 'Inpatient admissions and care', color: 'teal' },
    { id: 'patient-registry', title: 'Patient Registry', icon: Users, description: 'Centralized patient information system', color: 'cyan' },
    { id: 'appointment-scheduling', title: 'Appointments', icon: Calendar, description: 'OPD appointments, specialist consultations', color: 'pink' },
    // Clinical Services
    { id: 'emergency-management', title: 'Emergency & Trauma', icon: HeartPulse, description: 'Emergency department and trauma care', color: 'red' },
    { id: 'diagnostics', title: 'Diagnostics & Radiology', icon: Scan, description: 'Imaging and diagnostic services', color: 'indigo' },
    { id: 'laboratory', title: 'Laboratory Services', icon: FlaskConical, description: 'Clinical lab tests and reports', color: 'purple' },
    { id: 'operation-theatres', title: 'Operation Theatres', icon: Syringe, description: 'Surgery scheduling and OT management', color: 'amber' },
    { id: 'icu-management', title: 'ICU Management', icon: Activity, description: 'Intensive care unit operations', color: 'rose' },
    // Specialties
    { id: 'specialties', title: 'Specialties', icon: Brain, description: 'Multiple specialty departments', color: 'fuchsia' },
    { id: 'mother-child', title: 'Mother & Child', icon: Baby, description: 'Obstetrics, gynecology and pediatrics', color: 'pink' },
    // Administration
    { id: 'staff-management', title: 'Staff Management', icon: UserCheck, description: 'Doctor, nurse, and staff scheduling', color: 'violet' },
    { id: 'multi-location', title: 'Multi-Location Control', icon: Building, description: 'Managing multiple hospital branches', color: 'slate' },
    { id: 'pharmacy-inventory', title: 'Pharmacy & Inventory', icon: Store, description: 'Medication and supplies management', color: 'orange' },
    { id: 'medical-records', title: 'Medical Records', icon: Clipboard, description: 'Electronic medical records system', color: 'emerald' },
    // Finance
    { id: 'billing-insurance', title: 'Billing & Insurance', icon: IndianRupee, description: 'Patient billing and insurance claims', color: 'green' },
    { id: 'ayushman-bharat', title: 'Ayushman Bharat', icon: CircleDollarSign, description: 'Government health scheme integration', color: 'yellow' },
    { id: 'financial-management', title: 'Financial Management', icon: DollarSign, description: 'Revenue cycle management', color: 'lime' },
    // Compliance & Quality
    { id: 'nabh-compliance', title: 'NABH Compliance', icon: Shield, description: 'National accreditation standards', color: 'blue' },
    { id: 'quality-accreditation', title: 'Quality & Accreditation', icon: ClipboardCheck, description: 'Quality assurance and metrics', color: 'emerald' },
    { id: 'facility-management', title: 'Facility Management', icon: HardHat, description: 'Infrastructure and maintenance', color: 'amber' },
    { id: 'analytics-reports', title: 'Analytics & Reports', icon: PieChart, description: 'Performance analytics, custom reports', color: 'cyan' },
  ];

  const getModuleColor = (color) => {
    const colors = {
      blue: 'from-blue-500 to-blue-600',
      green: 'from-green-500 to-green-600',
      purple: 'from-purple-500 to-purple-600',
      indigo: 'from-indigo-500 to-indigo-600',
      yellow: 'from-yellow-500 to-yellow-600',
      orange: 'from-orange-500 to-orange-600',
      teal: 'from-teal-500 to-teal-600',
      pink: 'from-pink-500 to-pink-600',
      red: 'from-red-500 to-red-600',
      emerald: 'from-emerald-500 to-emerald-600',
      cyan: 'from-cyan-500 to-cyan-600'
    };
    
    return colors[color] || colors.blue;
  };

  const dashboardStats = DummyDataService.getDashboardStats();

  // Module content renderer
  const renderModuleContent = () => {
    switch(activeModule) {
      case 'dashboard':
        return renderDashboard();
      case 'patient-registry':
        return renderPatientRegistry();
      case 'appointment-scheduling':
        return renderAppointmentScheduling();
      case 'opd-management':
        return renderOPDManagement();
      case 'ipd-management':
        return renderIPDManagement();
      case 'emergency-management':
        return renderEmergencyManagement();
      case 'operation-theatres':
        return renderOperationTheatres();
      case 'icu-management':
        return renderICUManagement();
      case 'specialties':
        return renderSpecialties();
      case 'mother-child':
        return renderMotherChild();
      case 'staff-management':
        return renderStaffManagement();
      case 'billing-insurance':
        return renderBillingInsurance();
      case 'pharmacy-inventory':
        return renderPharmacyInventory();
      case 'laboratory':
        return renderLaboratory();
      case 'analytics-reports':
        return renderAnalyticsReports();
      case 'ayushman-bharat':
        return renderAyushmanBharat();
      case 'nabh-compliance':
        return renderNABHCompliance();
      default:
        return renderDefaultModule();
    }
  };

  // Default module renderer for unimplemented modules
  const renderDefaultModule = () => {
    const currentModule = hospitalModules.find(m => m.id === activeModule);
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <div className="bg-gray-100 p-4 rounded-full mb-4">
          {currentModule?.icon && 
            React.createElement(currentModule.icon, { className: "h-12 w-12 text-gray-600" })}
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          {currentModule?.title}
        </h2>
        <p className="text-gray-500 mb-8 text-center">
          {currentModule?.description}
        </p>
        <p className="text-gray-600 text-center max-w-md">
          This module is being configured. Implementation coming soon.
        </p>
      </div>
    );
  };

  // Patient Registry Module
  const renderPatientRegistry = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Patient Registry</h2>
        <div className="flex space-x-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search patients..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
            <UserPlus className="h-4 w-4 mr-2 inline" />
            Add Patient
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg border overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Patient ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Age/Gender</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Contact</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Last Visit</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {DummyDataService.patients.map((patient) => (
              <tr key={patient.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{patient.id}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div>
                    <div className="text-sm font-medium text-gray-900">{patient.name}</div>
                    <div className="text-sm text-gray-500">ABHA: {patient.abhaId}</div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {patient.age}Y / {patient.gender}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{patient.phoneNumber}</div>
                  <div className="text-sm text-gray-500">{patient.email}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{patient.lastVisit}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex space-x-2">
                    <button className="text-blue-600 hover:text-blue-900">
                      <Eye className="h-4 w-4" />
                    </button>
                    <button className="text-green-600 hover:text-green-900">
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
  );

  // Appointment Scheduling Module
  const renderAppointmentScheduling = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Appointment Scheduling</h2>
        <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
          <CalendarPlus className="h-4 w-4 mr-2 inline" />
          New Appointment
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-blue-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-blue-600">{DummyDataService.appointments.length}</div>
          <div className="text-sm text-gray-600">Today's Appointments</div>
        </div>
        <div className="bg-green-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-green-600">
            {DummyDataService.appointments.filter(a => a.status === 'Confirmed').length}
          </div>
          <div className="text-sm text-gray-600">Confirmed</div>
        </div>
        <div className="bg-yellow-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-yellow-600">
            {DummyDataService.appointments.filter(a => a.status === 'Pending').length}
          </div>
          <div className="text-sm text-gray-600">Pending</div>
        </div>
      </div>

      <div className="bg-white rounded-lg border overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Patient</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Doctor</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {DummyDataService.appointments.map((appointment) => (
              <tr key={appointment.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {appointment.time}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{appointment.patientName}</div>
                  <div className="text-sm text-gray-500">{appointment.complaints}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {appointment.doctorName}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {appointment.type}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    appointment.status === 'Confirmed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {appointment.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex space-x-2">
                    <button className="text-blue-600 hover:text-blue-900">
                      <Edit className="h-4 w-4" />
                    </button>
                    <button className="text-green-600 hover:text-green-900">
                      <CheckCircle className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  // OPD Management Module
  const renderOPDManagement = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">OPD Management</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-lg border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Total OPD Today</p>
              <p className="text-2xl font-bold text-gray-900">324</p>
            </div>
            <Stethoscope className="h-8 w-8 text-blue-500" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Waiting Patients</p>
              <p className="text-2xl font-bold text-gray-900">45</p>
            </div>
            <Clock className="h-8 w-8 text-yellow-500" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Avg Wait Time</p>
              <p className="text-2xl font-bold text-gray-900">25m</p>
            </div>
            <Calendar className="h-8 w-8 text-green-500" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Consultations Done</p>
              <p className="text-2xl font-bold text-gray-900">279</p>
            </div>
            <CheckCircle className="h-8 w-8 text-purple-500" />
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg border">
        <h3 className="text-lg font-semibold mb-4">Current Queue Status</h3>
        <div className="space-y-3">
          {DummyDataService.doctors.map((doctor) => (
            <div key={doctor.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium">{doctor.name}</p>
                <p className="text-sm text-gray-500">{doctor.specialty}</p>
              </div>
              <div className="text-right">
                <p className="font-medium">Queue: 8 patients</p>
                <p className="text-sm text-gray-500">Est. wait: 2 hours</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Staff Management Module
  const renderStaffManagement = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Staff Management</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
          <UserPlus className="h-4 w-4 mr-2 inline" />
          Add Staff
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-lg border">
          <div className="text-2xl font-bold text-blue-600">{DummyDataService.doctors.length}</div>
          <div className="text-sm text-gray-600">Doctors</div>
        </div>
        <div className="bg-white p-6 rounded-lg border">
          <div className="text-2xl font-bold text-green-600">{DummyDataService.staff.length}</div>
          <div className="text-sm text-gray-600">Support Staff</div>
        </div>
        <div className="bg-white p-6 rounded-lg border">
          <div className="text-2xl font-bold text-yellow-600">45</div>
          <div className="text-sm text-gray-600">Nurses</div>
        </div>
        <div className="bg-white p-6 rounded-lg border">
          <div className="text-2xl font-bold text-purple-600">12</div>
          <div className="text-sm text-gray-600">Technicians</div>
        </div>
      </div>

      <div className="bg-white rounded-lg border overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Staff ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Department</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Shift</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {DummyDataService.staff.map((staff) => (
              <tr key={staff.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{staff.id}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{staff.name}</div>
                  <div className="text-sm text-gray-500">{staff.email}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{staff.role}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{staff.department}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{staff.shift}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex space-x-2">
                    <button className="text-blue-600 hover:text-blue-900">
                      <Eye className="h-4 w-4" />
                    </button>
                    <button className="text-green-600 hover:text-green-900">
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
  );

  // Billing & Insurance Module
  const renderBillingInsurance = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Billing & Insurance</h2>
        <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
          <IndianRupee className="h-4 w-4 mr-2 inline" />
          New Bill
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-lg border">
          <div className="text-2xl font-bold text-green-600">₹{(dashboardStats.revenue.today / 1000).toFixed(0)}K</div>
          <div className="text-sm text-gray-600">Today's Revenue</div>
        </div>
        <div className="bg-white p-6 rounded-lg border">
          <div className="text-2xl font-bold text-blue-600">₹{(dashboardStats.collections.today / 1000).toFixed(0)}K</div>
          <div className="text-sm text-gray-600">Collections</div>
        </div>
        <div className="bg-white p-6 rounded-lg border">
          <div className="text-2xl font-bold text-yellow-600">₹2.4L</div>
          <div className="text-sm text-gray-600">Outstanding</div>
        </div>
        <div className="bg-white p-6 rounded-lg border">
          <div className="text-2xl font-bold text-purple-600">89%</div>
          <div className="text-sm text-gray-600">Insurance Claims</div>
        </div>
      </div>

      <div className="bg-white rounded-lg border overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Bill ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Patient</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {DummyDataService.billingRecords.map((bill) => (
              <tr key={bill.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{bill.id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{bill.patientName}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{bill.date}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">₹{bill.total}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    bill.paymentStatus === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {bill.paymentStatus}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex space-x-2">
                    <button className="text-blue-600 hover:text-blue-900">
                      <Eye className="h-4 w-4" />
                    </button>
                    <button className="text-green-600 hover:text-green-900">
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
  );

  // Pharmacy & Inventory Module
  const renderPharmacyInventory = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Pharmacy & Inventory</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
          <Plus className="h-4 w-4 mr-2 inline" />
          Add Item
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-lg border">
          <div className="text-2xl font-bold text-blue-600">{DummyDataService.inventory.length}</div>
          <div className="text-sm text-gray-600">Total Items</div>
        </div>
        <div className="bg-white p-6 rounded-lg border">
          <div className="text-2xl font-bold text-red-600">{DummyDataService.getLowStockItems().length}</div>
          <div className="text-sm text-gray-600">Low Stock</div>
        </div>
        <div className="bg-white p-6 rounded-lg border">
          <div className="text-2xl font-bold text-yellow-600">{DummyDataService.getExpiringItems().length}</div>
          <div className="text-sm text-gray-600">Expiring Soon</div>
        </div>
        <div className="bg-white p-6 rounded-lg border">
          <div className="text-2xl font-bold text-green-600">₹12.5L</div>
          <div className="text-sm text-gray-600">Inventory Value</div>
        </div>
      </div>

      <div className="bg-white rounded-lg border overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Item Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Current Stock</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Expiry Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {DummyDataService.inventory.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{item.itemName}</div>
                  <div className="text-sm text-gray-500">{item.manufacturer}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.category}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {item.currentStock} / {item.maxStock}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.expiryDate}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    item.currentStock <= item.minStock ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
                  }`}>
                    {item.currentStock <= item.minStock ? 'Low Stock' : 'In Stock'}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex space-x-2">
                    <button className="text-blue-600 hover:text-blue-900">
                      <Eye className="h-4 w-4" />
                    </button>
                    <button className="text-green-600 hover:text-green-900">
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
  );

  // Laboratory Module
  const renderLaboratory = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Laboratory Services</h2>
        <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700">
          <FlaskConical className="h-4 w-4 mr-2 inline" />
          New Test Order
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-lg border">
          <div className="text-2xl font-bold text-purple-600">{DummyDataService.labTests.length}</div>
          <div className="text-sm text-gray-600">Total Tests Today</div>
        </div>
        <div className="bg-white p-6 rounded-lg border">
          <div className="text-2xl font-bold text-green-600">
            {DummyDataService.labTests.filter(t => t.status === 'Completed').length}
          </div>
          <div className="text-sm text-gray-600">Completed</div>
        </div>
        <div className="bg-white p-6 rounded-lg border">
          <div className="text-2xl font-bold text-yellow-600">
            {DummyDataService.labTests.filter(t => t.status === 'Sample Collected').length}
          </div>
          <div className="text-sm text-gray-600">In Progress</div>
        </div>
        <div className="bg-white p-6 rounded-lg border">
          <div className="text-2xl font-bold text-blue-600">4.2h</div>
          <div className="text-sm text-gray-600">Avg TAT</div>
        </div>
      </div>

      <div className="bg-white rounded-lg border overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Test ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Test Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Patient</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {DummyDataService.labTests.map((test) => (
              <tr key={test.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{test.id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{test.testName}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{test.patientName}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{test.date}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    test.status === 'Completed' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {test.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex space-x-2">
                    <button className="text-blue-600 hover:text-blue-900">
                      <Eye className="h-4 w-4" />
                    </button>
                    {test.status === 'Completed' && (
                      <button className="text-green-600 hover:text-green-900">
                        <FileText className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  // Analytics & Reports Module
  const renderAnalyticsReports = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Analytics & Reports</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 rounded-lg text-white">
          <div className="text-2xl font-bold">₹{(dashboardStats.revenue.thisMonth / 100000).toFixed(1)}L</div>
          <div className="text-sm opacity-90">Monthly Revenue</div>
          <div className="text-xs opacity-75 mt-1">+12% from last month</div>
        </div>
        <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 rounded-lg text-white">
          <div className="text-2xl font-bold">{dashboardStats.totalPatients * 100}</div>
          <div className="text-sm opacity-90">Patient Visits (Month)</div>
          <div className="text-xs opacity-75 mt-1">+8% from last month</div>
        </div>
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-6 rounded-lg text-white">
          <div className="text-2xl font-bold">92%</div>
          <div className="text-sm opacity-90">Bed Occupancy</div>
          <div className="text-xs opacity-75 mt-1">Optimal utilization</div>
        </div>
        <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 p-6 rounded-lg text-white">
          <div className="text-2xl font-bold">4.8</div>
          <div className="text-sm opacity-90">Patient Satisfaction</div>
          <div className="text-xs opacity-75 mt-1">Out of 5.0</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg border">
          <h3 className="text-lg font-semibold mb-4">Department Performance</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Cardiology</span>
              <div className="flex items-center space-x-2">
                <div className="w-24 bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{width: '85%'}}></div>
                </div>
                <span className="text-sm font-medium">85%</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Pediatrics</span>
              <div className="flex items-center space-x-2">
                <div className="w-24 bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{width: '92%'}}></div>
                </div>
                <span className="text-sm font-medium">92%</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Emergency</span>
              <div className="flex items-center space-x-2">
                <div className="w-24 bg-gray-200 rounded-full h-2">
                  <div className="bg-red-500 h-2 rounded-full" style={{width: '78%'}}></div>
                </div>
                <span className="text-sm font-medium">78%</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Laboratory</span>
              <div className="flex items-center space-x-2">
                <div className="w-24 bg-gray-200 rounded-full h-2">
                  <div className="bg-purple-500 h-2 rounded-full" style={{width: '95%'}}></div>
                </div>
                <span className="text-sm font-medium">95%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border">
          <h3 className="text-lg font-semibold mb-4">Recent Report Downloads</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
              <div>
                <p className="text-sm font-medium">Monthly Revenue Report</p>
                <p className="text-xs text-gray-500">Generated: Dec 15, 2024</p>
              </div>
              <button className="text-blue-600 hover:text-blue-900">
                <FileText className="h-4 w-4" />
              </button>
            </div>
            <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
              <div>
                <p className="text-sm font-medium">Patient Satisfaction Survey</p>
                <p className="text-xs text-gray-500">Generated: Dec 14, 2024</p>
              </div>
              <button className="text-blue-600 hover:text-blue-900">
                <FileText className="h-4 w-4" />
              </button>
            </div>
            <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
              <div>
                <p className="text-sm font-medium">Department Efficiency Report</p>
                <p className="text-xs text-gray-500">Generated: Dec 13, 2024</p>
              </div>
              <button className="text-blue-600 hover:text-blue-900">
                <FileText className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDashboard = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Hospital Dashboard - Indian Multispeciality Chain</h2>
      
      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">OPD Patients Today</p>
              <p className="text-2xl font-bold text-gray-900">{dashboardStats.todayAppointments}</p>
              <p className="text-xs text-green-600 mt-1">+18% from last week</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <Stethoscope className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">IPD Occupancy</p>
              <p className="text-2xl font-bold text-gray-900">237/350</p>
              <p className="text-xs text-amber-600 mt-1">68% occupancy rate</p>
            </div>
            <div className="bg-teal-100 p-3 rounded-full">
              <Bed className="h-6 w-6 text-teal-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Revenue (₹)</p>
              <p className="text-2xl font-bold text-gray-900">32.6L</p>
              <p className="text-xs text-green-600 mt-1">+12% from yesterday</p>
            </div>
            <div className="bg-yellow-100 p-3 rounded-full">
              <IndianRupee className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Emergency Cases</p>
              <p className="text-2xl font-bold text-gray-900">28</p>
              <p className="text-xs text-red-600 mt-1">3 critical cases</p>
            </div>
            <div className="bg-red-100 p-3 rounded-full">
              <HeartPulse className="h-6 w-6 text-red-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Second row of KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">Ayushman Bharat</h3>
            <CircleDollarSign className="h-5 w-5 text-blue-500" />
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-500">Today's Beneficiaries</p>
              <p className="font-semibold">38 patients</p>
            </div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-500">Claims Processed</p>
              <p className="font-semibold">₹4.2L</p>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">Pending Approvals</p>
              <p className="font-semibold text-amber-600">12</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">OT Schedule</h3>
            <Syringe className="h-5 w-5 text-purple-500" />
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-500">Scheduled Today</p>
              <p className="font-semibold">14 surgeries</p>
            </div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-500">In Progress</p>
              <p className="font-semibold text-blue-600">3</p>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">Critical Procedures</p>
              <p className="font-semibold text-red-600">2</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">Diagnostics</h3>
            <Scan className="h-5 w-5 text-indigo-500" />
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-500">Pending Lab Tests</p>
              <p className="font-semibold">86</p>
            </div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-500">Radiology Queue</p>
              <p className="font-semibold">32 patients</p>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">Critical Results</p>
              <p className="font-semibold text-red-600">8</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* NABH Compliance Status */}
      <div className="bg-white p-6 rounded-xl shadow-sm border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-gray-900">NABH Compliance Status</h3>
          <Shield className="h-5 w-5 text-green-500" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-sm">Patient Safety</p>
              <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">Compliant</span>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-sm">Infection Control</p>
              <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">Compliant</span>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-sm">Medication Management</p>
              <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">Compliant</span>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-sm">Patient Rights</p>
              <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">Compliant</span>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-sm">Staff Qualifications</p>
              <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">Compliant</span>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-sm">Facility Management</p>
              <span className="px-2 py-1 text-xs rounded-full bg-amber-100 text-amber-800">Review Required</span>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-sm">Quality Improvement</p>
              <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">Compliant</span>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-sm">Information Management</p>
              <span className="px-2 py-1 text-xs rounded-full bg-amber-100 text-amber-800">Review Required</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Quick Actions */}
      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <button className="flex flex-col items-center justify-center bg-blue-50 hover:bg-blue-100 p-4 rounded-lg transition">
            <UserPlus className="h-6 w-6 mb-2 text-blue-600" />
            <p className="font-medium text-sm text-center">New Registration</p>
          </button>
          
          <button className="flex flex-col items-center justify-center bg-pink-50 hover:bg-pink-100 p-4 rounded-lg transition">
            <Stethoscope className="h-6 w-6 mb-2 text-pink-600" />
            <p className="font-medium text-sm text-center">OPD Scheduling</p>
          </button>
          
          <button className="flex flex-col items-center justify-center bg-green-50 hover:bg-green-100 p-4 rounded-lg transition">
            <CircleDollarSign className="h-6 w-6 mb-2 text-green-600" />
            <p className="font-medium text-sm text-center">Ayushman Verification</p>
          </button>
          
          <button className="flex flex-col items-center justify-center bg-red-50 hover:bg-red-100 p-4 rounded-lg transition">
            <Bell className="h-6 w-6 mb-2 text-red-600" />
            <p className="font-medium text-sm text-center">Emergency Alert</p>
          </button>
        </div>
      </div>
    </div>
  );

  // IPD Management Module
  const renderIPDManagement = () => {
    const ipdPatients = DummyDataService.ipdPatients;
    
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">IPD Management</h2>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
            <UserPlus className="h-4 w-4 mr-2 inline" />
            Admit Patient
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white p-6 rounded-lg border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Total Beds</p>
                <p className="text-2xl font-bold text-gray-900">350</p>
              </div>
              <Bed className="h-8 w-8 text-blue-500" />
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Occupied</p>
                <p className="text-2xl font-bold text-gray-900">{ipdPatients.length}</p>
              </div>
              <Users className="h-8 w-8 text-green-500" />
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Available</p>
                <p className="text-2xl font-bold text-gray-900">{350 - ipdPatients.length}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-yellow-500" />
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Occupancy Rate</p>
                <p className="text-2xl font-bold text-gray-900">{Math.round((ipdPatients.length/350)*100)}%</p>
              </div>
              <BarChart3 className="h-8 w-8 text-purple-500" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Patient</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ward/Bed</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Admission Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Diagnosis</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Doctor</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {ipdPatients.map((patient) => (
                <tr key={patient.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{patient.patientName}</div>
                    <div className="text-sm text-gray-500">Age: {patient.age}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{patient.wardType}</div>
                    <div className="text-sm text-gray-500">Bed: {patient.bedNumber}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{patient.admissionDate}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{patient.diagnosis}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{patient.attendingPhysician}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      patient.condition === 'Stable' ? 'bg-green-100 text-green-800' :
                      patient.condition === 'Critical' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {patient.condition}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-900">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="text-green-600 hover:text-green-900">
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
    );
  };

  // Emergency Management Module
  const renderEmergencyManagement = () => {
    const emergencyData = DummyDataService.emergencyData;
    
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">Emergency & Trauma</h2>
          <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700">
            <HeartPulse className="h-4 w-4 mr-2 inline" />
            Emergency Alert
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-red-50 p-6 rounded-lg border border-red-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-red-700">Critical Cases</p>
                <p className="text-2xl font-bold text-red-900">{emergencyData.filter(e => e.priority === 'Critical').length}</p>
              </div>
              <HeartPulse className="h-8 w-8 text-red-600" />
            </div>
          </div>
          <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-yellow-700">Waiting</p>
                <p className="text-2xl font-bold text-yellow-900">{emergencyData.filter(e => e.status === 'Waiting').length}</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-600" />
            </div>
          </div>
          <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-700">In Treatment</p>
                <p className="text-2xl font-bold text-blue-900">{emergencyData.filter(e => e.status === 'In Treatment').length}</p>
              </div>
              <Activity className="h-8 w-8 text-blue-600" />
            </div>
          </div>
          <div className="bg-green-50 p-6 rounded-lg border border-green-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-700">Discharged Today</p>
                <p className="text-2xl font-bold text-green-900">{emergencyData.filter(e => e.status === 'Discharged').length}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Patient</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Complaint</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Priority</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Assigned Doctor</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {emergencyData.map((emergency) => (
                <tr key={emergency.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{emergency.patientName}</div>
                    <div className="text-sm text-gray-500">Age: {emergency.age}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{emergency.arrivalTime}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{emergency.complaint}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      emergency.priority === 'Critical' ? 'bg-red-100 text-red-800' :
                      emergency.priority === 'High' ? 'bg-orange-100 text-orange-800' :
                      emergency.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {emergency.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{emergency.assignedDoctor}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      emergency.status === 'In Treatment' ? 'bg-blue-100 text-blue-800' :
                      emergency.status === 'Waiting' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {emergency.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-900">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="text-green-600 hover:text-green-900">
                        <Activity className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  // Operation Theatres Module
  const renderOperationTheatres = () => {
    const operationTheatres = DummyDataService.operationTheatres;
    
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">Operation Theatres</h2>
          <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700">
            <CalendarPlus className="h-4 w-4 mr-2 inline" />
            Schedule Surgery
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white p-6 rounded-lg border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Total OTs</p>
                <p className="text-2xl font-bold text-gray-900">{operationTheatres.length}</p>
              </div>
              <Syringe className="h-8 w-8 text-purple-500" />
            </div>
          </div>
          <div className="bg-green-50 p-6 rounded-lg border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-700">Available</p>
                <p className="text-2xl font-bold text-green-900">{operationTheatres.filter(ot => ot.status === 'Available').length}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </div>
          <div className="bg-blue-50 p-6 rounded-lg border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-700">Occupied</p>
                <p className="text-2xl font-bold text-blue-900">{operationTheatres.filter(ot => ot.status === 'Occupied').length}</p>
              </div>
              <Activity className="h-8 w-8 text-blue-600" />
            </div>
          </div>
          <div className="bg-yellow-50 p-6 rounded-lg border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-yellow-700">Maintenance</p>
                <p className="text-2xl font-bold text-yellow-900">{operationTheatres.filter(ot => ot.status === 'Maintenance').length}</p>
              </div>
              <AlertCircle className="h-8 w-8 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">OT Number</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Current Surgery</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Surgeon</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Start Time</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Est. Duration</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {operationTheatres.map((ot) => (
                <tr key={ot.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{ot.otNumber}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      ot.status === 'Available' ? 'bg-green-100 text-green-800' :
                      ot.status === 'Occupied' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {ot.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{ot.currentSurgery || '-'}</div>
                    <div className="text-sm text-gray-500">{ot.patientName || '-'}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{ot.surgeon || '-'}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{ot.startTime || '-'}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{ot.estimatedDuration || '-'}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-900">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="text-green-600 hover:text-green-900">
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
    );
  };

  // ICU Management Module
  const renderICUManagement = () => {
    const icuData = DummyDataService.icuData;
    
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">ICU Management</h2>
          <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700">
            <Activity className="h-4 w-4 mr-2 inline" />
            ICU Admission
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-red-50 p-6 rounded-lg border border-red-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-red-700">Total ICU Beds</p>
                <p className="text-2xl font-bold text-red-900">20</p>
              </div>
              <Bed className="h-8 w-8 text-red-600" />
            </div>
          </div>
          <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-yellow-700">Occupied</p>
                <p className="text-2xl font-bold text-yellow-900">{icuData.length}</p>
              </div>
              <Users className="h-8 w-8 text-yellow-600" />
            </div>
          </div>
          <div className="bg-green-50 p-6 rounded-lg border border-green-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-700">Available</p>
                <p className="text-2xl font-bold text-green-900">{20 - icuData.length}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </div>
          <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-700">Critical Patients</p>
                <p className="text-2xl font-bold text-blue-900">{icuData.filter(p => p.condition === 'Critical').length}</p>
              </div>
              <HeartPulse className="h-8 w-8 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Patient</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Bed</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Condition</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Vitals</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Attending Dr.</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Days in ICU</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {icuData.map((patient) => (
                <tr key={patient.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{patient.patientName}</div>
                    <div className="text-sm text-gray-500">Age: {patient.age}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{patient.bedNumber}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      patient.condition === 'Critical' ? 'bg-red-100 text-red-800' :
                      patient.condition === 'Stable' ? 'bg-green-100 text-green-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {patient.condition}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div>BP: {patient.vitals.bloodPressure}</div>
                    <div>HR: {patient.vitals.heartRate}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{patient.attendingPhysician}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{patient.daysInICU}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-900">
                        <Activity className="h-4 w-4" />
                      </button>
                      <button className="text-green-600 hover:text-green-900">
                        <Eye className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  // Specialties Module
  const renderSpecialties = () => {
    const specialties = DummyDataService.specialtyDepartments;
    
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900">Specialty Departments</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {specialties.map((specialty) => (
            <div key={specialty.id} className="bg-white p-6 rounded-lg border hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">{specialty.name}</h3>
                <div className="text-right">
                  <p className="text-2xl font-bold text-blue-600">{specialty.totalDoctors}</p>
                  <p className="text-sm text-gray-500">Doctors</p>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Head of Department</span>
                  <span className="text-sm font-medium">{specialty.headOfDepartment}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Total Beds</span>
                  <span className="text-sm font-medium">{specialty.totalBeds}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Occupied Beds</span>
                  <span className="text-sm font-medium">{specialty.occupiedBeds}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Avg Patients/Day</span>
                  <span className="text-sm font-medium">{specialty.avgPatientPerDay}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Revenue/Month</span>
                  <span className="text-sm font-medium text-green-600">₹{specialty.monthlyRevenue.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Patient Satisfaction</span>
                  <span className="text-sm font-medium text-yellow-600">{specialty.patientSatisfaction}/5</span>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex space-x-2">
                  <button className="flex-1 bg-blue-50 text-blue-600 px-3 py-2 rounded text-sm hover:bg-blue-100">
                    View Details
                  </button>
                  <button className="flex-1 bg-green-50 text-green-600 px-3 py-2 rounded text-sm hover:bg-green-100">
                    Manage
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Mother & Child Module
  const renderMotherChild = () => {
    const motherChildData = DummyDataService.motherChildData;
    
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900">Mother & Child Care</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-pink-50 p-6 rounded-lg border border-pink-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-pink-700">Maternity Occupancy</p>
                <p className="text-2xl font-bold text-pink-900">{motherChildData.maternityWard.occupiedBeds}/{motherChildData.maternityWard.totalBeds}</p>
              </div>
              <Baby className="h-8 w-8 text-pink-600" />
            </div>
          </div>
          <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-700">NICU Occupancy</p>
                <p className="text-2xl font-bold text-blue-900">{motherChildData.maternityWard.occupiedNicuBeds}/{motherChildData.maternityWard.nicuBeds}</p>
              </div>
              <Heart className="h-8 w-8 text-blue-600" />
            </div>
          </div>
          <div className="bg-green-50 p-6 rounded-lg border border-green-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-700">Deliveries Today</p>
                <p className="text-2xl font-bold text-green-900">{motherChildData.maternityWard.deliveriesToday}</p>
              </div>
              <Activity className="h-8 w-8 text-green-600" />
            </div>
          </div>
          <div className="bg-purple-50 p-6 rounded-lg border border-purple-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-700">C-Sections Today</p>
                <p className="text-2xl font-bold text-purple-900">{motherChildData.maternityWard.csectionToday}</p>
              </div>
              <Users className="h-8 w-8 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg border">
            <h3 className="text-lg font-semibold mb-4">Pregnant Patients</h3>
            <div className="space-y-3">
              {motherChildData.pregnantPatients.map((patient, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                  <div>
                    <p className="font-medium">{patient.name}</p>
                    <p className="text-sm text-gray-500">Week {patient.gestationalWeek} • {patient.riskLevel} Risk</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">Bed: {patient.bedNumber}</p>
                    <p className="text-sm text-gray-500">EDD: {patient.expectedDelivery}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg border">
            <h3 className="text-lg font-semibold mb-4">Recent Newborns</h3>
            <div className="space-y-3">
              {motherChildData.newborns.map((baby, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                  <div>
                    <p className="font-medium">{baby.name}</p>
                    <p className="text-sm text-gray-500">Born: {baby.birthDate} • {baby.birthWeight}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{baby.healthStatus}</p>
                    <p className="text-sm text-gray-500">Bed: {baby.bedNumber}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Normal Deliveries</span>
                  <span className="font-semibold">{motherChildData.maternityWard.normalDeliveryToday}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">C-Sections</span>
                  <span className="font-semibold">{motherChildData.maternityWard.csectionToday}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">NICU Beds</span>
                  <span className="font-semibold">{motherChildData.maternityWard.occupiedNicuBeds}/{motherChildData.maternityWard.nicuBeds}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Neonatology</span>
                  <span className="font-semibold">{motherChildData.maternityWard.neonatologyBeds}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Ayushman Bharat Module
  const renderAyushmanBharat = () => {
    const ayushmanData = DummyDataService.ayushmanBharatData;
    
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">Ayushman Bharat Integration</h2>
          <button className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700">
            <Shield className="h-4 w-4 mr-2 inline" />
            Verify Beneficiary
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-orange-50 p-6 rounded-lg border border-orange-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-700">Total Beneficiaries</p>
                <p className="text-2xl font-bold text-orange-900">{ayushmanData.totalBeneficiaries}</p>
              </div>
              <CircleDollarSign className="h-8 w-8 text-orange-600" />
            </div>
          </div>
          <div className="bg-green-50 p-6 rounded-lg border border-green-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-700">Approved Claims</p>
                <p className="text-2xl font-bold text-green-900">{ayushmanData.approvedClaims}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </div>
          <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-700">Approved Amount</p>
                <p className="text-2xl font-bold text-blue-900">₹{ayushmanData.approvedAmount.toLocaleString()}</p>
              </div>
              <IndianRupee className="h-8 w-8 text-blue-600" />
            </div>
          </div>
          <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-yellow-700">Pending Claims</p>
                <p className="text-2xl font-bold text-yellow-900">{ayushmanData.pendingClaims}</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg border">
            <h3 className="text-lg font-semibold mb-4">Top Procedures</h3>
            <div className="space-y-3">
              {ayushmanData.topProcedures.map((procedure, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                  <div>
                    <p className="font-medium">{procedure.procedure}</p>
                    <p className="text-sm text-gray-500">{procedure.count} procedures</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-green-600">₹{procedure.amount.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg border">
            <h3 className="text-lg font-semibold mb-4">Scheme Statistics</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Active Cards</span>
                <span className="font-semibold">{ayushmanData.activeCards}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Monthly Transactions</span>
                <span className="font-semibold">{ayushmanData.monthlyTransactions}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Total Claims</span>
                <span className="font-semibold">{ayushmanData.totalClaims}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Rejected Claims</span>
                <span className="font-semibold text-red-600">{ayushmanData.rejectedClaims}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Avg Claim Amount</span>
                <span className="font-semibold text-blue-600">₹{ayushmanData.averageClaimAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Total Claim Amount</span>
                <span className="font-semibold text-green-600">₹{ayushmanData.totalClaimAmount.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // NABH Compliance Module
  const renderNABHCompliance = () => {
    const complianceData = DummyDataService.nabhCompliance;
    
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900">NABH Compliance & Accreditation</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-700">Accreditation Status</p>
                <p className="text-lg font-bold text-blue-900">{complianceData.accreditationStatus}</p>
              </div>
              <Shield className="h-8 w-8 text-blue-600" />
            </div>
          </div>
          <div className="bg-green-50 p-6 rounded-lg border border-green-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-700">Compliance Score</p>
                <p className="text-2xl font-bold text-green-900">{complianceData.complianceScore}%</p>
              </div>
              <ClipboardCheck className="h-8 w-8 text-green-600" />
            </div>
          </div>
          <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-yellow-700">Audit Due In</p>
                <p className="text-2xl font-bold text-yellow-900">6 Months</p>
              </div>
              <AlertCircle className="h-8 w-8 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg border">
            <h3 className="text-lg font-semibold mb-4">Compliance Areas</h3>
            <div className="space-y-4">
              {complianceData.areas.map((area, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">{area.standard}</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          area.score >= 90 ? 'bg-green-500' :
                          area.score >= 70 ? 'bg-yellow-500' : 'bg-red-500'
                        }`} 
                        style={{width: `${area.score}%`}}
                      ></div>
                    </div>
                    <span className="text-sm font-medium">{area.score}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg border">
            <h3 className="text-lg font-semibold mb-4">Compliance Details</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Valid Until</span>
                <span className="font-semibold">{complianceData.validUntil}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Last Audit</span>
                <span className="font-semibold">{complianceData.lastAuditDate}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Next Audit Due</span>
                <span className="font-semibold">{complianceData.nextAuditDue}</span>
              </div>
            </div>
            
            <div className="mt-6">
              <h4 className="text-md font-semibold mb-3">Compliance Standards</h4>
              <div className="space-y-3">
                {complianceData.areas.map((area, index) => (
                  <div key={index} className="p-3 bg-gray-50 rounded">
                    <div className="flex justify-between items-center mb-2">
                      <p className="font-medium">{area.standard}</p>
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        area.status === 'Compliant' ? 'bg-green-100 text-green-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {area.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">{area.findings}</p>
                    <p className="text-xs text-gray-500 mt-1">Last Review: {area.lastReview}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="container mx-auto px-4 py-2">
      {/* Main Content Area - Full Width */}
      <div className="w-full">
        <div className="bg-white rounded-xl shadow-sm border p-6">
          {renderModuleContent()}
        </div>
      </div>
    </div>
  );
};

export default HospitalManagement;
