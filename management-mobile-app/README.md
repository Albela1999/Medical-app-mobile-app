# Management Mobile App — MedMeeasy

React Native (Expo) mobile application for **healthcare facility management**. Supports four roles: Clinic Admin, Doctor, Hospital Admin, and Diagnostic Center.

---

## Prerequisites

- Node.js 18+
- Expo CLI: `npm install -g expo-cli`
- Expo Go app on your Android / iOS device (or emulators)

---

## Getting Started

```bash
cd management-mobile-app
npm install
npx expo start
```

Scan the QR code with **Expo Go** (Android) or the Camera app (iOS).

---

## Role-Based Access

| Role            | Default Tab Navigator    | Key Features                                         |
|-----------------|--------------------------|------------------------------------------------------|
| Clinic Admin    | ClinicTabNavigator       | Dashboard, Appointments, Patients, Pharmacy, More    |
| Doctor          | DoctorTabNavigator       | Dashboard, Schedule, My Patients, Prescriptions, More|
| Hospital Admin  | HospitalTabNavigator     | Dashboard, Appointments, Patients, Billing, More     |
| Diagnostic      | DiagnosticTabNavigator   | Dashboard, Lab Tests, Patients, Billing, More        |

### Demo Login

1. Launch the app → tap **"Select Role & Login"**
2. Choose your role and tap **Continue**
3. Enter **any valid email** and a **password ≥ 4 characters**
4. The app will log you in with mock data for that role

---

## Project Structure

```
management-mobile-app/
├── App.js                          # Root entry point
├── app.json                        # Expo configuration
├── package.json
├── babel.config.js
└── src/
    ├── config/
    │   └── AppConfig.js            # API URLs, ROLES constants, STORAGE_KEYS
    ├── context/
    │   ├── AuthContext.js          # Login, logout, session restore, role normalization
    │   └── ThemeContext.js         # Light/dark theme toggle (indigo primary)
    ├── services/
    │   └── api.js                  # Axios client + authAPI, appointmentAPI, patientAPI,
    │                               #   doctorAPI, labAPI, pharmacyAPI, billingAPI,
    │                               #   dashboardAPI, emrAPI
    ├── navigation/
    │   ├── AppNavigator.js         # Auth gate → role-based stack routing
    │   ├── ClinicTabNavigator.js   # 5 tabs for Clinic Admin / Hospital Admin
    │   ├── DoctorTabNavigator.js   # 5 tabs for Doctor
    │   ├── HospitalTabNavigator.js # 5 tabs for Hospital Admin
    │   └── DiagnosticTabNavigator.js # 5 tabs for Diagnostic Center
    └── screens/
        ├── auth/
        │   ├── LandingScreen.js       # Welcome + capabilities showcase
        │   ├── RoleSelectionScreen.js # 4 role cards with continue button
        │   └── LoginScreen.js         # Role-aware email/password login
        ├── clinic/
        │   ├── ClinicDashboardScreen.js # Stats, quick actions, today's schedule
        │   ├── AppointmentsScreen.js    # List with filter chips + status update
        │   ├── PatientsScreen.js        # Patient list with search
        │   ├── PharmacyScreen.js        # Inventory + dispense modal
        │   ├── BillingScreen.js         # Invoices + collect payment
        │   └── LabScreen.js             # Lab tests + status update
        ├── doctor/
        │   ├── DoctorDashboardScreen.js # Live schedule, stats, quick actions
        │   ├── DoctorAppointmentsScreen.js # Doctor's filtered appointment list
        │   ├── MyPatientsScreen.js      # Doctor's patient list + prescribe shortcut
        │   └── PrescriptionScreen.js    # New prescription form + history
        └── shared/
            ├── MoreScreen.js             # Module grid + dark mode toggle + logout
            ├── PatientDetailsScreen.js   # Full patient detail view
            └── AppointmentDetailsScreen.js # Full appointment detail + actions
```

---

## Backend Integration

Update `src/config/AppConfig.js` to point at your Spring Boot backend:

```js
API_BASE_URL: 'http://YOUR_IP:8080'
```

All API calls fall back to rich **mock data** when the backend is not reachable, so the app is fully functional offline.

---

## Theme Colors

| Token     | Light Mode | Dark Mode |
|-----------|------------|-----------|
| Primary   | `#6366F1` (Indigo) | `#818CF8` |
| Background | `#F8FAFC` | `#0F172A` |
| Card      | `#FFFFFF`  | `#1E293B` |

---

## Key Libraries

| Library | Purpose |
|---------|---------|
| `expo ~54` | Build toolchain |
| `@react-navigation/stack` + `bottom-tabs` | Navigation |
| `@expo/vector-icons` (Ionicons) | Icons |
| `@react-native-async-storage/async-storage` | Token persistence |
| `axios` | HTTP client with Bearer-token interceptor |
| `react-native-safe-area-context` | Safe area handling |
