# Product Requirements Document (PRD)

**Product Name:** MedMeeasy Medical Management System  
**Version:** 1.0 (Initial PRD Draft)  
**Last Updated:** 2025-10-25  
**Authors:** Product Management & Architecture Team  
**Status:** Draft for Review  

---

## 1. Document Purpose & Audience
This Product Requirements Document (PRD) formalizes the functional, non-functional, compliance, security, and operational requirements for the MedMeeasy platform. It is intended for:
- Product Owners (scope, prioritization)
- Engineering Teams (implementation details)
- UX Designers (user journeys, interaction flows)
- QA/Test Teams (test planning & traceability)
- Compliance & Security (validation & audits)
- Stakeholders/Executives (roadmap & outcomes)

---

## 2. Background & Strategic Rationale
India’s healthcare ecosystem is undergoing rapid digitization driven by ABDM and data protection mandates (DPDP Act). There is fragmentation of patient data, operational inefficiencies in scheduling, and lack of standardized interoperable interfaces. MedMeeasy addresses these gaps by:
- Providing a single interoperable layer (FHIR R4 compliant) for exchange across EHRs (Epic, Cerner), aggregators (Practo), and insurance (NHCX).
- Reducing administrative overhead via automated scheduling, availability management, and queue optimization.
- Enforcing compliance from inception (ABDM, DPDP, FHIR, NHCX) for accelerated certification.
- Enabling actionable reporting (clinical, operational, financial) for scaling facilities.

---

## 3. Vision & Success Criteria
### 3.1 Vision Statement
Deliver a unified, secure, and compliant healthcare operating system for India that seamlessly connects patients, providers, and facilities while enabling interoperability and trust.

### 3.2 Business Outcomes
| Outcome | Target | Measurement Window |
|---------|--------|--------------------|
| Reduced admin overhead | 40% | Post go-live (3 months) |
| Appointment success rate | >95% | Rolling 30 days |
| Patient registration completion | >85% | Rolling 30 days |
| Uptime | >99.5% | Monthly |
| FHIR conformance | 100% core resources | Certification audit |
| User satisfaction (CSAT) | >4.5/5 | Quarterly survey |

### 3.3 KPIs & Monitoring Hooks
- Registration funnel conversion (page-level events)
- Slot search latency (95th percentile)
- Appointment abandonment rate
- FHIR request success vs. validation failures
- Consent grant vs. withdrawal rates
- Peak concurrent authenticated sessions

---

## 4. Scope Definition
### 4.1 In-Scope (Phase 1–4)
- Patient registration, profile, consent, audit logging
- Doctor onboarding, availability & slot generation
- Appointment booking lifecycle (book, confirm, cancel, reschedule, complete, no-show)
- Facility registration & attribution of providers
- Billing record creation & payment orchestration (initial stub for payment gateway integration)
- FHIR Resources: Patient, Practitioner, Appointment, Observation (vitals), CapabilityStatement
- Security core: JWT auth, RBAC, MFA (TOTP), email verification workflow
- Data protection: DPDP consent & audit trail
- Deployment pipeline (staging → production with monitoring)

### 4.2 Out-of-Scope (Current Release)
- Full telemedicine (video integration)
- Insurance claim adjudication workflows (NHCX advanced forms)
- AI-based scheduling optimization
- Advanced prescription management & e-prescribing
- Mobile native apps (iOS/Android)
- Blockchain health record persistence

### 4.3 Assumptions
- All facilities will provide valid HFR identifiers prior to onboarding
- Doctors possess valid HPR IDs and license data
- External FHIR-consuming systems support OAuth2 or JWT-based access
- Initial hosting is single-region (India) with readiness for multi-region later

### 4.4 Constraints
- Regulatory changes may adjust consent schema
- DPDP enforcement timelines may accelerate encryption deadlines
- Public network bandwidth variability affects frontend performance on 3G

---

## 5. Stakeholders & RACI
| Role | Name/Group | Responsible | Accountable | Consulted | Informed |
|------|------------|------------|------------|-----------|----------|
| Product Owner | Product Team | R | A | C | I |
| Engineering Lead (Backend) | Backend Team | R |  | C | I |
| Engineering Lead (Frontend) | Frontend Team | R |  | C | I |
| Security & Compliance | Compliance Cell | R |  | C | I |
| QA/Test Manager | QA Team | R |  | C | I |
| DevOps | Platform Ops | R |  | C | I |
| Executive Sponsor | Leadership |  | A |  | I |

---

## 6. User Personas
| Persona | Description | Primary Goals | Pain Points | Key Features |
|---------|-------------|---------------|-------------|--------------|
| Patient | Citizen seeking healthcare access | Fast booking, record access, transparency | Long waits, lost records | Registration, appointments, profile, billing |
| Doctor | Licensed practitioner (HPR ID) | Efficient schedule, reduced admin | Double booking, manual updates | Availability management, queue view |
| Facility Admin | Hospital/clinic operations manager | Utilization, compliance, revenue visibility | Fragmented systems | Dashboard, provider management |
| Compliance Officer | Ensures regulatory adherence | Audit readiness, traceability | Manual log aggregation | Audit reports, consent ledger |
| External System | EHR/aggregator/insurer | Standards-based data exchange | Proprietary formats | FHIR APIs & CapabilityStatement |

---

## 7. User Journeys (High-Level)
### 7.1 Patient Registration & Verification
1. Visit registration page → enter personal + contact + optional ABHA ID
2. System validates uniqueness (email/phone) & format
3. Record persisted; verification token generated
4. Email sent → patient clicks verification link
5. Account marked verified → login allowed

### 7.2 Appointment Booking Flow
1. Select specialization
2. View filtered doctors (fees, experience, availability)
3. Choose date → dynamic slot grid generated
4. Select slot → availability revalidated → queue number assigned
5. Billing record created → confirmation sent (patient & doctor)

### 7.3 Doctor Day Start
1. Login → dashboard shows today’s appointments + statuses
2. Manage availability (add block-out if needed)
3. Mark appointments completed → triggers observation capture (future)

### 7.4 FHIR Patient Resource Retrieval (External System)
1. External client calls /fhir/r4/Patient?name=… with Bearer token
2. Backend builds search parameter map → repository query
3. Matching entities mapped to FHIR Patient resources → Bundle returned

---

## 8. Functional Requirements (Prioritized)
Each requirement retains original ID mapping for traceability. Priority uses MoSCoW: M (Must), S (Should), C (Could), W (Won’t now).

| ID | Description | Priority | Release | Acceptance Criteria |
|----|-------------|----------|---------|---------------------|
| PR-001 | Patient registration with mandatory fields | M | Phase 1 | All required fields validated & persisted |
| PR-006 | Email verification sent post-registration | M | Phase 1 | Token generated, email dispatched, status updates |
| DR-004 | Doctor specialization categorization | M | Phase 1 | Specialization taxonomy stored & queryable |
| DA-003 | Time slots auto-generated from availability | M | Phase 1 | Slot list computed using consultation duration |
| AB-004 | Validate slot availability before booking | M | Phase 1 | Race-safe check preventing double-booking |
| AB-007 | Queue & estimated wait time calc | S | Phase 2 | Algorithm returns avg wait based on position |
| BM-001 | Billing record created on appointment booking | M | Phase 1 | Billing row persisted linked to appointment |
| FP-001 | Expose FHIR Patient resource | M | Phase 1 | /fhir/r4/Patient accessible & returns valid Bundle |
| FA-003 | Appointment status tracking in FHIR | S | Phase 2 | Status maps correctly to FHIR codes |
| EV-003 | Verification tokens expire after 24h | M | Phase 1 | Expired tokens rejected with appropriate error |
| AA-005 | Account lock after 5 failed attempts | S | Phase 2 | Counter increments & locks account state |
| CM-002 | Track consent purpose (treatment, billing, research) | M | Phase 1 | Each consent row includes purpose enum |
| AL-001 | Log all data access events | M | Phase 1 | Create structured audit record per access |
| NFR-P-001 | API latency <500ms (95%) | M | Phase 3 | Performance test report meets threshold |
| NFR-SEC-006 | Rate limiting on APIs | S | Phase 2 | Excess requests return 429 |
| NFR-C-003 | FHIR R4 specification compliance | M | Phase 2 | Validation tool passes core resources |

Additional full requirement catalogue retained in source specification (Appendix A mapping).

### 8.1 Traceability Matrix (Sample Segment)
| Feature | Requirement IDs | Test Cases | Metrics |
|---------|-----------------|-----------|--------|
| Registration | PR-001..PR-008, EV-001..EV-005 | REG-UT-01..08, REG-INT-01..03 | Funnel conversion |
| Booking | AB-001..AB-010, AM-001..AM-008 | BOOK-UT-01..10, BOOK-INT-01..05 | Slot latency, abandonment |
| FHIR API | FP-001..005, FPR-001..004, FA-001..004, FO-001..003, FC-001..003 | FHIR-VAL-01..15 | Validation pass rate |
| Consent | CM-001..005 | CONS-UT-01..05 | Withdrawals vs. grants |

---

## 9. Non-Functional Requirements Summary
| Category | Key NFRs | Measurement |
|----------|----------|------------|
| Performance | NFR-P-001..005 | APM dashboards & load tests |
| Scalability | NFR-S-001..004 | Horizontal scaling tests |
| Reliability | NFR-R-001..005 | Uptime monitor, backup reports |
| Security | NFR-SEC-001..007 | Vulnerability & penetration reports |
| Usability | NFR-U-001..005 | UX heuristic & accessibility audit |
| Maintainability | NFR-M-001..005 | Static analysis & coverage tools |
| Compliance | NFR-C-001..005 | Audit artifacts & certification |

---

## 10. System Architecture (Detailed)
### 10.1 Layered Overview
```
Presentation: React Patient App (3000), React Management App (3001)
API Layer: Spring Boot Backend (8081) - Controllers → Services → Repositories → Entities
Integration Layer: FHIR Mapper & Resource Builder
Data Layer: PostgreSQL (Schemas: patient_portal, abdm_integration, audit_logs, dpdp_compliance, nhcx_claims, reporting_analytics, workflow_engine, fhir_resources)
Security Layer: JWT auth, RBAC, MFA, audit logging, consent enforcement
```

### 10.2 Component Interaction (Sequence: Appointment Booking)
```mermaid
sequenceDiagram
  participant P as Patient (UI)
  participant FE as Frontend React
  participant BE as Backend API
  participant SVC as AppointmentService
  participant DB as PostgreSQL
  P->>FE: Select specialization & doctor
  FE->>BE: GET /doctors/{id}/availability
  BE->>DB: Query availability slots
  DB-->>BE: Slot data
  BE-->>FE: JSON slot list
  P->>FE: Choose slot & submit reason
  FE->>BE: POST /appointments
  BE->>SVC: Validate & create
  SVC->>DB: Persist appointment + billing record
  DB-->>SVC: Success
  SVC-->>BE: Confirmation payload
  BE-->>FE: Booking success (queue number)
  FE-->>P: Show confirmation
```

### 10.3 Architecture Diagram (Logical)
```mermaid
graph TD
  A[Patient App] --> B[Backend API]
  M[Management App] --> B
  B --> C[FHIR Module]
  B --> D[Service Layer]
  D --> E[Repositories]
  E --> F[(PostgreSQL)]
  B --> G[Security & Auth]
  B --> H[Audit & Consent]
  C --> F
  G --> F
  H --> F
```

### 10.4 Data Flow (FHIR Patient Search)
```mermaid
flowchart LR
  Client -->|HTTP GET /fhir/r4/Patient?name=Arun| API
  API --> Mapper
  Mapper --> Repo
  Repo --> DB[(patients + fhir_patients)]
  DB --> Repo
  Repo --> Mapper
  Mapper --> API
  API -->|Bundle JSON| Client
```

---

## 11. Data Model Overview
### 11.1 Core Entities (Abstracted)
| Entity | Key Fields | Relationships |
|--------|-----------|---------------|
| Patient | patient_id, email, phone, abha_id | 1:1 credentials, 1:M appointments, 1:M consents |
| Doctor | doctor_id, hpr_id, specialization | 1:M appointments, M:1 facility |
| Facility | facility_id, hfr_id, type | 1:M doctors |
| Appointment | appointment_id, status, slot time | M:1 patient, M:1 doctor, M:1 facility |
| Billing | billing_id, amount, status | 1:1 appointment |
| Consent | consent_id, purpose, active | M:1 patient |
| AuditLog | log_id, action, resource | Independent with referencing IDs |

### 11.2 ER Diagram (Simplified)
```mermaid
erDiagram
  Patient ||--o{ Appointment : books
  Doctor ||--o{ Appointment : attends
  Facility ||--o{ Doctor : employs
  Appointment ||--|| Billing : generates
  Patient ||--o{ Consent : grants
  Patient ||--o{ AuditLog : triggers
  Doctor ||--o{ AuditLog : triggers
  Appointment ||--o{ AuditLog : triggers
```

### 11.3 Compliance Data Zones
- PII: patients, doctors, facilities (encrypted at rest)
- Sensitive health data: observations (LOINC-coded)
- Consent ledger: consent_management (immutability enforced via append-only pattern)
- Audit logs: partitioned by month, retention strategy (7 years)

---

## 12. API Specification (Condensed & Patterns)
### 12.1 REST Standards
- Versioning: Path-based /api/v1 planned for future
- Pagination: page, size, sort parameters
- Error Handling: Standard error envelope with trace ID
- Idempotency: POST booking constrained by slot uniqueness composite

### 12.2 FHIR Conventions
- Media Type: application/fhir+json
- Bundles: search responses return type=searchset
- Validation: HAPI FHIR validator before response emission (Phase 2)

### 12.3 Security Headers
- Authorization: Bearer <JWT>
- X-Request-ID (client provided or generated)
- X-RateLimit-Remaining (Phase 2)

---

## 13. UX & Accessibility Requirements
| Area | Requirement | Rationale |
|------|-------------|-----------|
| Forms | Real-time validation with inline hints | Reduce abandonment |
| Navigation | Persistent contextual breadcrumbs (Mgmt App) | Orientation for admins |
| Accessibility | ARIA roles on interactive components | Screen reader support |
| Responsiveness | Layout adapts ≥320px width | Mobile-first adoption |
| Error Feedback | Distinct visual + semantic indicators | Rapid recovery |

---

## 14. Security & Compliance Controls
| Control | Mechanism | Requirement Mapping |
|---------|----------|---------------------|
| AuthN | JWT + MFA (TOTP) | AA-001..007 |
| AuthZ | Role & resource path policies | AA-003..004 |
| Data Encryption | AES-256 at rest, TLS1.3 in transit | NFR-SEC-001, NFR-SEC-005 |
| Input Sanitization | Central validation + encoder | NFR-SEC-004 |
| Rate Limiting | Token bucket (Phase 2) | NFR-SEC-006 |
| Audit Logging | Structured immutable append | AL-001..005 |
| Consent Enforcement | Middleware pre-controller checks | CM-001..005 |
| Password Policy | Strength + rotation + lockouts | PR-007, AA-005, AA-007 |

---

## 15. Testing Strategy & Coverage Model
| Layer | Test Type | Tools | Targets |
|-------|-----------|-------|---------|
| Unit | JUnit 5 + Mockito | Services, mappers | Logic correctness |
| Integration | Spring Boot Test + TestContainers | DB + API flows | End-to-end persistence |
| FHIR Validation | HAPI Validator | Resources & Bundles | Conformance matrix |
| Security | OWASP ZAP / custom scripts | Auth flows, injection | Vulnerability absence |
| Performance | JMeter / k6 | Booking, search endpoints | Latency & throughput |
| UAT | Scripted persona journeys | Full workflows | Acceptance criteria |

### 15.1 Test Data Strategy
- Synthetic anonymized patient & doctor records
- Slot generation algorithm edge cases (overlaps, blocked times)
- FHIR resource variant sets (minimal vs. extended attributes)

### 15.2 Quality Gates
- Build PASS required pre-merge
- Coverage >80% enforced via CI threshold
- FHIR validator: 0 critical errors allowed

---

## 16. Deployment & Operations
### 16.1 Environments
| Env | Purpose | Data | Access |
|-----|---------|------|--------|
| Dev | Feature dev | Synthetic | Open to dev team |
| Staging | Pre-prod validation | Sanitized subset | Restricted |
| Prod | Live operations | Real | Strict RBAC |

### 16.2 Release Cadence
- Bi-weekly minor releases
- Quarterly major feature drops
- Emergency hotfix SLA: <4 hours

### 16.3 Observability
- Metrics: request latency, error rate, auth failures, slot generation time
- Alerts: latency breach, DB pool exhaustion, audit write failure
- Tracing: Distributed traces for booking sequence (Phase 2)

---

## 17. Risks & Mitigations (Expanded)
| Risk | Category | Impact | Probability | Mitigation | Owner |
|------|----------|--------|------------|------------|-------|
| FHIR drift from spec | Technical | High | Medium | Continuous validation pipeline | Backend Lead |
| Performance degradation at scale | Technical | High | Medium | Load tests & caching strategy | DevOps |
| Regulatory change (DPDP addendum) | Compliance | High | Low | Modular consent schema | Compliance Officer |
| Security breach attempt (credential stuffing) | Security | Critical | Medium | MFA + rate limiting + anomaly detection | Security Team |
| External API downtime (ABDM) | Integration | Medium | Medium | Circuit breaker + fallback queue | Backend Lead |

---

## 18. Roadmap (Phased)
| Phase | Timeline | Theme | Highlights |
|-------|---------|-------|-----------|
| 1 | Weeks 1–8 | Core Foundations | Registration, Booking, FHIR base |
| 2 | Weeks 9–12 | Security & Interop | OAuth2, MFA, validator integration |
| 3 | Weeks 13–16 | Quality & Scale | Load, security, coverage, optimization |
| 4 | Weeks 17–20 | Deployment & Go-Live | CI/CD, staging, UAT, production |
| 5 | Post-Go-Live | Enhancement | Telemedicine, AI scheduling, multilingual |

---

## 19. Metrics & Analytics Dashboard (Future Spec)
| Dashboard | Metrics | Drill-down |
|-----------|--------|-----------|
| Operations | Uptime, latency, error rate | Endpoint-specific latency |
| Engagement | Registrations, bookings, cancellations | Cohort segmentation |
| Compliance | Audit events, consent changes | Resource access heatmap |
| Financial | Revenue by facility, payment failures | Payment method breakdown |

---

## 20. Open Questions
| ID | Question | Owner | Resolution Due |
|----|----------|-------|----------------|
| Q-01 | Final payment gateway selection? | Product | Phase 2 planning |
| Q-02 | ABHA ID validation API SLA? | Compliance | Before ABDM certification |
| Q-03 | Data archival format for audit logs? | DevOps | Pre Phase 3 |
| Q-04 | Slot overbooking policy (edge rounding)? | Product | Before load testing |

---

## 21. Glossary (Extended)
- ABDM: Ayushman Bharat Digital Mission
- ABHA: National Health ID
- DPDP: Digital Personal Data Protection Act
- FHIR: Fast Healthcare Interoperability Resources
- HPR/HFR: Health Professional/Facility Registry
- NHCX: National Health Claims Exchange
- MFA: Multi-Factor Authentication
- RBAC: Role-Based Access Control
- PII: Personally Identifiable Information
- SLA: Service Level Agreement
- TOTP: Time-based One-Time Password

---

## 22. Appendix A – Source Requirement Mapping
This PRD distills and restructures content from the original Product Development Document. Full granular requirements (IDs PR-001..PR-008, etc.) remain authoritative in the source. Updates will synchronize via a versioning process (see Change Control section future addition).

---

## 23. Export Guidance (Markdown → MS Word)
### 23.1 Using Pandoc (Recommended)
Install Pandoc then run:
```
pandoc Product-Requirements-Document.md -o Product-Requirements-Document.docx --from markdown --toc --number-sections
```

### 23.2 VS Code Extension
- Install "Markdown All in One" or "Docs to Word" extension
- Open `Product-Requirements-Document.md`
- Use command palette: Export to Word (if supported)

### 23.3 Diagram Conversion
- Mermaid diagrams: Use https://mermaid.live → export PNG/SVG → insert into Word
- Sequence & ER diagrams: Export as PNG; add alt text for accessibility.

### 23.4 Styling Recommendations in Word
- Map H1 → Title Style, H2 → Heading 1, tables to Word Table Style Medium 2
- Insert page breaks before major sections (Architecture, Data Model, Roadmap)

---

## 24. Change Log
| Version | Date | Author | Summary |
|---------|------|--------|---------|
| 0.9 | 2025-10-25 | Product/Arch Team | Initial structured PRD derived from spec |
| 1.0 | TBD | Stakeholders | Approved & baselined |

---

## 25. Approval (To Be Completed Post Review)
| Role | Name | Signature | Date |
|------|------|-----------|------|
| Product Owner |  |  |  |
| Engineering Lead |  |  |  |
| Compliance Officer |  |  |  |
| Security Lead |  |  |  |

---

**End of PRD**
