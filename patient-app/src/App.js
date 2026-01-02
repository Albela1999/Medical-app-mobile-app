import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import IntegratedBookAppointment from './pages/IntegratedBookAppointment';
import MyAppointments from './pages/EnhancedMyAppointments';
import DoctorAvailability from './pages/DoctorAvailability';
import VerificationEmailSent from './pages/VerificationEmailSent';
import VerifyEmail from './pages/VerifyEmail';

// Registration Pages (ABDM, HPR, HFR & DPDP Act Compliant)
import PatientRegistration from './pages/PatientRegistration';
import DoctorRegistration from './pages/DoctorRegistration';
import FacilityRegistration from './pages/FacilityRegistration';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/book" element={<IntegratedBookAppointment />} />
            <Route path="/appointments" element={<MyAppointments />} />
            <Route path="/doctors" element={<DoctorAvailability />} />
            <Route path="/verification-sent" element={<VerificationEmailSent />} />
            <Route path="/verify-email" element={<VerifyEmail />} />
            
            {/* Registration Routes - Compliance Enabled */}
            <Route path="/register/patient" element={<PatientRegistration />} />
            <Route path="/register/doctor" element={<DoctorRegistration />} />
            <Route path="/register/facility" element={<FacilityRegistration />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;