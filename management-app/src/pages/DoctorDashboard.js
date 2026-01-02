import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import DataManager from '../utils/DataManager';
import DummyDataService from '../utils/DummyDataService';
import { 
  Calendar, 
  Clock, 
  Users, 
  CheckCircle, 
  AlertCircle,
  AlertTriangle,
  User,
  Phone,
  Mail,
  MapPin,
  Plus,
  Edit,
  Eye,
  Shield,
  FileText,
  Activity,
  TrendingUp,
  Bell,
  Lock,
  Heart,
  HeartPulse,
  Stethoscope,
  Clipboard,
  Search,
  Bed,
  ClipboardList,
  IndianRupee,
  Microscope,
  FlaskConical,
  MessageSquare
} from 'lucide-react';

import { useParams } from 'react-router-dom';

const DoctorDashboard = ({ user }) => {
  const { hasPermission, isCompliantWith, encryptSensitiveData, decryptSensitiveData } = useAuth();
  const { moduleId } = useParams();
  const [activeModule, setActiveModule] = useState('main');
  
  // Set active module based on URL parameters
  useEffect(() => {
    if (moduleId) {
      setActiveModule(moduleId);
    } else {
      setActiveModule('main');
    }
  }, [moduleId]);
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [showPatientModal, setShowPatientModal] = useState(false);
  const [showEHRModal, setShowEHRModal] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [complianceAlerts, setComplianceAlerts] = useState([]);
  const [todayStats, setTodayStats] = useState({});
  const [ehrRecord, setEhrRecord] = useState({
    chiefComplaint: '',
    diagnosis: '',
    treatmentPlan: '',
    prescription: '',
    followUpDate: ''
  });

  // Load secure data on component mount
  useEffect(() => {
    loadDashboardData();
    checkComplianceAlerts();
  }, []);

  const loadDashboardData = async () => {
    try {
      // Get data from DummyDataService
      setPatients(DummyDataService.patients.slice(0, 15));
      setAppointments(DummyDataService.appointments.slice(0, 12));

      // Get dashboard statistics from DummyDataService
      const dashboardStats = DummyDataService.getDashboardStats();
      
      setTodayStats({
        totalAppointments: DummyDataService.appointments.length,
        checkedIn: DummyDataService.appointments.filter(apt => apt.status === 'confirmed').length,
        completed: DummyDataService.appointments.filter(apt => apt.status === 'completed').length,
        totalPatients: DummyDataService.patients.length,
        pendingReports: dashboardStats.pendingReports
      });

    } catch (error) {
      console.error('Error loading dashboard data:', error);
    }
  };

  const checkComplianceAlerts = () => {
    const alerts = [];

    // Check NMC compliance
    if (!isCompliantWith('NMC')) {
      alerts.push({
        type: 'NMC',
        message: 'NMC registration renewal due in 60 days',
        priority: 'HIGH',
        action: 'Renew registration'
      });
    }

    // Check EHR compliance
    if (!isCompliantWith('EHR_2022')) {
      alerts.push({
        type: 'EHR',
        message: 'Digital Health Standards (ABDM) update required',
        priority: 'MEDIUM',
        action: 'Update system'
      });
    }

    // Check ABDM compliance
    if (!isCompliantWith('ABDM')) {
      alerts.push({
        type: 'ABDM',
        message: 'ABHA verification integration pending',
        priority: 'HIGH',
        action: 'Complete setup'
      });
    }

    // Mock alert for demonstration
    alerts.push({
      type: 'SECURITY',
      message: 'Password expires in 7 days',
      priority: 'MEDIUM',
      action: 'Change password'
    });

    setComplianceAlerts(alerts);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'checked-in':
        return 'text-green-600 bg-green-100';
      case 'waiting':
        return 'text-blue-600 bg-blue-100';
      case 'scheduled':
        return 'text-gray-600 bg-gray-100';
      case 'completed':
        return 'text-purple-600 bg-purple-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getPriorityColor = (priority) => {
    return priority === 'high' ? 'text-red-600 bg-red-100' : 'text-green-600 bg-green-100';
  };

  const handlePatientCheckIn = (appointmentId) => {
    setAppointments(prev => 
      prev.map(apt => 
        apt.id === appointmentId 
          ? { ...apt, status: 'checked-in' }
          : apt
      )
    );
  };

  const handleStartConsultation = (appointmentId) => {
    setAppointments(prev => 
      prev.map(apt => 
        apt.id === appointmentId 
          ? { ...apt, status: 'in-progress' }
          : apt
      )
    );
  };

  const handleCompleteConsultation = (appointmentId) => {
    setAppointments(prev => 
      prev.map(apt => 
        apt.id === appointmentId 
          ? { ...apt, status: 'COMPLETED' }
          : apt
      )
    );
    
    // Log the consultation completion for audit
    DataManager.createDataAccessLog(
      user?.id || 'doc_001',
      appointmentId,
      'UPDATE',
      'APPOINTMENT',
      'Consultation completed'
    );
  };

  const handleViewPatient = (patient) => {
    // Check if user has permission to view patient data
    if (!hasPermission('view_patient_records')) {
      alert('Access denied: Insufficient permissions');
      return;
    }

    // Log patient data access for HIPAA compliance
    DataManager.createDataAccessLog(
      user?.id || 'doc_001',
      patient.id,
      'VIEW',
      'CLINICAL',
      'Doctor viewing patient details'
    );

    setSelectedPatient(patient);
    setShowPatientModal(true);
  };

  const handleCreateEHR = (appointment) => {
    if (!hasPermission('create_ehr_entries')) {
      alert('Access denied: Insufficient permissions');
      return;
    }

    setSelectedAppointment(appointment);
    setShowEHRModal(true);
  };

  const handleSaveEHR = () => {
    if (!ehrRecord.chiefComplaint || !ehrRecord.diagnosis) {
      alert('Please fill in required fields');
      return;
    }

    // Encrypt EHR data before saving
    const encryptedEHR = DataManager.encryptEHRData({
      ...ehrRecord,
      patientId: selectedAppointment.patientId,
      doctorId: user?.id || 'doc_001',
      encounterId: `ENC_${Date.now()}`,
      encounterDate: new Date().toISOString(),
      digitalSignature: DataManager.createDigitalSignature(ehrRecord, user?.id || 'doc_001')
    });

    // Log EHR creation
    DataManager.createDataAccessLog(
      user?.id || 'doc_001',
      selectedAppointment.patientId,
      'CREATE',
      'CLINICAL',
      'EHR record created'
    );

    console.log('EHR Record Created:', encryptedEHR);
    alert('EHR record saved successfully');
    setShowEHRModal(false);
    setEhrRecord({
      chiefComplaint: '',
      diagnosis: '',
      treatmentPlan: '',
      prescription: '',
      followUpDate: ''
    });
  };

  const filteredPatients = patients.filter(patient =>
    patient.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.phone?.includes(searchTerm) ||
    patient.id?.includes(searchTerm)
  );

  // Module content renderer
  const renderModuleContent = () => {
    switch(activeModule) {
      case 'main':
        return renderMainDashboard();
      case 'appointments':
        return renderOpdAppointments();
      case 'consultations':
        return renderConsultations();
      case 'vitals':
        return renderPatientVitals();
      case 'ipd-rounds':
        return renderIpdRounds();
      case 'ward-notes':
        return renderWardNotes();
      case 'patients':
        return renderMyPatients();
      case 'records':
        return renderMedicalRecords();
      case 'prescriptions':
        return renderPrescriptions();
      case 'lab-orders':
        return renderLabOrders();
      case 'procedures':
        return renderProcedures();
      case 'referrals':
        return renderReferrals();
      case 'teleconsult':
        return renderTeleconsultation();
      case 'billing':
        return renderBillingAbha();
      case 'settings':
        return renderDoctorSettings();
      default:
        return renderMainDashboard();
    }
  };

  // Main Dashboard Module
  const renderMainDashboard = () => (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Welcome, {user?.name || 'Dr. Sharma'}</h1>
            <p className="text-indigo-100">
              {user?.specialization || 'General Medicine'} • NMC: {user?.licenseNumber || 'MD-12345-A'}
            </p>
            <p className="text-sm text-indigo-100 mt-1">
              Hospital: {user?.hospital || 'MedMeeasy Hospital'} • Department: {user?.department || 'General Medicine'}
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="bg-white/10 p-3 rounded-lg">
              <Stethoscope className="h-8 w-8" />
            </div>
            <div className="bg-green-500/20 p-2 rounded-lg flex items-center">
              <Shield className="h-5 w-5 mr-1" />
              <span className="text-sm">NMC Registered</span>
            </div>
          </div>
        </div>
      </div>

      {/* Compliance Alerts */}
      {complianceAlerts.length > 0 && (
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
          <div className="flex items-center mb-3">
            <Bell className="h-5 w-5 text-orange-500 mr-2" />
            <h3 className="font-medium text-orange-800">Compliance Alerts</h3>
          </div>
          <div className="space-y-2">
            {complianceAlerts.map((alert, index) => (
              <div key={index} className="flex items-center justify-between bg-white p-3 rounded border">
                <div className="flex items-center">
                  <AlertCircle className="h-4 w-4 text-orange-500 mr-2" />
                  <div>
                    <span className="font-medium text-gray-900">{alert.type}: </span>
                    <span className="text-gray-700">{alert.message}</span>
                  </div>
                </div>
                <button className="text-orange-600 hover:text-orange-700 text-sm font-medium">
                  {alert.action}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">OPD Appointments</p>
              <p className="text-2xl font-bold text-gray-900">{todayStats.totalAppointments || 0}</p>
            </div>
            <div className="bg-indigo-100 p-3 rounded-lg">
              <Calendar className="h-6 w-6 text-indigo-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">IPD Rounds</p>
              <p className="text-2xl font-bold text-green-600">{todayStats.checkedIn || 0}</p>
              <div className="flex items-center space-x-1 mt-1">
                <Bed className="h-4 w-4 text-green-500" />
                <span className="text-sm text-green-600">Pending</span>
              </div>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <ClipboardList className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">ABHA Registered</p>
              <p className="text-2xl font-bold text-purple-600">{todayStats.completed || 0}</p>
              <div className="flex items-center space-x-1 mt-1">
                <Activity className="h-4 w-4 text-purple-500" />
                <span className="text-sm text-purple-600">Patients</span>
              </div>
            </div>
            <div className="bg-purple-100 p-3 rounded-lg">
              <IndianRupee className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Patients</p>
              <p className="text-2xl font-bold text-blue-600">{todayStats.totalPatients || 0}</p>
              <div className="flex items-center space-x-1 mt-1">
                <Users className="h-4 w-4 text-blue-500" />
                <span className="text-sm text-blue-600">Under Care</span>
              </div>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Lab Results</p>
              <p className="text-2xl font-bold text-orange-600">{todayStats.pendingReports || 0}</p>
              <div className="flex items-center space-x-1 mt-1">
                <Microscope className="h-4 w-4 text-orange-500" />
                <span className="text-sm text-orange-600">Pending</span>
              </div>
            </div>
            <div className="bg-orange-100 p-3 rounded-lg">
              <FlaskConical className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Appointments */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Today's Appointments</h2>
                <p className="text-sm text-gray-600">Manage your patient consultations</p>
              </div>
              <div className="flex items-center space-x-2">
                {appointments.filter(apt => new Date(apt.appointmentDate).toDateString() === new Date().toDateString()).length > 0 ? (
                  <div className="bg-green-100 px-3 py-1 rounded-full">
                    <span className="text-sm font-medium text-green-800">
                      {appointments.filter(apt => new Date(apt.appointmentDate).toDateString() === new Date().toDateString()).length} Today
                    </span>
                  </div>
                ) : (
                  <div className="bg-blue-100 px-3 py-1 rounded-full">
                    <span className="text-sm font-medium text-blue-800">
                      {appointments.length} Upcoming
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          <div className="divide-y divide-gray-100 max-h-96 overflow-y-auto">
            {appointments.length === 0 ? (
              <div className="p-8 text-center text-gray-500">
                <Calendar className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p>No appointments scheduled</p>
              </div>
            ) : (
              // First try to get today's appointments
              (() => {
                const todayAppointments = appointments
                  .filter(apt => new Date(apt.appointmentDate).toDateString() === new Date().toDateString())
                  .sort((a, b) => new Date(a.appointmentDate) - new Date(b.appointmentDate));
                
                // If we have today's appointments, use them; otherwise, show upcoming appointments
                const appointmentsToShow = todayAppointments.length > 0 
                  ? todayAppointments 
                  : appointments
                      .filter(apt => new Date(apt.appointmentDate) >= new Date())
                      .sort((a, b) => new Date(a.appointmentDate) - new Date(b.appointmentDate));
                
                return appointmentsToShow.slice(0, 6);
              })()
              .map((appointment) => {
                  const patient = patients.find(p => p.id === appointment.patientId);
                  return (
                    <div key={appointment.id} className="p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-medical-100 rounded-full flex items-center justify-center">
                            <User className="h-5 w-5 text-medical-600" />
                          </div>
                        <div>
                          <h3 className="font-medium text-gray-900">
                            {appointment.patientName}
                          </h3>
                          <div className="flex items-center space-x-3 text-sm text-gray-600">
                            <span className="flex items-center">
                              <Clock className="h-3 w-3 mr-1" />
                              {appointment.time}
                            </span>
                            <span className="capitalize">{appointment.type || 'Consultation'}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                          {appointment.status.replace('_', ' ')}
                        </span>
                        <div className="flex space-x-1">
                          <button
                            onClick={() => handleViewPatient(patient)}
                            className="p-1 text-gray-400 hover:text-medical-600 transition-colors"
                            title="View Patient"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleCreateEHR(appointment)}
                            className="p-1 text-gray-400 hover:text-green-600 transition-colors"
                            title="Create EHR"
                          >
                            <FileText className="h-4 w-4" />
                          </button>
                          {appointment.status !== 'COMPLETED' && (
                            <button
                              onClick={() => handleCompleteConsultation(appointment.id)}
                              className="p-1 text-gray-400 hover:text-purple-600 transition-colors"
                              title="Complete Consultation"
                            >
                              <CheckCircle className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Patient Search & Management */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Patient Management</h2>
                <p className="text-sm text-gray-600">Search and view patient records</p>
              </div>
              <div className="flex items-center space-x-2">
                <Lock className="h-4 w-4 text-green-500" />
                <span className="text-xs text-green-600">HIPAA Secure</span>
              </div>
            </div>
            
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, ABHA number..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-medical-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="divide-y divide-gray-100 max-h-96 overflow-y-auto">
            {filteredPatients.length === 0 ? (
              <div className="p-8 text-center text-gray-500">
                <Users className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p>No patients found</p>
              </div>
            ) : (
              filteredPatients.slice(0, 8).map((patient) => (
                <div key={patient.id} className="p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <User className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">
                          {patient.name}
                        </h3>
                        <div className="flex items-center space-x-3 text-sm text-gray-600">
                          <span>ID: {patient.id}</span>
                          <span>•</span>
                          <span className="flex items-center">
                            <Heart className="h-3 w-3 mr-1" />
                            {patient.bloodGroup || 'A+'}
                          </span>
                          <span>•</span>
                          <span>{patient.age} yrs</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {patient.ayushmanBharatEligible && (
                        <div className="bg-green-100 px-2 py-1 rounded text-xs text-green-800">
                          ABDM
                        </div>
                      )}
                      <button
                        onClick={() => handleViewPatient(patient)}
                        className="p-2 text-gray-400 hover:text-medical-600 transition-colors"
                        title="View Details"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
      
      {/* Additional Today's Appointments Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Appointments */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900">Today's Appointments</h2>
              <p className="text-sm text-gray-600">Manage your patient consultations</p>
            </div>
            
            <div className="divide-y divide-gray-100">
              {appointments.map((appointment) => (
                <div key={appointment.id} className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-medical-100 rounded-lg flex items-center justify-center">
                        <User className="h-6 w-6 text-medical-600" />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="font-semibold text-gray-900">{appointment.patientName}</h3>
                          <span className="text-sm text-gray-500">({appointment.patientAge} years)</span>
                        </div>
                        
                        <div className="flex items-center space-x-4 text-sm text-gray-600 mb-2">
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{appointment.time}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Phone className="h-4 w-4" />
                            <span>{appointment.patientPhone}</span>
                          </div>
                        </div>
                        
                        <p className="text-sm font-medium text-gray-900 mb-1">{appointment.reason}</p>
                        <p className="text-sm text-gray-600">{appointment.notes}</p>
                      </div>
                    </div>

                    <div className="flex flex-col items-end space-y-2">
                      <div className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                        {appointment.status.replace('-', ' ')}
                      </div>
                      <div className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(appointment.priority)}`}>
                        {appointment.priority} priority
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-2">
                    {appointment.status === 'scheduled' && (
                      <button
                        onClick={() => handlePatientCheckIn(appointment.id)}
                        className="bg-green-50 hover:bg-green-100 text-green-700 font-medium px-4 py-2 rounded-lg text-sm transition-colors"
                      >
                        Check In
                      </button>
                    )}
                    
                    {appointment.status === 'checked-in' && (
                      <button
                        onClick={() => handleStartConsultation(appointment.id)}
                        className="bg-medical-500 hover:bg-medical-600 text-white font-medium px-4 py-2 rounded-lg text-sm transition-colors"
                      >
                        Start Consultation
                      </button>
                    )}
                    
                    {appointment.status === 'in-progress' && (
                      <button
                        onClick={() => handleCompleteConsultation(appointment.id)}
                        className="bg-purple-50 hover:bg-purple-100 text-purple-700 font-medium px-4 py-2 rounded-lg text-sm transition-colors"
                      >
                        Complete
                      </button>
                    )}
                    
                    <button className="bg-gray-50 hover:bg-gray-100 text-gray-700 font-medium px-4 py-2 rounded-lg text-sm transition-colors flex items-center space-x-1">
                      <Edit className="h-4 w-4" />
                      <span>Notes</span>
                    </button>
                    
                    <button 
                      onClick={() => {
                        setSelectedPatient(appointment);
                        setShowPatientModal(true);
                      }}
                      className="bg-blue-50 hover:bg-blue-100 text-blue-700 font-medium px-4 py-2 rounded-lg text-sm transition-colors flex items-center space-x-1"
                    >
                      <Eye className="h-4 w-4" />
                      <span>View</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2">
                <Stethoscope className="h-4 w-4" />
                <span>Start OPD Consultation</span>
              </button>
              
              <button className="w-full bg-blue-50 hover:bg-blue-100 text-blue-700 font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2">
                <Bed className="h-4 w-4" />
                <span>IPD Patient Rounds</span>
              </button>
              
              <button className="w-full bg-green-50 hover:bg-green-100 text-green-700 font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2">
                <IndianRupee className="h-4 w-4" />
                <span>ABHA Verification</span>
              </button>
              
              <button className="w-full bg-orange-50 hover:bg-orange-100 text-orange-700 font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2">
                <MessageSquare className="h-4 w-4" />
                <span>Teleconsultation</span>
              </button>
            </div>
          </div>

          {/* Today's Summary */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Today's Summary</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Hours Scheduled</span>
                <span className="font-medium">6.5 hours</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Average Duration</span>
                <span className="font-medium">27 min</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Next Available</span>
                <span className="font-medium">2:30 PM</span>
              </div>
            </div>
          </div>

          {/* Urgent Alerts */}
          <div className="bg-red-50 border border-red-200 rounded-xl p-6">
            <div className="flex items-center space-x-2 mb-3">
              <AlertCircle className="h-5 w-5 text-red-600" />
              <h3 className="text-lg font-semibold text-red-900">Urgent Alerts</h3>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-red-800">
                Michael Johnson (10:30) - High priority follow-up
              </p>
              <p className="text-sm text-red-800">
                Robert Brown (11:00) - Medication adjustment needed
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Patient Details Modal - DISHA & ABDM Compliant */}
      {showPatientModal && selectedPatient && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Shield className="h-6 w-6 text-green-500" />
                  <h3 className="text-xl font-semibold text-gray-900">Patient Details</h3>
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">
                    DISHA & ABDM Compliant
                  </span>
                </div>
                <button
                  onClick={() => setShowPatientModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
            </div>
            
            <div className="p-6">
              <div className="space-y-6">
                {/* Patient Header */}
                <div className="flex items-center space-x-4 bg-medical-50 p-4 rounded-lg">
                  <div className="w-16 h-16 bg-medical-100 rounded-lg flex items-center justify-center">
                    <User className="h-8 w-8 text-medical-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-semibold text-gray-900">
                      {selectedPatient.firstName} {selectedPatient.lastName}
                    </h4>
                    <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                      <span>Age: {selectedPatient.age || 'N/A'}</span>
                      <span>•</span>
                      <span>Blood Group: {selectedPatient.bloodGroup}</span>
                      <span>•</span>
                      <span>Gender: {selectedPatient.gender}</span>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                      <span>ABHA: {selectedPatient.abhaNumber}</span>
                      {selectedPatient.ayushmanBharatEligible && (
                        <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">
                          Ayushman Bharat Eligible
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                
                {/* Patient Information Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <h5 className="font-medium text-gray-900 mb-2 flex items-center">
                        <Phone className="h-4 w-4 mr-2" />
                        Contact Information
                      </h5>
                      <div className="bg-gray-50 p-3 rounded-lg space-y-2 text-sm">
                        <div>Phone: {selectedPatient.phone}</div>
                        <div>Email: {selectedPatient.email}</div>
                        <div>Address: {selectedPatient.address}</div>
                      </div>
                    </div>
                    
                    <div>
                      <h5 className="font-medium text-gray-900 mb-2 flex items-center">
                        <AlertCircle className="h-4 w-4 mr-2" />
                        Medical Information
                      </h5>
                      <div className="bg-gray-50 p-3 rounded-lg space-y-2 text-sm">
                        <div>Allergies: {selectedPatient.allergies || 'None reported'}</div>
                        <div>Chronic Conditions: {selectedPatient.chronicConditions || 'None'}</div>
                        <div>Current Medications: {selectedPatient.currentMedications || 'None'}</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <h5 className="font-medium text-gray-900 mb-2 flex items-center">
                        <Lock className="h-4 w-4 mr-2" />
                        Emergency Contact
                      </h5>
                      <div className="bg-gray-50 p-3 rounded-lg space-y-2 text-sm">
                        <div>Name: {selectedPatient.emergencyContactName || 'Not provided'}</div>
                        <div>Phone: {selectedPatient.emergencyContactPhone || 'Not provided'}</div>
                        <div>Relation: {selectedPatient.emergencyContactRelation || 'Not provided'}</div>
                      </div>
                    </div>
                    
                    <div>
                      <h5 className="font-medium text-gray-900 mb-2 flex items-center">
                        <FileText className="h-4 w-4 mr-2" />
                        Digital Health
                      </h5>
                      <div className="bg-gray-50 p-3 rounded-lg space-y-2 text-sm">
                        <div>Health ID: {selectedPatient.healthId || 'Not linked'}</div>
                        <div>Status: {selectedPatient.status}</div>
                        <div>Created: {new Date(selectedPatient.createdAt).toLocaleDateString()}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* EHR Creation Modal */}
      {showEHRModal && selectedAppointment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <FileText className="h-6 w-6 text-blue-500" />
                  <h3 className="text-xl font-semibold text-gray-900">Create EHR Record</h3>
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                    ABDM & EHR Standards 2022 Compliant
                  </span>
                </div>
                <button
                  onClick={() => setShowEHRModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
            </div>
            
            <div className="p-6">
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Chief Complaint *
                    </label>
                    <textarea
                      value={ehrRecord.chiefComplaint}
                      onChange={(e) => setEhrRecord(prev => ({ ...prev, chiefComplaint: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-medical-500"
                      rows="3"
                      placeholder="Patient's primary complaint..."
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Diagnosis *
                    </label>
                    <textarea
                      value={ehrRecord.diagnosis}
                      onChange={(e) => setEhrRecord(prev => ({ ...prev, diagnosis: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-medical-500"
                      rows="3"
                      placeholder="Primary and secondary diagnosis..."
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Treatment Plan
                    </label>
                    <textarea
                      value={ehrRecord.treatmentPlan}
                      onChange={(e) => setEhrRecord(prev => ({ ...prev, treatmentPlan: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-medical-500"
                      rows="3"
                      placeholder="Recommended treatment approach..."
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Prescription
                    </label>
                    <textarea
                      value={ehrRecord.prescription}
                      onChange={(e) => setEhrRecord(prev => ({ ...prev, prescription: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-medical-500"
                      rows="3"
                      placeholder="Medications and dosage..."
                    />
                  </div>
                  
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Follow-up Date
                    </label>
                    <input
                      type="date"
                      value={ehrRecord.followUpDate}
                      onChange={(e) => setEhrRecord(prev => ({ ...prev, followUpDate: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-medical-500"
                    />
                  </div>
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Shield className="h-4 w-4" />
                    <span>Record will be encrypted and digitally signed</span>
                  </div>
                  <div className="flex space-x-3">
                    <button
                      onClick={() => setShowEHRModal(false)}
                      className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSaveEHR}
                      className="px-4 py-2 bg-medical-500 text-white rounded-lg hover:bg-medical-600 flex items-center space-x-2"
                    >
                      <FileText className="h-4 w-4" />
                      <span>Save EHR Record</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  // OPD Appointments Module
  const renderOpdAppointments = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">OPD Appointments</h2>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center">
            <Calendar className="h-4 w-4 mr-2" />
            Schedule New
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex items-center">
              <Calendar className="h-5 w-5 text-blue-600 mr-2" />
              <div>
                <p className="text-sm text-blue-600">Today's Appointments</p>
                <p className="text-2xl font-bold text-blue-800">{DummyDataService.doctorOpdAppointments.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
              <div>
                <p className="text-sm text-green-600">Completed</p>
                <p className="text-2xl font-bold text-green-800">{DummyDataService.doctorOpdAppointments.filter(apt => apt.status === 'Completed').length}</p>
              </div>
            </div>
          </div>
          <div className="bg-orange-50 p-4 rounded-lg">
            <div className="flex items-center">
              <Clock className="h-5 w-5 text-orange-600 mr-2" />
              <div>
                <p className="text-sm text-orange-600">In Progress</p>
                <p className="text-2xl font-bold text-orange-800">{DummyDataService.doctorOpdAppointments.filter(apt => apt.status === 'In Progress').length}</p>
              </div>
            </div>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <div className="flex items-center">
              <AlertTriangle className="h-5 w-5 text-purple-600 mr-2" />
              <div>
                <p className="text-sm text-purple-600">High Priority</p>
                <p className="text-2xl font-bold text-purple-800">{DummyDataService.doctorOpdAppointments.filter(apt => apt.priority === 'High').length}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full table-auto">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Time</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Patient</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Type</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Chief Complaint</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Priority</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Status</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {DummyDataService.doctorOpdAppointments.map((appointment) => (
                <tr key={appointment.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{appointment.appointmentTime}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{appointment.patientName}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{appointment.consultationType}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{appointment.chiefComplaint}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      appointment.priority === 'High' ? 'bg-red-100 text-red-800' :
                      appointment.priority === 'Medium' ? 'bg-orange-100 text-orange-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {appointment.priority}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      appointment.status === 'Completed' ? 'bg-green-100 text-green-800' :
                      appointment.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {appointment.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-800">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="text-green-600 hover:text-green-800">
                        <Stethoscope className="h-4 w-4" />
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

  // Patient Vitals Module
  const renderPatientVitals = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Patient Vitals</h2>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center">
            <Activity className="h-4 w-4 mr-2" />
            Record Vitals
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {DummyDataService.patientVitals.map((vital) => (
            <div key={vital.patientId} className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{vital.patientName}</h3>
                  <p className="text-sm text-gray-600">{vital.recordDate} at {vital.recordTime}</p>
                </div>
                <div className="bg-white p-2 rounded-lg">
                  <HeartPulse className="h-6 w-6 text-indigo-600" />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-3 rounded-lg">
                  <p className="text-xs text-gray-500">Blood Pressure</p>
                  <p className="text-lg font-bold text-gray-900">{vital.vitals.bloodPressure.systolic}/{vital.vitals.bloodPressure.diastolic}</p>
                  <p className="text-xs text-gray-500">{vital.vitals.bloodPressure.unit}</p>
                </div>
                <div className="bg-white p-3 rounded-lg">
                  <p className="text-xs text-gray-500">Heart Rate</p>
                  <p className="text-lg font-bold text-gray-900">{vital.vitals.heartRate.value}</p>
                  <p className="text-xs text-gray-500">{vital.vitals.heartRate.unit}</p>
                </div>
                <div className="bg-white p-3 rounded-lg">
                  <p className="text-xs text-gray-500">Temperature</p>
                  <p className="text-lg font-bold text-gray-900">{vital.vitals.temperature.value}</p>
                  <p className="text-xs text-gray-500">{vital.vitals.temperature.unit}</p>
                </div>
                <div className="bg-white p-3 rounded-lg">
                  <p className="text-xs text-gray-500">BMI</p>
                  <p className="text-lg font-bold text-gray-900">{vital.vitals.bmi.value}</p>
                  <p className="text-xs text-gray-500">{vital.vitals.bmi.category}</p>
                </div>
              </div>
              
              <div className="mt-4 text-xs text-gray-600">
                Recorded by: {vital.recordedBy}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Add comprehensive modules for other menu items
  const renderConsultations = () => {
    const consultationData = DummyDataService.doctorOpdAppointments.filter(apt => apt.status === 'Completed');
    
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-xl shadow p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Recent Consultations</h2>
            <div className="flex items-center space-x-2">
              <Search className="h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search consultations..."
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mb-6">
            <div className="bg-indigo-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-indigo-700">Today's Consultations</p>
                  <p className="text-2xl font-bold text-indigo-900">{consultationData.filter(c => c.consultationDate === new Date().toISOString().split('T')[0]).length}</p>
                </div>
                <MessageSquare className="h-8 w-8 text-indigo-600" />
              </div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-green-700">This Week</p>
                  <p className="text-2xl font-bold text-green-900">{consultationData.length}</p>
                </div>
                <Calendar className="h-8 w-8 text-green-600" />
              </div>
            </div>
            <div className="bg-orange-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-orange-700">Follow-ups</p>
                  <p className="text-2xl font-bold text-orange-900">{consultationData.filter(c => c.followUp).length}</p>
                </div>
                <Clock className="h-8 w-8 text-orange-600" />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {consultationData.slice(0, 8).map((consultation) => {
              const patient = DummyDataService.patients.find(p => p.id === consultation.patientId);
              return (
                <div key={consultation.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                        <User className="h-6 w-6 text-indigo-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">{patient?.name || 'Unknown Patient'}</h3>
                        <p className="text-sm text-gray-600">Age: {patient?.age || 'N/A'} • {patient?.gender || 'N/A'}</p>
                        <p className="text-sm text-gray-500">Consultation: {consultation.consultationDate}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          consultation.priority === 'High' ? 'bg-red-100 text-red-800' :
                          consultation.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {consultation.priority || 'Normal'}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-gray-900">{consultation.diagnosis || 'General Checkup'}</p>
                      <p className="text-sm text-gray-500">{consultation.consultationType || 'OPD'}</p>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-gray-100">
                    <p className="text-sm text-gray-700 mb-2">
                      <span className="font-medium">Chief Complaint:</span> {consultation.chiefComplaint || 'Routine checkup'}
                    </p>
                    <p className="text-sm text-gray-700">
                      <span className="font-medium">Treatment:</span> {consultation.treatment || 'Medication prescribed'}
                    </p>
                    {consultation.followUp && (
                      <div className="mt-2 flex items-center text-sm text-orange-600">
                        <Clock className="h-4 w-4 mr-1" />
                        Follow-up required: {consultation.followUpDate}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const renderIpdRounds = () => {
    const ipdRounds = DummyDataService.doctorIpdRounds;
    
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-xl shadow p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">IPD Rounds</h2>
            <div className="flex items-center space-x-2">
              <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center">
                <Plus className="h-4 w-4 mr-2" />
                Add Round
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-700">Total Patients</p>
                  <p className="text-2xl font-bold text-blue-900">{ipdRounds.length}</p>
                </div>
                <Bed className="h-8 w-8 text-blue-600" />
              </div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-green-700">Stable</p>
                  <p className="text-2xl font-bold text-green-900">{ipdRounds.filter(r => r.condition === 'Stable').length}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-yellow-700">Monitoring</p>
                  <p className="text-2xl font-bold text-yellow-900">{ipdRounds.filter(r => r.condition === 'Under Observation').length}</p>
                </div>
                <Eye className="h-8 w-8 text-yellow-600" />
              </div>
            </div>
            <div className="bg-red-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-red-700">Critical</p>
                  <p className="text-2xl font-bold text-red-900">{ipdRounds.filter(r => r.condition === 'Critical').length}</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-red-600" />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {ipdRounds.map((round) => {
              const patient = DummyDataService.patients.find(p => p.id === round.patientId);
              return (
                <div key={round.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                        <Bed className="h-6 w-6 text-purple-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">{patient?.name || 'Unknown Patient'}</h3>
                        <p className="text-sm text-gray-600">Ward: {round.ward} • Bed: {round.bedNumber}</p>
                        <p className="text-sm text-gray-500">Admitted: {round.admissionDate}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        round.condition === 'Critical' ? 'bg-red-100 text-red-800' :
                        round.condition === 'Under Observation' ? 'bg-yellow-100 text-yellow-800' :
                        round.condition === 'Stable' ? 'bg-green-100 text-green-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {round.condition}
                      </span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-sm font-medium text-gray-700">Diagnosis</p>
                      <p className="text-sm text-gray-900">{round.diagnosis}</p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-sm font-medium text-gray-700">Last Round</p>
                      <p className="text-sm text-gray-900">{round.lastRound}</p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-sm font-medium text-gray-700">Next Round</p>
                      <p className="text-sm text-gray-900">{round.nextRound}</p>
                    </div>
                  </div>

                  <div className="bg-blue-50 p-3 rounded-lg">
                    <p className="text-sm font-medium text-blue-700 mb-1">Current Notes</p>
                    <p className="text-sm text-blue-900">{round.notes}</p>
                  </div>

                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                    <div className="flex items-center text-sm text-gray-600">
                      <Clock className="h-4 w-4 mr-1" />
                      Day {round.dayOfStay} of stay
                    </div>
                    <div className="flex space-x-2">
                      <button className="text-indigo-600 hover:text-indigo-700 text-sm font-medium flex items-center">
                        <Edit className="h-4 w-4 mr-1" />
                        Update
                      </button>
                      <button className="text-gray-600 hover:text-gray-700 text-sm font-medium flex items-center">
                        <FileText className="h-4 w-4 mr-1" />
                        Notes
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const renderWardNotes = () => {
    const wardNotes = DummyDataService.wardNotes;
    
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-xl shadow p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Ward Notes</h2>
            <div className="flex items-center space-x-2">
              <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center">
                <Plus className="h-4 w-4 mr-2" />
                Add Note
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-indigo-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-indigo-700">Today's Notes</p>
                  <p className="text-2xl font-bold text-indigo-900">{wardNotes.filter(n => n.date === new Date().toISOString().split('T')[0]).length}</p>
                </div>
                <FileText className="h-8 w-8 text-indigo-600" />
              </div>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-yellow-700">Urgent Notes</p>
                  <p className="text-2xl font-bold text-yellow-900">{wardNotes.filter(n => n.priority === 'Urgent').length}</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-yellow-600" />
              </div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-green-700">Follow-ups</p>
                  <p className="text-2xl font-bold text-green-900">{wardNotes.filter(n => n.followUpRequired).length}</p>
                </div>
                <Clock className="h-8 w-8 text-green-600" />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {wardNotes.map((note) => {
              const patient = DummyDataService.patients.find(p => p.id === note.patientId);
              return (
                <div key={note.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start space-x-4">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <FileText className="h-5 w-5 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="font-medium text-gray-900">{patient?.name || 'Unknown Patient'}</h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            note.priority === 'Urgent' ? 'bg-red-100 text-red-800' :
                            note.priority === 'Important' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-green-100 text-green-800'
                          }`}>
                            {note.priority}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">Ward: {note.ward} • Bed: {note.bedNumber}</p>
                        <p className="text-sm text-gray-700 mb-3">{note.note}</p>
                        
                        {note.nursingObservations && (
                          <div className="bg-blue-50 p-3 rounded-lg mb-3">
                            <p className="text-sm font-medium text-blue-700 mb-1">Nursing Observations</p>
                            <p className="text-sm text-blue-900">{note.nursingObservations}</p>
                          </div>
                        )}

                        {note.vitalSigns && (
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-3">
                            <div className="bg-gray-50 p-2 rounded">
                              <p className="text-xs text-gray-600">BP</p>
                              <p className="text-sm font-medium">{note.vitalSigns.bloodPressure}</p>
                            </div>
                            <div className="bg-gray-50 p-2 rounded">
                              <p className="text-xs text-gray-600">HR</p>
                              <p className="text-sm font-medium">{note.vitalSigns.heartRate}</p>
                            </div>
                            <div className="bg-gray-50 p-2 rounded">
                              <p className="text-xs text-gray-600">Temp</p>
                              <p className="text-sm font-medium">{note.vitalSigns.temperature}°F</p>
                            </div>
                            <div className="bg-gray-50 p-2 rounded">
                              <p className="text-xs text-gray-600">SpO2</p>
                              <p className="text-sm font-medium">{note.vitalSigns.oxygenSaturation}%</p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-sm text-gray-500">{note.date}</p>
                      <p className="text-sm text-gray-500">{note.time}</p>
                      <p className="text-xs text-gray-400 mt-1">by {note.addedBy}</p>
                    </div>
                  </div>

                  {note.followUpRequired && (
                    <div className="bg-orange-50 p-3 rounded-lg">
                      <div className="flex items-center text-sm text-orange-700">
                        <Clock className="h-4 w-4 mr-2" />
                        <span className="font-medium">Follow-up required:</span>
                        <span className="ml-1">{note.followUpDate} at {note.followUpTime}</span>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                    <div className="flex items-center text-sm text-gray-600">
                      <span className="font-medium">Note Type:</span>
                      <span className="ml-1">{note.noteType}</span>
                    </div>
                    <div className="flex space-x-2">
                      <button className="text-indigo-600 hover:text-indigo-700 text-sm font-medium flex items-center">
                        <Edit className="h-4 w-4 mr-1" />
                        Edit
                      </button>
                      <button className="text-gray-600 hover:text-gray-700 text-sm font-medium flex items-center">
                        <Eye className="h-4 w-4 mr-1" />
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const renderMyPatients = () => {
    const filteredPatients = DummyDataService.patients.filter(patient => {
      const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           patient.id.toLowerCase().includes(searchTerm.toLowerCase());
      
      if (selectedFilter === 'all') return matchesSearch;
      if (selectedFilter === 'critical') return matchesSearch && patient.medicalHistory.some(h => h.includes('Critical'));
      if (selectedFilter === 'chronic') return matchesSearch && patient.medicalHistory.length > 0;
      if (selectedFilter === 'recent') return matchesSearch && new Date(patient.lastVisit) > new Date(Date.now() - 7*24*60*60*1000);
      
      return matchesSearch;
    });
    
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-xl shadow p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">My Patients</h2>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Search className="h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search patients..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <select
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="all">All Patients</option>
                <option value="critical">Critical</option>
                <option value="chronic">Chronic Conditions</option>
                <option value="recent">Recent Visits</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-700">Total Patients</p>
                  <p className="text-2xl font-bold text-blue-900">{DummyDataService.patients.length}</p>
                </div>
                <Users className="h-8 w-8 text-blue-600" />
              </div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-green-700">Recent Visits</p>
                  <p className="text-2xl font-bold text-green-900">{DummyDataService.patients.filter(p => new Date(p.lastVisit) > new Date(Date.now() - 7*24*60*60*1000)).length}</p>
                </div>
                <Calendar className="h-8 w-8 text-green-600" />
              </div>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-yellow-700">Chronic Conditions</p>
                  <p className="text-2xl font-bold text-yellow-900">{DummyDataService.patients.filter(p => p.medicalHistory.length > 0).length}</p>
                </div>
                <Heart className="h-8 w-8 text-yellow-600" />
              </div>
            </div>
            <div className="bg-red-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-red-700">ABHA Registered</p>
                  <p className="text-2xl font-bold text-red-900">{DummyDataService.patients.filter(p => p.abhaId).length}</p>
                </div>
                <Shield className="h-8 w-8 text-red-600" />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {filteredPatients.map((patient) => {
              const lastAppointment = DummyDataService.appointments.find(apt => apt.patientId === patient.id);
              const hasInsurance = patient.insuranceId ? true : false;
              
              return (
                <div key={patient.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-4">
                      <div className="w-14 h-14 bg-indigo-100 rounded-full flex items-center justify-center">
                        <User className="h-7 w-7 text-indigo-600" />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="font-medium text-gray-900">{patient.name}</h3>
                          {patient.abhaId && (
                            <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">ABHA</span>
                          )}
                          {hasInsurance && (
                            <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">Insured</span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600">
                          Age: {patient.age} • {patient.gender} • Blood Group: {patient.bloodGroup}
                        </p>
                        <p className="text-sm text-gray-500">ID: {patient.id} • Last Visit: {patient.lastVisit}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-2 mb-2">
                        <Phone className="h-4 w-4 text-gray-400" />
                        <span className="text-sm text-gray-600">{patient.phoneNumber}</span>
                      </div>
                      <div className="flex space-x-2">
                        <button className="text-indigo-600 hover:text-indigo-700 text-sm font-medium">
                          View Details
                        </button>
                        <button className="text-green-600 hover:text-green-700 text-sm font-medium">
                          Consult
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-sm font-medium text-gray-700 mb-1">Medical History</p>
                      <div className="flex flex-wrap gap-1">
                        {patient.medicalHistory.length > 0 ? (
                          patient.medicalHistory.map((condition, index) => (
                            <span key={index} className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full">
                              {condition}
                            </span>
                          ))
                        ) : (
                          <span className="text-sm text-gray-500">No significant history</span>
                        )}
                      </div>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-sm font-medium text-gray-700 mb-1">Current Medications</p>
                      <div className="flex flex-wrap gap-1">
                        {patient.currentMedications.length > 0 ? (
                          patient.currentMedications.map((medication, index) => (
                            <span key={index} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                              {medication}
                            </span>
                          ))
                        ) : (
                          <span className="text-sm text-gray-500">No current medications</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {patient.allergies.length > 0 && (
                    <div className="bg-red-50 p-3 rounded-lg mb-3">
                      <p className="text-sm font-medium text-red-700 mb-1">Allergies</p>
                      <div className="flex flex-wrap gap-1">
                        {patient.allergies.map((allergy, index) => (
                          <span key={index} className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full">
                            <AlertTriangle className="h-3 w-3 inline mr-1" />
                            {allergy}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span className="truncate max-w-xs">{patient.address}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <button className="text-purple-600 hover:text-purple-700 text-sm font-medium flex items-center">
                        <FileText className="h-4 w-4 mr-1" />
                        Records
                      </button>
                      <button className="text-orange-600 hover:text-orange-700 text-sm font-medium flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        Appointments
                      </button>
                      <button className="text-green-600 hover:text-green-700 text-sm font-medium flex items-center">
                        <Stethoscope className="h-4 w-4 mr-1" />
                        Prescribe
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const renderMedicalRecords = () => {
    const medicalRecords = DummyDataService.clinicEmrRecords;
    
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-xl shadow p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Medical Records</h2>
            <div className="flex items-center space-x-2">
              <Search className="h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search records..."
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-purple-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-purple-700">Total Records</p>
                  <p className="text-2xl font-bold text-purple-900">{medicalRecords.length}</p>
                </div>
                <FileText className="h-8 w-8 text-purple-600" />
              </div>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-700">Recent Updates</p>
                  <p className="text-2xl font-bold text-blue-900">{medicalRecords.filter(r => new Date(r.lastUpdated) > new Date(Date.now() - 7*24*60*60*1000)).length}</p>
                </div>
                <Activity className="h-8 w-8 text-blue-600" />
              </div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-green-700">Lab Results</p>
                  <p className="text-2xl font-bold text-green-900">{medicalRecords.filter(r => r.recordType === 'Lab Result').length}</p>
                </div>
                <Microscope className="h-8 w-8 text-green-600" />
              </div>
            </div>
            <div className="bg-orange-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-orange-700">Imaging</p>
                  <p className="text-2xl font-bold text-orange-900">{medicalRecords.filter(r => r.recordType === 'Imaging').length}</p>
                </div>
                <Eye className="h-8 w-8 text-orange-600" />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {medicalRecords.map((record) => {
              const patient = DummyDataService.patients.find(p => p.id === record.patientId);
              return (
                <div key={record.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start space-x-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        record.recordType === 'Lab Result' ? 'bg-green-100' :
                        record.recordType === 'Imaging' ? 'bg-blue-100' :
                        record.recordType === 'Prescription' ? 'bg-purple-100' :
                        'bg-gray-100'
                      }`}>
                        {record.recordType === 'Lab Result' ? <Microscope className="h-5 w-5 text-green-600" /> :
                         record.recordType === 'Imaging' ? <Eye className="h-5 w-5 text-blue-600" /> :
                         record.recordType === 'Prescription' ? <FileText className="h-5 w-5 text-purple-600" /> :
                         <Clipboard className="h-5 w-5 text-gray-600" />}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="font-medium text-gray-900">{patient?.name || 'Unknown Patient'}</h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            record.recordType === 'Lab Result' ? 'bg-green-100 text-green-800' :
                            record.recordType === 'Imaging' ? 'bg-blue-100 text-blue-800' :
                            record.recordType === 'Prescription' ? 'bg-purple-100 text-purple-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {record.recordType}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{record.title}</p>
                        <div className="bg-gray-50 p-3 rounded-lg mb-3">
                          <p className="text-sm text-gray-700">{record.summary}</p>
                        </div>
                        
                        {record.findings && (
                          <div className="bg-blue-50 p-3 rounded-lg mb-3">
                            <p className="text-sm font-medium text-blue-700 mb-1">Key Findings</p>
                            <ul className="text-sm text-blue-900 space-y-1">
                              {record.findings.map((finding, index) => (
                                <li key={index} className="flex items-start">
                                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                                  {finding}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {record.recommendations && (
                          <div className="bg-green-50 p-3 rounded-lg">
                            <p className="text-sm font-medium text-green-700 mb-1">Recommendations</p>
                            <ul className="text-sm text-green-900 space-y-1">
                              {record.recommendations.map((rec, index) => (
                                <li key={index} className="flex items-start">
                                  <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 mr-2 flex-shrink-0" />
                                  {rec}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-sm text-gray-500">{record.date}</p>
                      <p className="text-xs text-gray-400 mt-1">Updated: {record.lastUpdated}</p>
                      <div className="mt-2 flex items-center space-x-1">
                        {record.status === 'Normal' && (
                          <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">Normal</span>
                        )}
                        {record.status === 'Abnormal' && (
                          <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full">Abnormal</span>
                        )}
                        {record.status === 'Pending' && (
                          <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">Pending</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <div className="flex items-center text-sm text-gray-600">
                      <span className="font-medium">Provider:</span>
                      <span className="ml-1">{record.provider}</span>
                    </div>
                    <div className="flex space-x-2">
                      <button className="text-indigo-600 hover:text-indigo-700 text-sm font-medium flex items-center">
                        <Eye className="h-4 w-4 mr-1" />
                        View Full
                      </button>
                      <button className="text-green-600 hover:text-green-700 text-sm font-medium flex items-center">
                        <FileText className="h-4 w-4 mr-1" />
                        Download
                      </button>
                      {record.followUpRequired && (
                        <button className="text-orange-600 hover:text-orange-700 text-sm font-medium flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          Follow-up
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const renderPrescriptions = () => {
    const prescriptions = DummyDataService.doctorPrescriptions;
    
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-xl shadow p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Prescriptions</h2>
            <div className="flex items-center space-x-2">
              <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center">
                <Plus className="h-4 w-4 mr-2" />
                New Prescription
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-indigo-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-indigo-700">Total Prescriptions</p>
                  <p className="text-2xl font-bold text-indigo-900">{prescriptions.length}</p>
                </div>
                <FileText className="h-8 w-8 text-indigo-600" />
              </div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-green-700">Active</p>
                  <p className="text-2xl font-bold text-green-900">{prescriptions.filter(p => p.status === 'Active').length}</p>
                </div>
                <Activity className="h-8 w-8 text-green-600" />
              </div>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-yellow-700">Pending Refill</p>
                  <p className="text-2xl font-bold text-yellow-900">{prescriptions.filter(p => p.refillStatus === 'Pending').length}</p>
                </div>
                <Clock className="h-8 w-8 text-yellow-600" />
              </div>
            </div>
            <div className="bg-red-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-red-700">Expired</p>
                  <p className="text-2xl font-bold text-red-900">{prescriptions.filter(p => new Date(p.expiryDate) < new Date()).length}</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-red-600" />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {prescriptions.map((prescription) => {
              const patient = DummyDataService.patients.find(p => p.id === prescription.patientId);
              const isExpired = new Date(prescription.expiryDate) < new Date();
              
              return (
                <div key={prescription.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                        <FileText className="h-6 w-6 text-purple-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="font-medium text-gray-900">{patient?.name || 'Unknown Patient'}</h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            prescription.status === 'Active' ? 'bg-green-100 text-green-800' :
                            prescription.status === 'Completed' ? 'bg-blue-100 text-blue-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {prescription.status}
                          </span>
                          {isExpired && (
                            <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full">Expired</span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mb-2">
                          Prescription Date: {prescription.prescriptionDate} • Patient ID: {prescription.patientId}
                        </p>
                        <div className="bg-gray-50 p-3 rounded-lg mb-3">
                          <p className="text-sm font-medium text-gray-700 mb-1">Diagnosis</p>
                          <p className="text-sm text-gray-900">{prescription.diagnosis}</p>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">Valid Until</p>
                      <p className={`text-sm font-medium ${isExpired ? 'text-red-600' : 'text-gray-900'}`}>
                        {prescription.expiryDate}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 mb-4">
                    <p className="text-sm font-medium text-gray-700">Medications:</p>
                    {prescription.medications.map((medication, index) => (
                      <div key={index} className="bg-blue-50 p-3 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-blue-900">{medication.name}</h4>
                          <span className="text-sm text-blue-700">{medication.strength}</span>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                          <div>
                            <p className="text-blue-600 font-medium">Dosage</p>
                            <p className="text-blue-900">{medication.dosage}</p>
                          </div>
                          <div>
                            <p className="text-blue-600 font-medium">Frequency</p>
                            <p className="text-blue-900">{medication.frequency}</p>
                          </div>
                          <div>
                            <p className="text-blue-600 font-medium">Duration</p>
                            <p className="text-blue-900">{medication.duration}</p>
                          </div>
                          <div>
                            <p className="text-blue-600 font-medium">Route</p>
                            <p className="text-blue-900">{medication.route}</p>
                          </div>
                        </div>
                        {medication.instructions && (
                          <div className="mt-2 pt-2 border-t border-blue-200">
                            <p className="text-blue-600 font-medium text-sm">Instructions</p>
                            <p className="text-blue-900 text-sm">{medication.instructions}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {prescription.specialInstructions && (
                    <div className="bg-yellow-50 p-3 rounded-lg mb-4">
                      <p className="text-sm font-medium text-yellow-700 mb-1">Special Instructions</p>
                      <p className="text-sm text-yellow-900">{prescription.specialInstructions}</p>
                    </div>
                  )}

                  {prescription.followUpDate && (
                    <div className="bg-green-50 p-3 rounded-lg mb-4">
                      <div className="flex items-center text-sm text-green-700">
                        <Calendar className="h-4 w-4 mr-2" />
                        <span className="font-medium">Follow-up scheduled:</span>
                        <span className="ml-1">{prescription.followUpDate}</span>
                      </div>
                      {prescription.followUpInstructions && (
                        <p className="text-sm text-green-900 mt-1">{prescription.followUpInstructions}</p>
                      )}
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <div className="flex items-center text-sm text-gray-600">
                      {prescription.refillsRemaining !== undefined && (
                        <>
                          <span className="font-medium">Refills remaining:</span>
                          <span className="ml-1">{prescription.refillsRemaining}</span>
                        </>
                      )}
                    </div>
                    <div className="flex space-x-2">
                      <button className="text-indigo-600 hover:text-indigo-700 text-sm font-medium flex items-center">
                        <Edit className="h-4 w-4 mr-1" />
                        Edit
                      </button>
                      <button className="text-green-600 hover:text-green-700 text-sm font-medium flex items-center">
                        <FileText className="h-4 w-4 mr-1" />
                        Print
                      </button>
                      <button className="text-purple-600 hover:text-purple-700 text-sm font-medium flex items-center">
                        <Plus className="h-4 w-4 mr-1" />
                        Refill
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const renderLabOrders = () => {
    const labOrders = DummyDataService.doctorLabOrders;
    
    return (
      <div className="bg-white rounded-xl shadow p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Lab Orders</h2>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center">
            <Plus className="h-4 w-4 mr-2" />
            New Order
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-700">Total Orders</p>
                <p className="text-2xl font-bold text-blue-900">{labOrders.length}</p>
              </div>
              <Microscope className="h-8 w-8 text-blue-600" />
            </div>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-yellow-700">Pending</p>
                <p className="text-2xl font-bold text-yellow-900">{labOrders.filter(o => o.status === 'Pending').length}</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-600" />
            </div>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-700">Completed</p>
                <p className="text-2xl font-bold text-green-900">{labOrders.filter(o => o.status === 'Completed').length}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </div>
          <div className="bg-red-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-red-700">Urgent</p>
                <p className="text-2xl font-bold text-red-900">{labOrders.filter(o => o.priority === 'Urgent').length}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-600" />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {labOrders.map((order) => {
            const patient = DummyDataService.patients.find(p => p.id === order.patientId);
            return (
              <div key={order.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <Microscope className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">{patient?.name || 'Unknown Patient'}</h3>
                      <p className="text-sm text-gray-600">Order #{order.orderNumber} • {order.orderDate}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      order.priority === 'Urgent' ? 'bg-red-100 text-red-800' :
                      order.priority === 'ASAP' ? 'bg-orange-100 text-orange-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {order.priority}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      order.status === 'Completed' ? 'bg-green-100 text-green-800' :
                      order.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg mb-3">
                  <p className="text-sm font-medium text-gray-700 mb-1">Tests Ordered</p>
                  <div className="flex flex-wrap gap-2">
                    {order.tests.map((test, index) => (
                      <span key={index} className="bg-white px-2 py-1 rounded text-sm text-gray-700 border">
                        {test.testName} ({test.urgency}) - ₹{test.cost}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>Expected Results: {order.expectedDate}</span>
                  <div className="flex space-x-2">
                    <button className="text-indigo-600 hover:text-indigo-700 font-medium">View Results</button>
                    <button className="text-green-600 hover:text-green-700 font-medium">Download</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderProcedures = () => {
    const procedures = DummyDataService.doctorProcedures;
    return (
      <div className="bg-white rounded-xl shadow p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Procedures</h2>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center">
            <Plus className="h-4 w-4 mr-2" />
            Schedule Procedure
          </button>
        </div>
        <div className="space-y-4">
          {procedures.map((procedure) => {
            const patient = DummyDataService.patients.find(p => p.id === procedure.patientId);
            return (
              <div key={procedure.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                      <Activity className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">{patient?.name}</h3>
                      <p className="text-sm text-gray-600">{procedure.procedureName}</p>
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    procedure.status === 'Completed' ? 'bg-green-100 text-green-800' :
                    procedure.status === 'Scheduled' ? 'bg-blue-100 text-blue-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {procedure.status}
                  </span>
                </div>
                <p className="text-sm text-gray-700 mb-2">{procedure.description}</p>
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>Date: {procedure.procedureDate} • Duration: {procedure.estimatedDuration}</span>
                  <button className="text-indigo-600 hover:text-indigo-700 font-medium">View Details</button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderReferrals = () => {
    const referrals = DummyDataService.doctorReferrals;
    return (
      <div className="bg-white rounded-xl shadow p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Referrals</h2>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center">
            <Plus className="h-4 w-4 mr-2" />
            New Referral
          </button>
        </div>
        <div className="space-y-4">
          {referrals.map((referral) => {
            const patient = DummyDataService.patients.find(p => p.id === referral.patientId);
            return (
              <div key={referral.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <User className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">{patient?.name}</h3>
                      <p className="text-sm text-gray-600">To: {referral.referredTo} ({referral.specialization})</p>
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    referral.status === 'Completed' ? 'bg-green-100 text-green-800' :
                    referral.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {referral.status}
                  </span>
                </div>
                <p className="text-sm text-gray-700 mb-2">Reason: {referral.reason}</p>
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>Date: {referral.referralDate} • Priority: {referral.priority}</span>
                  <button className="text-indigo-600 hover:text-indigo-700 font-medium">Track Status</button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderTeleconsultation = () => {
    const teleconsults = DummyDataService.teleconsultations;
    return (
      <div className="bg-white rounded-xl shadow p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Teleconsultation</h2>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center">
            <Plus className="h-4 w-4 mr-2" />
            Start Session
          </button>
        </div>
        <div className="space-y-4">
          {teleconsults.slice(0, 6).map((consult) => {
            const patient = DummyDataService.patients.find(p => p.id === consult.patientId);
            return (
              <div key={consult.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <MessageSquare className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">{patient?.name}</h3>
                      <p className="text-sm text-gray-600">{consult.consultationType} • {consult.scheduledTime}</p>
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    consult.status === 'Completed' ? 'bg-green-100 text-green-800' :
                    consult.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {consult.status}
                  </span>
                </div>
                <p className="text-sm text-gray-700 mb-2">Chief Complaint: {consult.chiefComplaint}</p>
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>Duration: {consult.duration} • Platform: {consult.platform}</span>
                  <button className="text-indigo-600 hover:text-indigo-700 font-medium">
                    {consult.status === 'Scheduled' ? 'Join' : 'View Notes'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderBillingAbha = () => {
    return (
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Billing & ABHA</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="font-medium text-blue-900 mb-2">Today's Revenue</h3>
            <p className="text-2xl font-bold text-blue-700">₹{DummyDataService.getDashboardStats().revenue.toLocaleString()}</p>
            <p className="text-sm text-blue-600">From {DummyDataService.getDashboardStats().todayAppointments} consultations</p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <h3 className="font-medium text-green-900 mb-2">ABHA Registrations</h3>
            <p className="text-2xl font-bold text-green-700">{DummyDataService.patients.filter(p => p.abhaId).length}</p>
            <p className="text-sm text-green-600">Total registered patients</p>
          </div>
        </div>
        <div className="mt-6 space-y-3">
          <h3 className="font-medium text-gray-900">Recent Billing</h3>
          {DummyDataService.billingRecords.slice(0, 5).map((bill) => (
            <div key={bill.id} className="flex items-center justify-between p-3 border rounded-lg">
              <div>
                <p className="font-medium">{DummyDataService.patients.find(p => p.id === bill.patientId)?.name}</p>
                <p className="text-sm text-gray-600">Invoice #{bill.invoiceNumber}</p>
              </div>
              <div className="text-right">
                <p className="font-medium">₹{bill.totalAmount}</p>
                <p className={`text-sm ${bill.paymentStatus === 'Paid' ? 'text-green-600' : 'text-red-600'}`}>
                  {bill.paymentStatus}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderDoctorSettings = () => (
    <div className="bg-white rounded-xl shadow p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Doctor Settings</h2>
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h3 className="font-medium text-gray-900">Profile Information</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700">Full Name</label>
                <input type="text" defaultValue="Dr. Rajesh Sharma" className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Specialization</label>
                <input type="text" defaultValue="General Medicine" className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">License Number</label>
                <input type="text" defaultValue="MD-12345-A" className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2" />
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="font-medium text-gray-900">Preferences</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Email Notifications</span>
                <input type="checkbox" defaultChecked className="rounded" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">SMS Alerts</span>
                <input type="checkbox" defaultChecked className="rounded" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Teleconsultation</span>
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

export default DoctorDashboard;