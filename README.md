# Healthcare Management System

A full-stack Healthcare Management System developed using **Java, Spring Boot, React.js and MySQL**. This application helps manage patient information, doctor details and appointments through a simple dashboard.

## Project Overview

The Healthcare Management System provides a centralized platform to manage basic healthcare operations. It connects a React frontend with a Spring Boot backend and stores information in a MySQL database.

## Technologies Used

| Technology | Purpose |
|---|---|
| Java | Backend programming |
| Spring Boot | REST API development |
| React.js | Frontend development |
| HTML | Page structure |
| CSS | Styling and layout |
| JavaScript | Frontend functionality |
| MySQL | Database management |
| Maven | Backend dependency management |
| npm | Frontend dependency management |

## Main Features

### 1. Patient Management
- Add new patient details.
- View patient records.
- Update patient information.
- Delete patient records.
- Validate patient information.

### 2. Doctor Management
- Add doctor details.
- View doctor records.
- Update and delete doctor information.

### 3. Appointment Management
- Book appointments.
- View appointment details.
- Update appointment status.
- Validate appointment dates.
- Check doctor availability for overlapping appointments.

### 4. Dashboard
- Simple React-based interface.
- Patient, doctor and appointment sections.
- Centralized view of healthcare information.

## Project Architecture

```text
React Frontend
      |
      | REST API Requests
      |
Spring Boot Backend
      |
      | Spring Data JPA
      |
MySQL Database
```

## Project Structure

```text
Healthcare-Management-System/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── src/
│   └── main/
│       ├── java/com/healthcare/
│       │   ├── controller/
│       │   ├── entity/
│       │   ├── repository/
│       │   ├── service/
│       │   └── HealthcareApplication.java
│       │
│       └── resources/
│           ├── application.properties
│           └── static/
│
├── pom.xml
├── README.md
└── .gitignore
```

## Requirements

- Java JDK 22
- Maven
- Node.js and npm
- MySQL Server
- Visual Studio Code or another suitable IDE

## How to Run the Project

### Step 1: Clone the repository

```bash
git clone https://github.com/praveenmidde18-crypto/Healthcare-Management-System.git
cd Healthcare-Management-System
```

### Step 2: Configure MySQL

Create or use a local MySQL server.

Configure the database credentials through environment variables.

For Windows PowerShell:

```powershell
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your_mysql_password"
```

The application uses the database:

```text
healthcare_db
```

### Step 3: Start the Spring Boot backend

From the main project folder, run:

```bash
mvn spring-boot:run
```

Backend URL:

```text
http://localhost:8081
```

### Step 4: Start the React frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

Open the frontend URL in your browser to use the application.

## API Endpoints

| Module | Endpoint | Operations |
|---|---|---|
| Patients | `/api/patients` | CRUD |
| Doctors | `/api/doctors` | CRUD |
| Appointments | `/api/appointments` | View, create and update status |

## Learning Outcomes

Through this project, I gained practical experience in:

- Java and Object-Oriented Programming.
- Developing REST APIs using Spring Boot.
- Building frontend interfaces using React.js.
- Connecting frontend and backend applications.
- Working with MySQL databases.
- Performing CRUD operations.
- Understanding full-stack application development.

## Future Enhancements

- User authentication and role-based access.
- Cloud deployment.
- CI/CD pipeline integration.
- Improved application security.
- Additional healthcare features.

## Author

**Praveen Midde**

B.Tech – Artificial Intelligence and Machine Learning

GitHub: https://github.com/praveenmidde18-crypto

---

*This project was developed as a learning project to gain practical experience in Java Full Stack Development.*
