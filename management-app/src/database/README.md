# Database Reference

The complete database setup for the Medical Management System is located at:

**`medical-app-repo/database/complete_database_setup.sql`**

This consolidated SQL file contains:
- All schemas (patient_portal, healthcare_providers, appointments, medical_records, billing, notifications, audit, security)
- All tables with ABDM, HPR, HFR, FHIR R4, NHCX, and DPDP Act 2023/2025 compliance
- User permissions setup
- Indexes and triggers

## Setup Instructions

Navigate to the database directory and run:

```bash
cd ../../database
psql -U postgres -d medical_management_system -f complete_database_setup.sql
```

For detailed documentation, see: `database/README.md`
