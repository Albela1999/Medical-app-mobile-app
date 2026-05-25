# MedMeeasy Patient Mobile App

A React Native (Expo) mobile application for patients — built following the same architecture pattern as the reference corporator app.

## Features

- **Patient Registration** — ABDM/DPDP Act compliant registration with health profile
- **Login** — Secure JWT-based email/password authentication
- **Home Dashboard** — Quick actions, upcoming appointments, specialty browsing
- **Doctor Search** — Filter by specialty, location, availability with real-time search
- **Doctor Details** — Profile, availability slots, date selection
- **Book Appointment** — Step-by-step booking with payment method selection
- **My Appointments** — View, filter, cancel appointments with queue positions
- **Profile** — User profile, dark mode toggle, logout

## Stack

| Library | Version | Purpose |
|---------|---------|---------|
| Expo | ~54 | Build & runtime |
| React Native | 0.81 | UI framework |
| @react-navigation/native | ^7 | Navigation |
| @react-navigation/bottom-tabs | ^7 | Tab navigator |
| @react-navigation/stack | ^7 | Stack navigator |
| @react-native-async-storage/async-storage | ~2.2 | Token persistence |
| axios | ^1.7 | HTTP client |
| @expo/vector-icons | ^15 | Ionicons |

## Project Structure

```
patient-mobile-app/
├── App.js                        # Entry — providers + navigation container
├── app.json                      # Expo config
├── babel.config.js
├── package.json
└── src/
    ├── config/
    │   └── AppConfig.js          # API base URL, storage keys
    ├── context/
    │   ├── AuthContext.js        # Auth state, login/logout
    │   └── ThemeContext.js       # Light/dark theme
    ├── navigation/
    │   ├── AppNavigator.js       # Auth gate → AuthStack / AppStack
    │   └── PatientTabNavigator.js # Bottom tabs
    ├── screens/
    │   ├── auth/
    │   │   ├── LandingScreen.js
    │   │   ├── LoginScreen.js
    │   │   └── RegisterScreen.js (2-step)
    │   ├── home/
    │   │   └── HomeScreen.js
    │   ├── doctors/
    │   │   ├── DoctorListScreen.js
    │   │   └── DoctorDetailsScreen.js
    │   ├── appointments/
    │   │   ├── BookAppointmentScreen.js
    │   │   └── MyAppointmentsScreen.js
    │   └── profile/
    │       └── ProfileScreen.js
    └── services/
        └── api.js                # axios instance + auth/doctor/appointment APIs
```

## Setup & Run

```bash
cd patient-mobile-app
npm install
npx expo start
```

### API Configuration

Edit `src/config/AppConfig.js` and update the API URLs:

```js
const API_URLS = {
  development: 'http://10.0.2.2:8080',  // Android emulator
  production:  'https://api.medmeeasy.com',
};
```

> For real device testing, replace `10.0.2.2` with your PC's LAN IP.

## Backend API Endpoints Used

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/api/auth/login` | Patient login |
| POST | `/api/auth/register/patient` | Patient registration |
| GET | `/api/patients/me` | Fetch profile |
| GET | `/api/doctors` | List doctors |
| GET | `/api/doctors/:id/availability` | Get available slots |
| POST | `/api/appointments` | Book appointment |
| GET | `/api/appointments/my` | My appointments |
| PUT | `/api/appointments/:id/cancel` | Cancel appointment |
