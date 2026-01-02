import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./contexts/AuthContext";

import RoleSelectionPage from "./components/RoleSelectionPage";
import SecureLogin from "./components/SecureLogin";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

import DoctorDashboard from "./pages/DoctorDashboard";
import HospitalManagement from "./pages/HospitalManagement";
import ClinicAdmin from "./pages/ClinicAdmin";
import DiagnosticCenter from "./pages/DiagnosticCenter";

import DoctorRegistration from "./pages/DoctorRegistration";
import FacilityRegistration from "./pages/FacilityRegistration";
import FacilityApproval from "./clinic/facility/pages/FacilityApprovalPage";

import ViewInvoice from "./clinic/billing/pages/ViewInvoice";

/* ----------------------------------------
   AUTHENTICATED APP CONTENT
---------------------------------------- */
const AppContent = () => {
  const { isAuthenticated, user, loading, logout } = useAuth();
  const [selectedRole, setSelectedRole] = useState(null);
  const [showLogin, setShowLogin] = useState(false);

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    setShowLogin(true);
  };

  const handleBackToRoleSelection = () => {
    setSelectedRole(null);
    setShowLogin(false);
  };

  const handleLogout = () => {
    logout("User initiated logout");
    setSelectedRole(null);
    setShowLogin(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-medical-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading secure session...</p>
        </div>
      </div>
    );
  }

  /* Normalize role safely */
  const currentRole =
    user?.role?.toLowerCase()?.replace("_", "-") ||
    selectedRole?.id ||
    "clinic-admin";

  /* ----------------------------------------
     PUBLIC ROUTES (NOT AUTHENTICATED)
  ---------------------------------------- */
  if (!isAuthenticated) {
    return (
      <Routes>
        {/* Registration */}
        <Route path="/register/doctor" element={<DoctorRegistration />} />
        <Route path="/register/facility" element={<FacilityRegistration />} />

        {/* Login */}
        <Route
          path="/login"
          element={
            <SecureLogin
              selectedRole={selectedRole}
              onRoleSelect={handleRoleSelect}
              onBackToRoleSelection={handleBackToRoleSelection}
            />
          }
        />

        {/* Landing */}
        <Route
          path="/"
          element={
            !showLogin ? (
              <RoleSelectionPage onRoleSelect={handleRoleSelect} />
            ) : (
              <SecureLogin
                selectedRole={selectedRole}
                onRoleSelect={handleRoleSelect}
                onBackToRoleSelection={handleBackToRoleSelection}
              />
            )
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    );
  }

  /* ----------------------------------------
     AUTHENTICATED LAYOUT
  ---------------------------------------- */
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar userRole={currentRole} user={user} />

      <div className="flex-1 flex flex-col">
        <Header userRole={currentRole} user={user} onLogout={handleLogout} />

        <main className="flex-1 p-6">
          <Routes>
            {/* Root Redirect */}
            <Route
              path="/"
              element={
                currentRole === "doctor" ? (
                  <Navigate to="/dashboard" replace />
                ) : currentRole === "hospital-admin" ? (
                  <Navigate to="/management" replace />
                ) : currentRole === "diagnostic-center" ? (
                  <Navigate to="/diagnostic" replace />
                ) : (
                  <Navigate to="/clinic" replace />
                )
              }
            />

            {/* Doctor */}
            <Route
              path="/dashboard"
              element={
                currentRole === "doctor" ? (
                  <DoctorDashboard user={user} />
                ) : (
                  <Navigate to="/" replace />
                )
              }
            />
            <Route
              path="/dashboard/:moduleId"
              element={
                currentRole === "doctor" ? (
                  <DoctorDashboard user={user} />
                ) : (
                  <Navigate to="/" replace />
                )
              }
            />

            {/* Hospital */}
            <Route
              path="/management"
              element={
                currentRole === "hospital-admin" ? (
                  <HospitalManagement user={user} />
                ) : (
                  <Navigate to="/" replace />
                )
              }
            />
            <Route
              path="/management/:moduleId"
              element={
                currentRole === "hospital-admin" ? (
                  <HospitalManagement user={user} />
                ) : (
                  <Navigate to="/" replace />
                )
              }
            />

            {/* Clinic */}
            <Route
              path="/clinic"
              element={
                currentRole === "clinic-admin" ? (
                  <ClinicAdmin user={user} />
                ) : (
                  <Navigate to="/" replace />
                )
              }
            />
            <Route
              path="/clinic/:moduleId"
              element={
                currentRole === "clinic-admin" ? (
                  <ClinicAdmin user={user} />
                ) : (
                  <Navigate to="/" replace />
                )
              }
            />

            {/* Diagnostic */}
            <Route
              path="/diagnostic"
              element={
                currentRole === "diagnostic-center" ? (
                  <DiagnosticCenter user={user} />
                ) : (
                  <Navigate to="/" replace />
                )
              }
            />
            <Route
              path="/diagnostic/:moduleId"
              element={
                currentRole === "diagnostic-center" ? (
                  <DiagnosticCenter user={user} />
                ) : (
                  <Navigate to="/" replace />
                )
              }
            />

            {/* ⭐ Invoice View (Standalone Page) */}
            <Route path="/clinic/billing/view/:id" element={<ViewInvoice />} />

            {/* Facility Approval */}
            <Route
              path="/facility-approval"
              element={
                ["hospital-admin", "clinic-admin", "diagnostic-center"].includes(
                  currentRole
                ) ? (
                  <FacilityApproval user={user} />
                ) : (
                  <Navigate to="/" replace />
                )
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

/* ----------------------------------------
   APP ROOT
---------------------------------------- */
function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;
