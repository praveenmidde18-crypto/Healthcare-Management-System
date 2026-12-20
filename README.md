# Healthcare Appointment and Patient Management System

## Requirements
- JDK 17+
- Maven 3.6+
- MySQL 8+

## Setup
1. Create a MySQL user/password or use your local root account.
2. Open `src/main/resources/application.properties` and replace `YOUR_MYSQL_PASSWORD`.
3. Run `mvn spring-boot:run` from this folder.
4. Open http://localhost:8080

The application creates `healthcare_db` and its tables automatically (JPA `ddl-auto=update`).

## API endpoints
- `GET /api/patients` and `POST /api/patients`
- `GET /api/patients/{id}` and `DELETE /api/patients/{id}`
- `GET /api/doctors` and `POST /api/doctors`
- `GET /api/doctors/{id}` and `DELETE /api/doctors/{id}`
- `GET /api/appointments`
- `POST /api/appointments` with JSON:
  `{"patientId":1,"doctorId":1,"appointmentDateTime":"2030-05-10T10:00:00","reason":"Consultation"}`
- `PATCH /api/appointments/{id}/status?status=CONFIRMED`
  Valid statuses: BOOKED, CONFIRMED, COMPLETED, CANCELLED.

## Important notes
This is an educational starter project, not a production-ready healthcare system. It does not yet include user authentication/authorization, audit logs, encryption, consent management, or regulatory compliance controls. Do not use real patient information. Before real deployment, add Spring Security, password hashing, role-based access, validation, backups, HTTPS, audit logging and privacy safeguards.
