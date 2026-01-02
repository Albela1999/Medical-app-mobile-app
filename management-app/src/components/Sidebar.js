import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  FileText, 
  Settings, 
  Building2, 
  BarChart3, 
  UserCheck, 
  Heart,
  DollarSign,
  ClipboardList,
  AlertTriangle,
  Droplets,
  Truck,
  Shield,
  Bed,
  Archive,
  Award,
  PieChart,
  Pill,
  Stethoscope,
  Activity,
  Receipt,
  MessageSquare,
  BookOpen,
  Microscope,
  Phone,
  Ambulance,
  Clipboard,
  SquareStack,
  Syringe,
  HeartPulse,
  Baby,
  Brain,
  HardHat,
  ClipboardCheck,
  IndianRupee,
  FlaskConical,
  Building,
  Scan,
  Store,
  CircleDollarSign,
  CheckCircle
} from 'lucide-react';

const Sidebar = ({ userRole }) => {
  const doctorMenuItems = [
    { icon: LayoutDashboard, label: 'Doctor Dashboard', href: '/dashboard/main', active: true },
    // OPD Management
    { icon: Calendar, label: 'OPD Appointments', href: '/dashboard/appointments' },
    { icon: Stethoscope, label: 'Consultations', href: '/dashboard/consultations' },
    { icon: Activity, label: 'Patient Vitals', href: '/dashboard/vitals' },
    // IPD Management
    { icon: Bed, label: 'IPD Rounds', href: '/dashboard/ipd-rounds' },
    { icon: ClipboardList, label: 'Ward Notes', href: '/dashboard/ward-notes' },
    // Patient Management
    { icon: Users, label: 'My Patients', href: '/dashboard/patients' },
    { icon: FileText, label: 'Medical Records', href: '/dashboard/records' },
    { icon: Clipboard, label: 'Prescriptions', href: '/dashboard/prescriptions' },
    // Hospital Coordination
    { icon: Microscope, label: 'Lab Orders', href: '/dashboard/lab-orders' },
    { icon: Syringe, label: 'Procedures', href: '/dashboard/procedures' },
    { icon: Phone, label: 'Referrals', href: '/dashboard/referrals' },
    // Admin
    { icon: MessageSquare, label: 'Teleconsultation', href: '/dashboard/teleconsult' },
    { icon: IndianRupee, label: 'Billing & ABHA', href: '/dashboard/billing' },
    { icon: Settings, label: 'Doctor Settings', href: '/dashboard/settings' },
  ];

  const hospitalMenuItems = [
    { icon: BarChart3, label: 'Hospital Dashboard', href: '/management/dashboard', active: true },
    // Patient Care
    { icon: Stethoscope, label: 'OPD Management', href: '/management/opd-management' },
    { icon: Bed, label: 'IPD Management', href: '/management/ipd-management' },
    { icon: Users, label: 'Patient Registry', href: '/management/patient-registry' },
    { icon: Calendar, label: 'Appointments', href: '/management/appointment-scheduling' },
    // Clinical Services
    { icon: HeartPulse, label: 'Emergency & Trauma', href: '/management/emergency-management' },
    { icon: Scan, label: 'Diagnostics & Radiology', href: '/management/diagnostics' },
    { icon: FlaskConical, label: 'Laboratory Services', href: '/management/laboratory' },
    { icon: Syringe, label: 'Operation Theatres', href: '/management/operation-theatres' },
    { icon: Activity, label: 'ICU Management', href: '/management/icu-management' },
    // Specialties
    { icon: Brain, label: 'Specialties', href: '/management/specialties' },
    { icon: Baby, label: 'Mother & Child', href: '/management/mother-child' },
    // Administration
    { icon: UserCheck, label: 'Staff Management', href: '/management/staff-management' },
    { icon: Building, label: 'Multi-Location Control', href: '/management/multi-location' },
    { icon: Store, label: 'Pharmacy & Inventory', href: '/management/pharmacy-inventory' },
    { icon: Clipboard, label: 'Medical Records', href: '/management/medical-records' },
    { icon: CheckCircle, label: 'Facility Approval', href: '/facility-approval' },
    // Finance
    { icon: IndianRupee, label: 'Billing & Insurance', href: '/management/billing-insurance' },
    { icon: CircleDollarSign, label: 'Ayushman Bharat', href: '/management/ayushman-bharat' },
    { icon: DollarSign, label: 'Financial Management', href: '/management/financial-management' },
    // Compliance & Quality
    { icon: Shield, label: 'NABH Compliance', href: '/management/nabh-compliance' },
    { icon: ClipboardCheck, label: 'Quality & Accreditation', href: '/management/quality-accreditation' },
    { icon: HardHat, label: 'Facility Management', href: '/management/facility-management' },
    { icon: PieChart, label: 'Analytics & Reports', href: '/management/analytics-reports' },
    { icon: Settings, label: 'Hospital Settings', href: '/management/settings' },
  ];

  const clinicAdminMenuItems = [
    { icon: LayoutDashboard, label: 'Clinic Dashboard', href: '/clinic/dashboard', active: true },
    { icon: Calendar, label: 'OPD Appointments', href: '/clinic/appointments' },
    { icon: Users, label: 'Patient Registry', href: '/clinic/patients' },
    { icon: Stethoscope, label: 'Doctor Management', href: '/clinic/doctors' },
    { icon: Activity, label: 'Vitals & EMR', href: '/clinic/emr' },
    { icon: Pill, label: 'Pharmacy', href: '/clinic/pharmacy' },
    { icon: Microscope, label: 'Lab Tests', href: '/clinic/lab' },
    { icon: Receipt, label: 'Billing & Invoices', href: '/clinic/billing' },
    { icon: MessageSquare, label: 'Teleconsultation', href: '/clinic/teleconsult' },
    { icon: Phone, label: 'Referrals', href: '/clinic/referrals' },
    { icon: BookOpen, label: 'Ayushman Bharat', href: '/clinic/ayushman' },
    { icon: Shield, label: 'Compliance', href: '/clinic/compliance' },
    { icon: CheckCircle, label: 'Facility Approval', href: '/facility-approval' },
    { icon: Settings, label: 'Clinic Settings', href: '/clinic/settings' },
  ];
  
  const diagnosticCenterMenuItems = [
    { icon: LayoutDashboard, label: 'Center Dashboard', href: '/diagnostic/dashboard', active: true },
    // Test Management
    { icon: FlaskConical, label: 'Test Requests', href: '/diagnostic/test-requests' },
    { icon: Droplets, label: 'Sample Management', href: '/diagnostic/samples' },
    { icon: FileText, label: 'Report Generation', href: '/diagnostic/reports' },
    // Operations
    { icon: Truck, label: 'Home Collection', href: '/diagnostic/home-collection' },
    { icon: Microscope, label: 'Equipment Management', href: '/diagnostic/equipment' },
    { icon: Clipboard, label: 'Quality Control', href: '/diagnostic/quality-control' },
    // Patients & Doctors
    { icon: Users, label: 'Patient Records', href: '/diagnostic/patients' },
    { icon: Phone, label: 'Doctor Referrals', href: '/diagnostic/referrals' },
    // Administration
    { icon: Receipt, label: 'Billing & Payments', href: '/diagnostic/billing' },
    { icon: Shield, label: 'NABL Compliance', href: '/diagnostic/nabl-compliance' },
    { icon: BarChart3, label: 'Analytics & Reports', href: '/diagnostic/analytics' },
    { icon: CheckCircle, label: 'Facility Approval', href: '/facility-approval' },
    { icon: Settings, label: 'Center Settings', href: '/diagnostic/settings' },
  ];

  // State for tracking active module in hospital management
  const [activeModule, setActiveModule] = useState('dashboard');
  
  // Function to handle module selection
  const handleModuleClick = (moduleId) => {
    setActiveModule(moduleId);
  };

  let menuItems;
  if (userRole === 'doctor') {
    menuItems = doctorMenuItems;
  } else if (userRole === 'hospital' || userRole === 'hospital-admin') {
    menuItems = hospitalMenuItems;
  } else if (userRole === 'diagnostic-center') {
    menuItems = diagnosticCenterMenuItems;
  } else {
    menuItems = clinicAdminMenuItems;
  }

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-screen flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          {userRole === 'hospital' || userRole === 'hospital-admin' ? (
            <>
              <div className="bg-blue-500 p-2 rounded-lg">
                <Building2 className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900">MedMeeasy</h2>
                <p className="text-sm text-gray-600">
                  Hospital Management
                </p>
              </div>
            </>
          ) : userRole === 'diagnostic-center' ? (
            <>
              <div className="bg-teal-500 p-2 rounded-lg">
                <FlaskConical className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900">MedMeeasy</h2>
                <p className="text-sm text-gray-600">
                  Diagnostic Center
                </p>
              </div>
            </>
          ) : userRole === 'doctor' ? (
            <>
              <div className="bg-green-500 p-2 rounded-lg">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900">MedMeeasy</h2>
                <p className="text-sm text-gray-600">
                  Doctor Portal
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="bg-purple-500 p-2 rounded-lg">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900">MedMeeasy</h2>
                <p className="text-sm text-gray-600">
                  Clinic Admin
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 overflow-y-auto">
        <ul className="space-y-2">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = userRole === 'hospital' || userRole === 'hospital-admin' 
              ? item.href.includes(activeModule)
              : item.active;
            
            return (
              <li key={index}>
                <Link
                  to={item.href}
                  className={isActive ? 'sidebar-link-active' : 'sidebar-link'}
                  onClick={() => {
                    if (userRole === 'hospital' || userRole === 'hospital-admin') {
                      // Extract module ID from href
                      const moduleId = item.href.split('/').pop();
                      handleModuleClick(moduleId);
                    }
                  }}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User Info */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-medical-100 rounded-full flex items-center justify-center">
            <Users className="h-5 w-5 text-medical-600" />
          </div>
          <div>
            <p className="font-medium text-gray-900">
              {userRole === 'doctor' 
                ? 'Dr. John Smith' 
                : userRole === 'hospital'
                  ? 'Admin User'
                  : 'Dr. Jane Cooper'}
            </p>
            <p className="text-sm text-gray-600 capitalize">
              {userRole === 'clinic-admin' 
                ? 'Clinic Owner'
                : userRole === 'hospital-admin'
                  ? 'Hospital Administrator'
                  : userRole}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;