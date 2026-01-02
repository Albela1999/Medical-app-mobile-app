// Comprehensive Dummy Data Service for Medical Management System

export class DummyDataService {
  
  // Common Patient Data
  static patients = [
    {
      id: 'P001',
      name: 'Rajesh Kumar',
      age: 45,
      gender: 'Male',
      phoneNumber: '+91 9876543210',
      email: 'rajesh.kumar@email.com',
      address: 'B-204, Shanti Apartments, Andheri East, Mumbai - 400069',
      bloodGroup: 'B+',
      emergencyContact: '+91 9876543211',
      insuranceId: 'HDFC-HI-12345678',
      abhaId: 'ABHA-2023-9876543210',
      lastVisit: '2024-12-15',
      medicalHistory: ['Diabetes Type 2', 'Hypertension'],
      allergies: ['Penicillin', 'Dust'],
      currentMedications: ['Metformin 500mg', 'Amlodipine 5mg']
    },
    {
      id: 'P002',
      name: 'Priya Sharma',
      age: 32,
      gender: 'Female',
      phoneNumber: '+91 9876543220',
      email: 'priya.sharma@email.com',
      address: 'Flat 301, Green Valley Society, Bandra West, Mumbai - 400050',
      bloodGroup: 'O+',
      emergencyContact: '+91 9876543221',
      insuranceId: 'SBI-GI-87654321',
      abhaId: 'ABHA-2023-9876543220',
      lastVisit: '2024-12-14',
      medicalHistory: ['Asthma'],
      allergies: ['Pollen', 'Shellfish'],
      currentMedications: ['Salbutamol inhaler']
    },
    {
      id: 'P003',
      name: 'Mohammed Ali',
      age: 28,
      gender: 'Male',
      phoneNumber: '+91 9876543230',
      email: 'mohammed.ali@email.com',
      address: '45, Malviya Nagar, New Delhi - 110017',
      bloodGroup: 'A+',
      emergencyContact: '+91 9876543231',
      insuranceId: 'ICICI-LG-11223344',
      abhaId: 'ABHA-2023-9876543230',
      lastVisit: '2024-12-13',
      medicalHistory: [],
      allergies: [],
      currentMedications: []
    }
  ];

  // Doctor Data
  static doctors = [
    {
      id: 'D001',
      name: 'Dr. Ashok Mehta',
      specialty: 'Cardiology',
      qualification: 'MBBS, MD Cardiology',
      experience: '15 years',
      phoneNumber: '+91 9876543240',
      email: 'dr.ashok.mehta@hospital.com',
      schedule: {
        monday: ['9:00 AM - 1:00 PM', '3:00 PM - 6:00 PM'],
        tuesday: ['9:00 AM - 1:00 PM', '3:00 PM - 6:00 PM'],
        wednesday: ['9:00 AM - 1:00 PM'],
        thursday: ['9:00 AM - 1:00 PM', '3:00 PM - 6:00 PM'],
        friday: ['9:00 AM - 1:00 PM', '3:00 PM - 6:00 PM'],
        saturday: ['9:00 AM - 1:00 PM']
      },
      consultationFee: 800,
      rating: 4.8,
      totalPatients: 1250
    },
    {
      id: 'D002',
      name: 'Dr. Sunita Rao',
      specialty: 'Pediatrics',
      qualification: 'MBBS, MD Pediatrics',
      experience: '12 years',
      phoneNumber: '+91 9876543250',
      email: 'dr.sunita.rao@hospital.com',
      schedule: {
        monday: ['10:00 AM - 2:00 PM', '4:00 PM - 7:00 PM'],
        tuesday: ['10:00 AM - 2:00 PM', '4:00 PM - 7:00 PM'],
        wednesday: ['10:00 AM - 2:00 PM'],
        thursday: ['10:00 AM - 2:00 PM', '4:00 PM - 7:00 PM'],
        friday: ['10:00 AM - 2:00 PM', '4:00 PM - 7:00 PM'],
        saturday: ['10:00 AM - 2:00 PM']
      },
      consultationFee: 600,
      rating: 4.9,
      totalPatients: 980
    }
  ];

  // Appointment Data
  static appointments = [
    {
      id: 'A001',
      patientId: 'P001',
      patientName: 'Rajesh Kumar',
      doctorId: 'D001',
      doctorName: 'Dr. Ashok Mehta',
      date: '2024-12-16',
      time: '10:00 AM',
      type: 'Follow-up',
      status: 'Confirmed',
      complaints: 'Chest pain, shortness of breath',
      vitals: {
        bloodPressure: '140/90',
        pulse: '78 bpm',
        temperature: '98.6°F',
        weight: '75 kg'
      }
    },
    {
      id: 'A002',
      patientId: 'P002',
      patientName: 'Priya Sharma',
      doctorId: 'D002',
      doctorName: 'Dr. Sunita Rao',
      date: '2024-12-16',
      time: '11:30 AM',
      type: 'Consultation',
      status: 'Pending',
      complaints: 'Recurring cough, fever',
      vitals: null
    },
    {
      id: 'A003',
      patientId: 'P003',
      patientName: 'Mohammed Ali',
      doctorId: 'D001',
      doctorName: 'Dr. Ashok Mehta',
      date: '2024-12-16',
      time: '2:00 PM',
      type: 'New Patient',
      status: 'Confirmed',
      complaints: 'Regular health checkup',
      vitals: null
    }
  ];

  // Lab Test Data
  static labTests = [
    {
      id: 'L001',
      testName: 'Complete Blood Count (CBC)',
      patientId: 'P001',
      patientName: 'Rajesh Kumar',
      doctorId: 'D001',
      doctorName: 'Dr. Ashok Mehta',
      date: '2024-12-15',
      status: 'Completed',
      results: {
        hemoglobin: '12.5 g/dL',
        wbc: '7200 /μL',
        platelets: '250000 /μL',
        rbc: '4.2 million/μL'
      },
      normalRange: {
        hemoglobin: '12-16 g/dL',
        wbc: '4000-11000 /μL',
        platelets: '150000-450000 /μL',
        rbc: '4.2-5.4 million/μL'
      },
      cost: 500
    },
    {
      id: 'L002',
      testName: 'Lipid Profile',
      patientId: 'P001',
      patientName: 'Rajesh Kumar',
      doctorId: 'D001',
      doctorName: 'Dr. Ashok Mehta',
      date: '2024-12-15',
      status: 'Completed',
      results: {
        totalCholesterol: '220 mg/dL',
        ldl: '140 mg/dL',
        hdl: '40 mg/dL',
        triglycerides: '200 mg/dL'
      },
      normalRange: {
        totalCholesterol: '<200 mg/dL',
        ldl: '<100 mg/dL',
        hdl: '>40 mg/dL',
        triglycerides: '<150 mg/dL'
      },
      cost: 800
    },
    {
      id: 'L003',
      testName: 'Blood Sugar (Fasting)',
      patientId: 'P002',
      patientName: 'Priya Sharma',
      doctorId: 'D002',
      doctorName: 'Dr. Sunita Rao',
      date: '2024-12-16',
      status: 'Sample Collected',
      results: null,
      normalRange: {
        fastingGlucose: '70-100 mg/dL'
      },
      cost: 300
    }
  ];

  // Billing Data
  static billingRecords = [
    {
      id: 'B001',
      patientId: 'P001',
      patientName: 'Rajesh Kumar',
      date: '2024-12-15',
      items: [
        { description: 'Cardiology Consultation', amount: 800 },
        { description: 'ECG', amount: 500 },
        { description: 'Complete Blood Count', amount: 500 },
        { description: 'Lipid Profile', amount: 800 }
      ],
      subtotal: 2600,
      tax: 468,
      discount: 100,
      total: 2968,
      paymentStatus: 'Paid',
      paymentMethod: 'Insurance + Cash',
      insuranceCovered: 2000,
      patientPaid: 968
    },
    {
      id: 'B002',
      patientId: 'P002',
      patientName: 'Priya Sharma',
      date: '2024-12-16',
      items: [
        { description: 'Pediatric Consultation', amount: 600 },
        { description: 'Chest X-Ray', amount: 800 }
      ],
      subtotal: 1400,
      tax: 252,
      discount: 0,
      total: 1652,
      paymentStatus: 'Pending',
      paymentMethod: 'Cash',
      insuranceCovered: 0,
      patientPaid: 0
    }
  ];

  // Inventory Data
  static inventory = [
    {
      id: 'I001',
      itemName: 'Paracetamol 500mg',
      category: 'Medicine',
      manufacturer: 'Cipla Ltd',
      batchNumber: 'PC20241201',
      expiryDate: '2025-12-01',
      currentStock: 2500,
      minStock: 500,
      maxStock: 5000,
      unitPrice: 2.50,
      supplier: 'Medical Distributors Pvt Ltd',
      lastRestocked: '2024-11-15'
    },
    {
      id: 'I002',
      itemName: 'Surgical Gloves (Box)',
      category: 'Medical Supplies',
      manufacturer: 'HLL Healthcare',
      batchNumber: 'SG20241120',
      expiryDate: '2027-11-20',
      currentStock: 150,
      minStock: 50,
      maxStock: 300,
      unitPrice: 85.00,
      supplier: 'Healthcare Supplies Co',
      lastRestocked: '2024-12-01'
    },
    {
      id: 'I003',
      itemName: 'Disposable Syringes 5ml',
      category: 'Medical Supplies',
      manufacturer: 'BD India',
      batchNumber: 'DS20241210',
      expiryDate: '2026-12-10',
      currentStock: 75,
      minStock: 100,
      maxStock: 500,
      unitPrice: 3.25,
      supplier: 'Medical Equipment House',
      lastRestocked: '2024-11-28'
    }
  ];

  // Staff Data
  static staff = [
    {
      id: 'S001',
      name: 'Nurse Rekha Patel',
      role: 'Senior Staff Nurse',
      department: 'General Ward',
      phoneNumber: '+91 9876543260',
      email: 'rekha.patel@hospital.com',
      shift: 'Morning (6 AM - 2 PM)',
      experience: '8 years',
      qualifications: 'GNM, BSc Nursing',
      joiningDate: '2016-03-15',
      salary: 35000
    },
    {
      id: 'S002',
      name: 'Technician Amit Singh',
      role: 'Lab Technician',
      department: 'Laboratory',
      phoneNumber: '+91 9876543270',
      email: 'amit.singh@hospital.com',
      shift: 'Morning (8 AM - 4 PM)',
      experience: '5 years',
      qualifications: 'BMLT',
      joiningDate: '2019-07-01',
      salary: 28000
    },
    {
      id: 'S003',
      name: 'Pharmacist Neha Joshi',
      role: 'Chief Pharmacist',
      department: 'Pharmacy',
      phoneNumber: '+91 9876543280',
      email: 'neha.joshi@hospital.com',
      shift: 'Full Day (9 AM - 6 PM)',
      experience: '10 years',
      qualifications: 'B.Pharm, M.Pharm',
      joiningDate: '2014-01-10',
      salary: 45000
    }
  ];

  // Diagnostic Center Specific Data
  static diagnosticTests = [
    {
      id: 'DT001',
      testName: 'MRI Brain',
      patientId: 'P001',
      patientName: 'Rajesh Kumar',
      doctorReferral: 'Dr. Ashok Mehta',
      testDate: '2024-12-16',
      appointmentTime: '10:00 AM',
      status: 'Scheduled',
      technician: 'Radiology Tech - Suresh Kumar',
      equipmentUsed: 'Siemens MAGNETOM 1.5T',
      cost: 8500,
      estimatedDuration: '45 minutes',
      preparationRequired: 'Remove all metal objects, fast for 4 hours'
    },
    {
      id: 'DT002',
      testName: 'CT Chest',
      patientId: 'P002',
      patientName: 'Priya Sharma',
      doctorReferral: 'Dr. Sunita Rao',
      testDate: '2024-12-15',
      appointmentTime: '2:00 PM',
      status: 'Completed',
      technician: 'CT Tech - Meera Agarwal',
      equipmentUsed: 'GE Revolution CT',
      cost: 4500,
      estimatedDuration: '20 minutes',
      preparationRequired: 'No special preparation required',
      reportReady: true,
      reportDeliveryDate: '2024-12-16'
    }
  ];

  // Equipment Data
  static equipment = [
    {
      id: 'E001',
      name: 'MRI Machine - Siemens MAGNETOM',
      type: 'Imaging Equipment',
      manufacturer: 'Siemens Healthineers',
      model: 'MAGNETOM Vida 3T',
      serialNumber: 'SMH2024001',
      installationDate: '2023-06-15',
      lastMaintenance: '2024-11-15',
      nextMaintenance: '2025-02-15',
      status: 'Operational',
      utilisationRate: '85%',
      avgTestsPerDay: 12,
      maintenanceCost: 150000,
      warranty: 'Valid till June 2025'
    },
    {
      id: 'E002',
      name: 'CT Scanner - GE Revolution',
      type: 'Imaging Equipment',
      manufacturer: 'GE Healthcare',
      model: 'Revolution CT',
      serialNumber: 'GEH2024002',
      installationDate: '2023-08-20',
      lastMaintenance: '2024-12-01',
      nextMaintenance: '2025-03-01',
      status: 'Operational',
      utilisationRate: '92%',
      avgTestsPerDay: 18,
      maintenanceCost: 120000,
      warranty: 'Valid till August 2025'
    },
    {
      id: 'E003',
      name: 'Automated Blood Analyzer',
      type: 'Lab Equipment',
      manufacturer: 'Abbott Diagnostics',
      model: 'CELL-DYN Ruby',
      serialNumber: 'ABT2024003',
      installationDate: '2024-01-10',
      lastMaintenance: '2024-11-10',
      nextMaintenance: '2025-02-10',
      status: 'Under Maintenance',
      utilisationRate: '78%',
      avgTestsPerDay: 150,
      maintenanceCost: 45000,
      warranty: 'Valid till January 2027'
    }
  ];

  // Quality Control Data
  static qualityMetrics = [
    {
      metric: 'Report Accuracy',
      currentValue: '99.2%',
      target: '99.5%',
      status: 'Good',
      trend: 'Improving',
      lastUpdated: '2024-12-15'
    },
    {
      metric: 'Report TAT (Turnaround Time)',
      currentValue: '4.2 hours',
      target: '4.0 hours',
      status: 'Needs Improvement',
      trend: 'Stable',
      lastUpdated: '2024-12-15'
    },
    {
      metric: 'Equipment Uptime',
      currentValue: '96.8%',
      target: '98.0%',
      status: 'Good',
      trend: 'Improving',
      lastUpdated: '2024-12-15'
    },
    {
      metric: 'Patient Satisfaction',
      currentValue: '4.6/5.0',
      target: '4.5/5.0',
      status: 'Excellent',
      trend: 'Stable',
      lastUpdated: '2024-12-15'
    }
  ];

  // Financial Data
  static financialData = {
    revenue: {
      today: 125000,
      thisWeek: 780000,
      thisMonth: 3200000,
      thisYear: 38400000
    },
    expenses: {
      today: 85000,
      thisWeek: 550000,
      thisMonth: 2300000,
      thisYear: 27600000
    },
    collections: {
      today: 110000,
      thisWeek: 720000,
      thisMonth: 2950000,
      thisYear: 35400000
    },
    outstandings: {
      current: 2400000,
      overdue: 650000,
      total: 3050000
    }
  };

  // Helper Methods
  static getPatientById(id) {
    return this.patients.find(patient => patient.id === id);
  }

  static getDoctorById(id) {
    return this.doctors.find(doctor => doctor.id === id);
  }

  static getAppointmentsByDate(date) {
    return this.appointments.filter(appointment => appointment.date === date);
  }

  static getAppointmentsByDoctor(doctorId) {
    return this.appointments.filter(appointment => appointment.doctorId === doctorId);
  }

  static getLabTestsByPatient(patientId) {
    return this.labTests.filter(test => test.patientId === patientId);
  }

  static getBillingByPatient(patientId) {
    return this.billingRecords.filter(record => record.patientId === patientId);
  }

  static getLowStockItems() {
    return this.inventory.filter(item => item.currentStock <= item.minStock);
  }

  static getExpiringItems(daysFromNow = 30) {
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + daysFromNow);
    
    return this.inventory.filter(item => {
      const expiryDate = new Date(item.expiryDate);
      return expiryDate <= futureDate;
    });
  }

  // Hospital Management Specific Data

  // IPD (In-Patient Department) Management Data
  static ipdPatients = [
    {
      id: 'IPD001',
      patientId: 'P001',
      patientName: 'Rajesh Kumar',
      bedNumber: 'ICU-01',
      wardType: 'ICU',
      admissionDate: '2024-12-10',
      attendingDoctor: 'Dr. Anjali Mehta',
      diagnosis: 'Acute Myocardial Infarction',
      condition: 'Critical',
      nurseAssigned: 'Nurse Sunita',
      vitals: {
        bloodPressure: '140/90',
        heartRate: '85 bpm',
        temperature: '98.6°F',
        oxygenSaturation: '95%'
      },
      dailyCharges: 5500,
      totalCharges: 49500,
      insurance: 'HDFC Health Insurance',
      estimatedDischarge: '2024-12-20'
    },
    {
      id: 'IPD002',
      patientId: 'P015',
      patientName: 'Kavita Singh',
      bedNumber: 'GW-15',
      wardType: 'General Ward',
      admissionDate: '2024-12-12',
      attendingDoctor: 'Dr. Rahul Gupta',
      diagnosis: 'Appendicitis - Post Surgery',
      condition: 'Stable',
      nurseAssigned: 'Nurse Rekha',
      vitals: {
        bloodPressure: '120/80',
        heartRate: '72 bpm',
        temperature: '99.1°F',
        oxygenSaturation: '98%'
      },
      dailyCharges: 2500,
      totalCharges: 12500,
      insurance: 'Ayushman Bharat',
      estimatedDischarge: '2024-12-16'
    },
    {
      id: 'IPD003',
      patientId: 'P008',
      patientName: 'Amit Patel',
      bedNumber: 'PW-08',
      wardType: 'Private Ward',
      admissionDate: '2024-12-13',
      attendingDoctor: 'Dr. Deepak Sharma',
      diagnosis: 'Pneumonia',
      condition: 'Improving',
      nurseAssigned: 'Nurse Priya',
      vitals: {
        bloodPressure: '125/82',
        heartRate: '78 bpm',
        temperature: '100.2°F',
        oxygenSaturation: '96%'
      },
      dailyCharges: 4000,
      totalCharges: 16000,
      insurance: 'Star Health',
      estimatedDischarge: '2024-12-18'
    }
  ];

  // Emergency & Trauma Data
  static emergencyData = [
    {
      id: 'EM001',
      patientName: 'Ravi Kumar',
      age: 35,
      gender: 'Male',
      condition: 'Road Traffic Accident',
      severity: 'Critical',
      arrivalTime: '14:30',
      triageCategory: 'Red',
      attendingDoctor: 'Dr. Emergency Singh',
      status: 'Under Treatment',
      bed: 'ER-01',
      vitals: 'BP: 90/60, HR: 110',
      nextOfKin: '+91 9876543999'
    },
    {
      id: 'EM002',
      patientName: 'Sunita Devi',
      age: 42,
      gender: 'Female',
      condition: 'Chest Pain',
      severity: 'High',
      arrivalTime: '15:45',
      triageCategory: 'Orange',
      attendingDoctor: 'Dr. Cardio Specialist',
      status: 'Stabilized',
      bed: 'ER-03',
      vitals: 'BP: 150/95, HR: 95',
      nextOfKin: '+91 9876543888'
    },
    {
      id: 'EM003',
      patientName: 'Child Patient',
      age: 8,
      gender: 'Male',
      condition: 'High Fever',
      severity: 'Medium',
      arrivalTime: '16:20',
      triageCategory: 'Yellow',
      attendingDoctor: 'Dr. Pediatric Care',
      status: 'Observation',
      bed: 'ER-05',
      vitals: 'Temp: 104°F, HR: 120',
      nextOfKin: '+91 9876543777'
    }
  ];

  // Operation Theatre Data
  static operationTheatres = [
    {
      id: 'OT001',
      name: 'Operation Theatre 1',
      status: 'Occupied',
      currentSurgery: 'Cardiac Bypass Surgery',
      surgeon: 'Dr. Heart Specialist',
      patient: 'Rajesh Kumar',
      startTime: '09:00',
      estimatedEndTime: '14:00',
      assistants: ['Dr. Assistant 1', 'Dr. Assistant 2'],
      anesthesiologist: 'Dr. Anesthesia Pro',
      equipment: ['Heart-Lung Machine', 'Ventilator', 'Monitors'],
      urgency: 'Emergency'
    },
    {
      id: 'OT002',
      name: 'Operation Theatre 2',
      status: 'Available',
      nextSurgery: 'Appendectomy',
      scheduledTime: '16:00',
      surgeon: 'Dr. General Surgeon',
      patient: 'Scheduled Patient',
      equipment: ['Laparoscope', 'Electrocautery', 'Monitors'],
      urgency: 'Elective'
    },
    {
      id: 'OT003',
      name: 'Operation Theatre 3',
      status: 'Maintenance',
      maintenanceType: 'Deep Cleaning',
      expectedAvailable: '18:00',
      lastSurgery: 'Orthopedic Surgery',
      equipment: ['All Equipment Under Maintenance']
    }
  ];

  // ICU Management Data
  static icuData = [
    {
      id: 'ICU001',
      bedNumber: 'ICU-01',
      patientName: 'Critical Patient 1',
      age: 65,
      diagnosis: 'Respiratory Failure',
      admitDate: '2024-12-10',
      attendingDoctor: 'Dr. ICU Specialist',
      ventilatorSupport: true,
      dialysisRequired: false,
      vitals: {
        heartRate: '88 bpm',
        bloodPressure: '110/70',
        oxygenSaturation: '92%',
        temperature: '99.5°F',
        respiratoryRate: '22/min'
      },
      medications: ['Norepinephrine', 'Propofol', 'Antibiotics'],
      lastUpdated: '16:30'
    },
    {
      id: 'ICU002',
      bedNumber: 'ICU-02',
      patientName: 'Critical Patient 2',
      age: 55,
      diagnosis: 'Post Cardiac Surgery',
      admitDate: '2024-12-12',
      attendingDoctor: 'Dr. Cardiac Surgeon',
      ventilatorSupport: false,
      dialysisRequired: false,
      vitals: {
        heartRate: '75 bpm',
        bloodPressure: '125/80',
        oxygenSaturation: '96%',
        temperature: '98.8°F',
        respiratoryRate: '18/min'
      },
      medications: ['Beta Blockers', 'ACE Inhibitors'],
      lastUpdated: '16:45'
    }
  ];

  // Specialty Departments Data
  static specialtyDepartments = [
    {
      id: 'CARDIO',
      name: 'Cardiology',
      headOfDepartment: 'Dr. Heart Specialist',
      totalDoctors: 8,
      totalBeds: 25,
      occupiedBeds: 18,
      avgPatientPerDay: 45,
      equipment: ['ECG Machines', 'Echocardiogram', 'Cath Lab'],
      monthlyRevenue: 2500000,
      patientSatisfaction: 4.6
    },
    {
      id: 'NEURO',
      name: 'Neurology',
      headOfDepartment: 'Dr. Brain Expert',
      totalDoctors: 6,
      totalBeds: 20,
      occupiedBeds: 14,
      avgPatientPerDay: 30,
      equipment: ['MRI Scanner', 'CT Scanner', 'EEG Machine'],
      monthlyRevenue: 1800000,
      patientSatisfaction: 4.4
    },
    {
      id: 'ORTHO',
      name: 'Orthopedics',
      headOfDepartment: 'Dr. Bone Specialist',
      totalDoctors: 10,
      totalBeds: 30,
      occupiedBeds: 22,
      avgPatientPerDay: 55,
      equipment: ['X-Ray Digital', 'Arthroscope', 'Bone Drill'],
      monthlyRevenue: 2200000,
      patientSatisfaction: 4.5
    },
    {
      id: 'PEDIA',
      name: 'Pediatrics',
      headOfDepartment: 'Dr. Child Care',
      totalDoctors: 7,
      totalBeds: 28,
      occupiedBeds: 20,
      avgPatientPerDay: 65,
      equipment: ['Pediatric Ventilator', 'Incubators', 'Growth Charts'],
      monthlyRevenue: 1500000,
      patientSatisfaction: 4.8
    }
  ];

  // Mother & Child Care Data
  static motherChildData = {
    maternityWard: {
      totalBeds: 40,
      occupiedBeds: 28,
      deliveriesToday: 5,
      csectionToday: 2,
      normalDeliveryToday: 3,
      neonatologyBeds: 15,
      nicuBeds: 8,
      occupiedNicuBeds: 5
    },
    pregnantPatients: [
      {
        id: 'MAT001',
        name: 'Expecting Mother 1',
        age: 28,
        gestationalWeek: 38,
        expectedDelivery: '2024-12-18',
        riskLevel: 'Low',
        attendingDoctor: 'Dr. Gynecologist',
        lastCheckup: '2024-12-14',
        bedNumber: 'MAT-05'
      },
      {
        id: 'MAT002',
        name: 'Expecting Mother 2',
        age: 32,
        gestationalWeek: 35,
        expectedDelivery: '2024-12-25',
        riskLevel: 'High',
        attendingDoctor: 'Dr. High Risk OB',
        lastCheckup: '2024-12-13',
        bedNumber: 'MAT-08'
      }
    ],
    newborns: [
      {
        id: 'NB001',
        name: 'Baby of Mother 1',
        birthDate: '2024-12-14',
        birthWeight: '3.2 kg',
        healthStatus: 'Normal',
        feedingType: 'Breastfeeding',
        pediatrician: 'Dr. Baby Care',
        bedNumber: 'NB-01'
      }
    ]
  };

  // Multi-Location Hospital Data
  static hospitalLocations = [
    {
      id: 'LOC001',
      name: 'MedMeeasy Hospital - Main Campus',
      address: 'Sector 18, Noida, UP - 201301',
      type: 'Super Specialty Hospital',
      beds: 500,
      occupancyRate: 85,
      monthlyRevenue: 15000000,
      departments: ['Cardiology', 'Neurology', 'Orthopedics', 'Emergency'],
      director: 'Dr. Hospital Director',
      contactNumber: '+91 120-4567890'
    },
    {
      id: 'LOC002',
      name: 'MedMeeasy Hospital - Branch',
      address: 'Connaught Place, New Delhi - 110001',
      type: 'Multi Specialty Hospital',
      beds: 200,
      occupancyRate: 78,
      monthlyRevenue: 8000000,
      departments: ['General Medicine', 'Pediatrics', 'Gynecology'],
      director: 'Dr. Branch Director',
      contactNumber: '+91 11-4567890'
    },
    {
      id: 'LOC003',
      name: 'MedMeeasy Clinic Network',
      address: 'Multiple Locations in NCR',
      type: 'Clinic Chain',
      beds: 50,
      occupancyRate: 65,
      monthlyRevenue: 3000000,
      departments: ['OPD Services', 'Diagnostics', 'Pharmacy'],
      director: 'Dr. Clinic Head',
      contactNumber: '+91 9876543000'
    }
  ];

  // NABH Compliance Data
  static nabhCompliance = {
    accreditationStatus: 'NABH Accredited',
    validUntil: '2025-12-31',
    lastAuditDate: '2024-06-15',
    nextAuditDue: '2025-06-15',
    complianceScore: 92,
    areas: [
      {
        standard: 'Patient Care & Safety',
        score: 95,
        status: 'Compliant',
        lastReview: '2024-11-20',
        findings: 'All protocols followed'
      },
      {
        standard: 'Infection Control',
        score: 88,
        status: 'Minor Issues',
        lastReview: '2024-11-18',
        findings: 'Hand hygiene compliance needs improvement'
      },
      {
        standard: 'Medication Management',
        score: 94,
        status: 'Compliant',
        lastReview: '2024-11-22',
        findings: 'Excellent medication tracking'
      },
      {
        standard: 'Human Resource Management',
        score: 90,
        status: 'Compliant',
        lastReview: '2024-11-25',
        findings: 'Staff training up to date'
      }
    ]
  };

  // Ayushman Bharat Scheme Data
  static ayushmanBharatData = {
    totalBeneficiaries: 2450,
    activeCards: 2380,
    monthlyTransactions: 145,
    totalClaims: 1250,
    approvedClaims: 1180,
    pendingClaims: 45,
    rejectedClaims: 25,
    totalClaimAmount: 8500000,
    approvedAmount: 7950000,
    averageClaimAmount: 6800,
    topProcedures: [
      { procedure: 'Cataract Surgery', count: 85, amount: 425000 },
      { procedure: 'Hernia Repair', count: 65, amount: 390000 },
      { procedure: 'Gallbladder Surgery', count: 45, amount: 675000 },
      { procedure: 'Appendectomy', count: 35, amount: 210000 }
    ]
  };

  // Facility Management Data
  static facilityManagement = {
    infrastructure: [
      {
        area: 'Main Building',
        floors: 8,
        totalArea: '50000 sq ft',
        occupancy: 'Full',
        lastMaintenance: '2024-10-15',
        nextMaintenance: '2025-01-15',
        status: 'Good'
      },
      {
        area: 'Emergency Block',
        floors: 2,
        totalArea: '8000 sq ft',
        occupancy: 'Full',
        lastMaintenance: '2024-11-20',
        nextMaintenance: '2024-12-20',
        status: 'Excellent'
      }
    ],
    utilities: [
      {
        type: 'Electricity',
        consumption: '25000 units/month',
        cost: 350000,
        backup: 'Generator Available',
        efficiency: 'Good'
      },
      {
        type: 'Water Supply',
        consumption: '500 KL/month',
        cost: 15000,
        backup: 'Water Tank Available',
        efficiency: 'Excellent'
      },
      {
        type: 'Medical Gases',
        consumption: 'Oxygen: 200 cubic meters',
        cost: 45000,
        backup: 'Backup Cylinders',
        efficiency: 'Good'
      }
    ],
    security: {
      guards: 24,
      cctvCameras: 150,
      accessControlPoints: 25,
      emergencyExits: 12,
      fireExtinguishers: 85,
      lastSecurityAudit: '2024-09-30'
    }
  };

  // Dashboard Statistics
  static getDashboardStats() {
    return {
      totalPatients: this.patients.length,
      totalDoctors: this.doctors.length,
      todayAppointments: this.getAppointmentsByDate(new Date().toISOString().split('T')[0]).length,
      pendingReports: this.labTests.filter(test => test.status === 'Sample Collected').length,
      revenue: this.financialData.revenue,
      collections: this.financialData.collections,
      lowStockItems: this.getLowStockItems().length,
      equipmentDown: this.equipment.filter(eq => eq.status === 'Under Maintenance').length,
      // Hospital specific stats
      ipdOccupancy: Math.round((this.ipdPatients.length / 50) * 100),
      emergencyPatients: this.emergencyData.length,
      operatingTheatres: this.operationTheatres.filter(ot => ot.status === 'Occupied').length,
      icuOccupancy: Math.round((this.icuData.length / 10) * 100),
      maternityOccupancy: Math.round((this.motherChildData.maternityWard.occupiedBeds / this.motherChildData.maternityWard.totalBeds) * 100)
    };
  }

  // ==================== DOCTOR DASHBOARD SPECIFIC DATA ====================

  // OPD Appointments for Doctor
  static doctorOpdAppointments = [
    {
      id: 'OPD001',
      patientName: 'Rajesh Kumar',
      patientId: 'P001',
      appointmentTime: '09:00 AM',
      appointmentDate: '2024-12-15',
      consultationType: 'Follow-up',
      chiefComplaint: 'Chest pain and shortness of breath',
      status: 'Scheduled',
      priority: 'High',
      contactNumber: '+91 9876543210'
    },
    {
      id: 'OPD002',
      patientName: 'Priya Sharma',
      patientId: 'P002',
      appointmentTime: '09:30 AM',
      appointmentDate: '2024-12-15',
      consultationType: 'New Consultation',
      chiefComplaint: 'Persistent cough and fever',
      status: 'Confirmed',
      priority: 'Medium',
      contactNumber: '+91 9876543220'
    },
    {
      id: 'OPD003',
      patientName: 'Mohammed Ali',
      patientId: 'P003',
      appointmentTime: '10:00 AM',
      appointmentDate: '2024-12-15',
      consultationType: 'Routine Check-up',
      chiefComplaint: 'General health check-up',
      status: 'In Progress',
      priority: 'Low',
      contactNumber: '+91 9876543230'
    }
  ];

  // Doctor's Patient Vitals Data
  static patientVitals = [
    {
      patientId: 'P001',
      patientName: 'Rajesh Kumar',
      recordDate: '2024-12-15',
      recordTime: '09:15 AM',
      vitals: {
        bloodPressure: { systolic: 140, diastolic: 90, unit: 'mmHg' },
        heartRate: { value: 85, unit: 'bpm' },
        temperature: { value: 98.6, unit: '°F' },
        respiratoryRate: { value: 20, unit: '/min' },
        oxygenSaturation: { value: 95, unit: '%' },
        height: { value: 170, unit: 'cm' },
        weight: { value: 78, unit: 'kg' },
        bmi: { value: 27.0, category: 'Overweight' }
      },
      recordedBy: 'Nurse Sunita'
    },
    {
      patientId: 'P002',
      patientName: 'Priya Sharma',
      recordDate: '2024-12-15',
      recordTime: '09:45 AM',
      vitals: {
        bloodPressure: { systolic: 120, diastolic: 80, unit: 'mmHg' },
        heartRate: { value: 72, unit: 'bpm' },
        temperature: { value: 100.4, unit: '°F' },
        respiratoryRate: { value: 22, unit: '/min' },
        oxygenSaturation: { value: 97, unit: '%' },
        height: { value: 162, unit: 'cm' },
        weight: { value: 58, unit: 'kg' },
        bmi: { value: 22.1, category: 'Normal' }
      },
      recordedBy: 'Nurse Rekha'
    }
  ];

  // IPD Rounds Data for Doctor
  static doctorIpdRounds = [
    {
      id: 'ROUND001',
      patientName: 'Kavita Singh',
      bedNumber: 'GW-15',
      ward: 'General Ward',
      admissionDate: '2024-12-12',
      diagnosis: 'Post-operative Appendectomy',
      currentCondition: 'Stable',
      lastRoundTime: '08:00 AM',
      nextRoundDue: '20:00 PM',
      notes: 'Patient recovering well, appetite improving',
      medications: ['Cefixime 200mg BD', 'Paracetamol 500mg TDS'],
      instructions: 'Continue antibiotics, monitor wound site'
    },
    {
      id: 'ROUND002',
      patientName: 'Amit Patel',
      bedNumber: 'PW-08',
      ward: 'Private Ward',
      admissionDate: '2024-12-13',
      diagnosis: 'Pneumonia',
      currentCondition: 'Improving',
      lastRoundTime: '08:30 AM',
      nextRoundDue: '20:30 PM',
      notes: 'Breathing improved, fever subsiding',
      medications: ['Azithromycin 500mg OD', 'Bronchodilator inhaler'],
      instructions: 'Chest physiotherapy, deep breathing exercises'
    }
  ];

  // Ward Notes Data
  static wardNotes = [
    {
      id: 'WN001',
      patientId: 'P015',
      patientName: 'Kavita Singh',
      bedNumber: 'GW-15',
      date: '2024-12-15',
      time: '08:00 AM',
      noteType: 'Progress Note',
      note: 'Patient slept well. No complaints of pain. Ambulating with assistance. Wound healing satisfactorily.',
      vitalSigns: 'BP: 120/80, HR: 75, Temp: 98.8°F',
      nurseSignature: 'Nurse Priya',
      doctorReview: 'Reviewed - Continue current management'
    },
    {
      id: 'WN002',
      patientId: 'P008',
      patientName: 'Amit Patel',
      bedNumber: 'PW-08',
      date: '2024-12-15',
      time: '08:30 AM',
      noteType: 'Clinical Note',
      note: 'Productive cough reduced. Patient able to expectorate easily. Appetite improving.',
      vitalSigns: 'BP: 125/82, HR: 78, Temp: 99.1°F, SpO2: 96%',
      nurseSignature: 'Nurse Sunita',
      doctorReview: 'Good progress - reduce frequency of nebulization'
    }
  ];

  // Doctor's Prescriptions Data
  static doctorPrescriptions = [
    {
      id: 'RX001',
      patientId: 'P001',
      patientName: 'Rajesh Kumar',
      prescriptionDate: '2024-12-15',
      diagnosis: 'Hypertension, Type 2 Diabetes',
      medications: [
        {
          medicine: 'Amlodipine',
          strength: '5mg',
          dosage: 'Once daily',
          duration: '30 days',
          instructions: 'Take in morning with food',
          quantity: 30
        },
        {
          medicine: 'Metformin',
          strength: '500mg',
          dosage: 'Twice daily',
          duration: '30 days',
          instructions: 'Take with meals',
          quantity: 60
        }
      ],
      followUpDate: '2025-01-15',
      dietInstructions: 'Low salt, low sugar diet',
      lifestyleAdvice: 'Regular exercise, weight management'
    },
    {
      id: 'RX002',
      patientId: 'P002',
      patientName: 'Priya Sharma',
      prescriptionDate: '2024-12-15',
      diagnosis: 'Upper Respiratory Tract Infection',
      medications: [
        {
          medicine: 'Azithromycin',
          strength: '500mg',
          dosage: 'Once daily',
          duration: '5 days',
          instructions: 'Take on empty stomach',
          quantity: 5
        },
        {
          medicine: 'Paracetamol',
          strength: '500mg',
          dosage: 'TDS (as needed)',
          duration: '5 days',
          instructions: 'For fever and pain',
          quantity: 15
        }
      ],
      followUpDate: '2024-12-22',
      dietInstructions: 'Warm liquids, avoid cold items',
      lifestyleAdvice: 'Rest, adequate hydration'
    }
  ];

  // Lab Orders by Doctor
  static doctorLabOrders = [
    {
      id: 'LO001',
      patientId: 'P001',
      patientName: 'Rajesh Kumar',
      orderDate: '2024-12-15',
      orderedBy: 'Dr. Cardiologist',
      tests: [
        { testName: 'Lipid Profile', urgency: 'Routine', cost: 800 },
        { testName: 'HbA1c', urgency: 'Routine', cost: 600 },
        { testName: 'ECG', urgency: 'Stat', cost: 300 }
      ],
      totalCost: 1700,
      status: 'Ordered',
      expectedResults: '2024-12-16',
      clinicalIndication: 'Diabetes and hypertension follow-up'
    },
    {
      id: 'LO002',
      patientId: 'P002',
      patientName: 'Priya Sharma',
      orderDate: '2024-12-15',
      orderedBy: 'Dr. General Medicine',
      tests: [
        { testName: 'Complete Blood Count', urgency: 'Routine', cost: 400 },
        { testName: 'C-Reactive Protein', urgency: 'Routine', cost: 500 },
        { testName: 'Chest X-Ray', urgency: 'Stat', cost: 600 }
      ],
      totalCost: 1500,
      status: 'Sample Collected',
      expectedResults: '2024-12-16',
      clinicalIndication: 'Respiratory tract infection workup'
    }
  ];

  // Doctor's Procedures Data
  static doctorProcedures = [
    {
      id: 'PROC001',
      patientId: 'P001',
      patientName: 'Rajesh Kumar',
      procedureName: 'ECG',
      procedureDate: '2024-12-15',
      procedureTime: '10:30 AM',
      performedBy: 'Dr. Cardiologist',
      assistedBy: 'Technician Raj',
      indication: 'Chest pain evaluation',
      findings: 'Normal sinus rhythm, no acute changes',
      status: 'Completed',
      duration: '15 minutes',
      location: 'Cardiology Department'
    },
    {
      id: 'PROC002',
      patientId: 'P008',
      patientName: 'Amit Patel',
      procedureName: 'Chest Physiotherapy',
      procedureDate: '2024-12-15',
      procedureTime: '11:00 AM',
      performedBy: 'Physiotherapist',
      assistedBy: 'Nurse Assistant',
      indication: 'Post-pneumonia respiratory rehabilitation',
      findings: 'Good compliance, improved chest expansion',
      status: 'Completed',
      duration: '30 minutes',
      location: 'Physiotherapy Department'
    }
  ];

  // Doctor's Referrals Data
  static doctorReferrals = [
    {
      id: 'REF001',
      patientId: 'P001',
      patientName: 'Rajesh Kumar',
      referralDate: '2024-12-15',
      referredTo: 'Dr. Heart Specialist',
      referredToDepartment: 'Cardiology',
      referralReason: 'Abnormal ECG findings, need specialist opinion',
      urgency: 'Routine',
      clinicalNotes: 'Patient has chest pain with elevated cardiac markers',
      appointmentScheduled: '2024-12-20',
      status: 'Pending',
      followUpRequired: true
    },
    {
      id: 'REF002',
      patientId: 'P010',
      patientName: 'Senior Patient',
      referralDate: '2024-12-15',
      referredTo: 'Dr. Orthopedic Surgeon',
      referredToDepartment: 'Orthopedics',
      referralReason: 'Persistent knee pain, possible arthritis',
      urgency: 'Routine',
      clinicalNotes: 'X-ray shows degenerative changes',
      appointmentScheduled: '2024-12-18',
      status: 'Confirmed',
      followUpRequired: true
    }
  ];

  // Teleconsultation Data
  static teleconsultations = [
    {
      id: 'TC001',
      patientId: 'P020',
      patientName: 'Remote Patient 1',
      consultationDate: '2024-12-15',
      consultationTime: '14:00 PM',
      duration: '20 minutes',
      platform: 'MedMeeasy Video Call',
      chiefComplaint: 'Follow-up consultation for diabetes',
      diagnosis: 'Type 2 Diabetes - Well controlled',
      prescription: 'Continue current medications',
      nextAppointment: '2025-01-15',
      status: 'Completed',
      patientSatisfaction: 4.5
    },
    {
      id: 'TC002',
      patientId: 'P021',
      patientName: 'Remote Patient 2',
      consultationDate: '2024-12-15',
      consultationTime: '15:00 PM',
      duration: '25 minutes',
      platform: 'MedMeeasy Video Call',
      chiefComplaint: 'Skin rash and itching',
      diagnosis: 'Allergic dermatitis',
      prescription: 'Antihistamine and topical steroid',
      nextAppointment: '2024-12-22',
      status: 'Completed',
      patientSatisfaction: 4.8
    }
  ];

  // ==================== CLINIC ADMIN SPECIFIC DATA ====================

  // Clinic EMR Data
  static clinicEmrRecords = [
    {
      id: 'EMR001',
      patientId: 'P001',
      patientName: 'Rajesh Kumar',
      visitDate: '2024-12-15',
      doctorName: 'Dr. Clinic Doctor',
      chiefComplaint: 'Chest pain and breathlessness',
      historyOfPresentIllness: 'Patient complains of chest pain since 2 days, associated with breathlessness on exertion',
      pastMedicalHistory: 'Diabetes, Hypertension',
      familyHistory: 'Father had heart disease',
      socialHistory: 'Non-smoker, occasional alcohol',
      examination: {
        general: 'Conscious, cooperative, afebrile',
        vitals: 'BP: 140/90, HR: 85, RR: 20, Temp: 98.6°F',
        systemic: 'Cardiovascular: S1S2 heard, no murmur. Respiratory: Clear'
      },
      diagnosis: 'Angina pectoris, Hypertension',
      treatment: 'Tab. Amlodipine 5mg OD, Tab. Atorvastatin 20mg HS',
      followUp: '1 week'
    },
    {
      id: 'EMR002',
      patientId: 'P002',
      patientName: 'Priya Sharma',
      visitDate: '2024-12-15',
      doctorName: 'Dr. General Physician',
      chiefComplaint: 'Fever and cough',
      historyOfPresentIllness: 'Low grade fever with productive cough since 3 days',
      pastMedicalHistory: 'Asthma',
      familyHistory: 'Mother has diabetes',
      socialHistory: 'Non-smoker, housewife',
      examination: {
        general: 'Conscious, febrile',
        vitals: 'BP: 120/80, HR: 88, RR: 22, Temp: 100.4°F',
        systemic: 'Respiratory: Bilateral wheeze heard'
      },
      diagnosis: 'Upper respiratory tract infection with asthma',
      treatment: 'Tab. Azithromycin 500mg OD, Bronchodilator inhaler',
      followUp: '3 days'
    }
  ];

  // Clinic Pharmacy Data
  static clinicPharmacy = [
    {
      id: 'MED001',
      medicineName: 'Paracetamol',
      strength: '500mg',
      formulation: 'Tablet',
      manufacturer: 'Cipla Ltd',
      batchNumber: 'PC2024001',
      expiryDate: '2026-06-30',
      currentStock: 500,
      minimumStock: 100,
      unitPrice: 2.50,
      lastRestocked: '2024-12-01',
      prescriptionRequired: false
    },
    {
      id: 'MED002',
      medicineName: 'Amoxicillin',
      strength: '500mg',
      formulation: 'Capsule',
      manufacturer: 'Sun Pharma',
      batchNumber: 'AM2024002',
      expiryDate: '2025-12-31',
      currentStock: 200,
      minimumStock: 50,
      unitPrice: 8.75,
      lastRestocked: '2024-11-15',
      prescriptionRequired: true
    },
    {
      id: 'MED003',
      medicineName: 'Insulin Glargine',
      strength: '100 IU/ml',
      formulation: 'Injection',
      manufacturer: 'Sanofi',
      batchNumber: 'IN2024003',
      expiryDate: '2025-08-31',
      currentStock: 25,
      minimumStock: 10,
      unitPrice: 450.00,
      lastRestocked: '2024-12-10',
      prescriptionRequired: true
    },
    {
      id: 'MED004',
      medicineName: 'Salbutamol',
      strength: '100mcg',
      formulation: 'Inhaler',
      manufacturer: 'GSK',
      batchNumber: 'SB2024004',
      expiryDate: '2025-10-31',
      currentStock: 75,
      minimumStock: 20,
      unitPrice: 125.00,
      lastRestocked: '2024-11-20',
      prescriptionRequired: false
    }
  ];

  // Clinic Compliance Data
  static clinicCompliance = {
    licenses: [
      {
        type: 'Drug License',
        licenseNumber: 'DL-2024-001234',
        issuedBy: 'State Drug Control Department',
        validFrom: '2024-01-01',
        validUntil: '2024-12-31',
        status: 'Active',
        renewalDue: '2024-11-01'
      },
      {
        type: 'Clinical Establishment License',
        licenseNumber: 'CE-2024-005678',
        issuedBy: 'Health Department',
        validFrom: '2024-01-01',
        validUntil: '2025-12-31',
        status: 'Active',
        renewalDue: '2025-10-01'
      }
    ],
    inspections: [
      {
        date: '2024-10-15',
        type: 'Drug Inspector Visit',
        inspector: 'Mr. Drug Inspector',
        findings: 'All records maintained properly',
        status: 'Cleared',
        nextInspection: '2025-04-15'
      },
      {
        date: '2024-09-20',
        type: 'Health Department Inspection',
        inspector: 'Dr. Health Officer',
        findings: 'Minor issues in waste disposal',
        status: 'Cleared with conditions',
        nextInspection: '2025-03-20'
      }
    ],
    certifications: [
      {
        type: 'ISO 9001:2015',
        certifiedBy: 'Quality Certification Body',
        validUntil: '2025-06-30',
        status: 'Active'
      }
    ]
  };

  // ==================== DIAGNOSTIC CENTER SPECIFIC DATA ====================

  // Home Collection Data
  static homeCollectionRequests = [
    {
      id: 'HC001',
      patientName: 'Home Patient 1',
      patientId: 'P025',
      address: 'A-123, Sector 15, Noida - 201301',
      phoneNumber: '+91 9876543555',
      requestDate: '2024-12-15',
      collectionDate: '2024-12-16',
      collectionTime: '09:00 AM',
      testsRequested: ['Complete Blood Count', 'Lipid Profile', 'HbA1c'],
      totalAmount: 1800,
      collectorAssigned: 'Mr. Sample Collector 1',
      status: 'Scheduled',
      specialInstructions: 'Fasting required for 12 hours',
      landmark: 'Near Metro Station'
    },
    {
      id: 'HC002',
      patientName: 'Home Patient 2',
      patientId: 'P026',
      address: 'B-456, Green Park, Delhi - 110016',
      phoneNumber: '+91 9876543666',
      requestDate: '2024-12-14',
      collectionDate: '2024-12-15',
      collectionTime: '10:30 AM',
      testsRequested: ['Thyroid Profile', 'Vitamin D'],
      totalAmount: 1200,
      collectorAssigned: 'Mr. Sample Collector 2',
      status: 'Completed',
      specialInstructions: 'Morning collection preferred',
      landmark: 'Opposite City Hospital'
    },
    {
      id: 'HC003',
      patientName: 'Elderly Patient',
      patientId: 'P027',
      address: 'C-789, Janakpuri, Delhi - 110058',
      phoneNumber: '+91 9876543777',
      requestDate: '2024-12-15',
      collectionDate: '2024-12-17',
      collectionTime: '08:00 AM',
      testsRequested: ['Complete Health Checkup Package'],
      totalAmount: 3500,
      collectorAssigned: 'Mr. Sample Collector 1',
      status: 'Confirmed',
      specialInstructions: 'Patient is elderly, handle with care',
      landmark: 'Near Community Center'
    }
  ];

  // NABL Compliance Data for Diagnostic Center
  static nablCompliance = {
    accreditationDetails: {
      certificateNumber: 'NABL-2024-DC-001234',
      validFrom: '2024-01-01',
      validUntil: '2026-12-31',
      scope: 'Medical Testing - Biochemistry, Hematology, Microbiology',
      status: 'Active',
      lastAssessment: '2024-01-15',
      nextSurveillance: '2025-01-15'
    },
    qualityManual: {
      version: 'QM-2024-v3.1',
      lastUpdated: '2024-06-15',
      approvedBy: 'Quality Manager',
      nextReview: '2025-06-15'
    },
    internalAudits: [
      {
        auditDate: '2024-11-15',
        auditor: 'Internal Quality Auditor',
        department: 'Biochemistry',
        findings: '2 minor non-conformities',
        status: 'Closed',
        correctiveActions: 'Procedure updated, staff retrained'
      },
      {
        auditDate: '2024-10-20',
        auditor: 'Internal Quality Auditor',
        department: 'Hematology',
        findings: 'No non-conformities',
        status: 'Satisfactory',
        correctiveActions: 'None required'
      }
    ],
    proficiencyTesting: [
      {
        provider: 'External Quality Assurance Scheme',
        parameter: 'Glucose',
        lastParticipation: '2024-11-01',
        result: 'Satisfactory',
        nextDue: '2025-02-01'
      },
      {
        provider: 'External Quality Assurance Scheme',
        parameter: 'Hemoglobin',
        lastParticipation: '2024-10-15',
        result: 'Satisfactory',
        nextDue: '2025-01-15'
      }
    ]
  };

  // Diagnostic Analytics Data
  static diagnosticAnalytics = {
    monthlyStats: {
      totalTests: 2450,
      revenue: 1250000,
      patientCount: 1200,
      homeCollections: 185,
      reportTurnaroundTime: 18.5, // hours
      customerSatisfaction: 4.6
    },
    testWiseAnalysis: [
      { testName: 'Complete Blood Count', count: 385, revenue: 154000, percentage: 15.7 },
      { testName: 'Lipid Profile', count: 290, revenue: 261000, percentage: 11.8 },
      { testName: 'Liver Function Test', count: 245, revenue: 220500, percentage: 10.0 },
      { testName: 'Kidney Function Test', count: 220, revenue: 198000, percentage: 9.0 },
      { testName: 'Thyroid Profile', count: 195, revenue: 214500, percentage: 8.0 }
    ],
    monthlyTrends: [
      { month: 'Jul', tests: 2100, revenue: 1100000 },
      { month: 'Aug', tests: 2200, revenue: 1150000 },
      { month: 'Sep', tests: 2350, revenue: 1200000 },
      { month: 'Oct', tests: 2400, revenue: 1220000 },
      { month: 'Nov', tests: 2450, revenue: 1250000 },
      { month: 'Dec', tests: 2380, revenue: 1280000 }
    ],
    departmentPerformance: [
      { department: 'Biochemistry', tests: 1200, accuracy: 99.2, tat: 16.5 },
      { department: 'Hematology', tests: 650, accuracy: 99.5, tat: 14.2 },
      { department: 'Microbiology', tests: 400, accuracy: 98.8, tat: 24.8 },
      { department: 'Serology', tests: 200, accuracy: 99.1, tat: 18.3 }
    ]
  };

  // Enhanced Dashboard Statistics with role-specific data
  static getDashboardStats() {
    return {
      // Common stats
      totalPatients: this.patients.length,
      totalDoctors: this.doctors.length,
      todayAppointments: this.getAppointmentsByDate(new Date().toISOString().split('T')[0]).length,
      pendingReports: this.labTests.filter(test => test.status === 'Sample Collected').length,
      revenue: this.financialData.revenue,
      collections: this.financialData.collections,
      lowStockItems: this.getLowStockItems().length,
      equipmentDown: this.equipment.filter(eq => eq.status === 'Under Maintenance').length,
      
      // Hospital specific stats
      ipdOccupancy: Math.round((this.ipdPatients.length / 50) * 100),
      emergencyPatients: this.emergencyData.length,
      operatingTheatres: this.operationTheatres.filter(ot => ot.status === 'Occupied').length,
      icuOccupancy: Math.round((this.icuData.length / 10) * 100),
      maternityOccupancy: Math.round((this.motherChildData.maternityWard.occupiedBeds / this.motherChildData.maternityWard.totalBeds) * 100),
      
      // Doctor specific stats
      doctorOpdToday: this.doctorOpdAppointments.filter(apt => apt.status !== 'Cancelled').length,
      doctorIpdRounds: this.doctorIpdRounds.length,
      pendingPrescriptions: this.doctorPrescriptions.filter(rx => rx.followUpDate > new Date().toISOString().split('T')[0]).length,
      teleconsultToday: this.teleconsultations.filter(tc => tc.status === 'Completed').length,
      
      // Clinic specific stats
      clinicPatientsToday: this.appointments.filter(apt => apt.status === 'confirmed').length,
      pharmacyLowStock: this.clinicPharmacy.filter(med => med.currentStock <= med.minimumStock).length,
      emrRecordsToday: this.clinicEmrRecords.filter(emr => emr.visitDate === new Date().toISOString().split('T')[0]).length,
      
      // Diagnostic center specific stats
      homeCollectionsToday: this.homeCollectionRequests.filter(hc => hc.collectionDate === new Date().toISOString().split('T')[0]).length,
      diagnosticTestsToday: this.diagnosticTests.length,
      nablCompliant: this.nablCompliance.accreditationDetails.status === 'Active',
      avgTurnaroundTime: this.diagnosticAnalytics.monthlyStats.reportTurnaroundTime
    };
  }
}

export default DummyDataService;