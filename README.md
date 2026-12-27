# Employee & Task Management System

A full-stack web application built using **Java, Spring Boot, React.js and MySQL** to manage employees, assign tasks, track work progress and monitor organizational activities.

## Overview

The Employee & Task Management System provides separate dashboards for administrators and employees, with secure authentication and role-based access control.

## Features

### Authentication & Security
- JWT-based authentication.
- BCrypt password encryption.
- Role-based access for Admin and Employee.
- Protected frontend routes.

### Employee Management
- Create new employee accounts.
- View all employees.
- Update employee information.
- Delete employee records.
- Automatically generate employee codes.

### Task Management
- Create and assign tasks to employees.
- Set task priorities: Low, Medium and High.
- Set task deadlines.
- Track task status: Pending, In Progress and Completed.
- Employees can view their assigned tasks.
- Employees can update their task status.
- Maintain task status history.

### Dashboard
**Admin Dashboard**
- Total employees.
- Total tasks.
- Pending tasks.
- In-progress tasks.
- Completed tasks.

**Employee Dashboard**
- Personal task statistics.
- Assigned tasks.
- Task deadlines and priorities.
- Task status updates.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, Tailwind CSS |
| Backend | Java 25, Spring Boot |
| Security | Spring Security, JWT |
| Database | MySQL |
| ORM | Spring Data JPA, Hibernate |
| API Testing | Postman |
| Build Tools | Maven, npm |
| Version Control | Git, GitHub |

## Project Structure

```text
employee-management/
├── backend/
│   ├── src/
│   └── pom.xml
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
└── README.md
```

Adjust the folder names above to match your actual repository.

## Getting Started

### Prerequisites

- Java 21 or later
- Node.js and npm
- MySQL Server
- IntelliJ IDEA or another Java IDE
- Visual Studio Code

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd employee-management
```

### 2. Configure MySQL

Create the database:

```sql
CREATE DATABASE employee_management_db;
```

Configure the database connection in the backend's `application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/employee_management_db
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}

spring.jpa.hibernate.ddl-auto=update
server.port=8080
```

Configure your JWT secret and initial Admin credentials using environment variables. Never commit real credentials or secrets.

### 3. Run the backend

Open the backend project and execute:

```bash
mvn clean install
mvn spring-boot:run
```

Backend URL:

`http://localhost:8080`

### 4. Run the frontend

Navigate to the frontend directory:

```bash
npm install
npm run dev
```

Frontend URL:

`http://localhost:5173`

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Employee registration |
| POST | `/api/auth/login` | User login |

### Employee Management

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/admin/employees` | Create employee |
| GET | `/api/admin/employees` | Get all employees |
| GET | `/api/admin/employees/{id}` | Get employee |
| PUT | `/api/admin/employees/{id}` | Update employee |
| DELETE | `/api/admin/employees/{id}` | Delete employee |

### Task Management

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/admin/tasks` | Create and assign task |
| GET | `/api/admin/tasks` | Get all tasks |
| GET | `/api/admin/tasks/{id}` | Get task by ID |
| GET | `/api/employee/tasks/my-tasks` | Get assigned tasks |
| PATCH | `/api/employee/tasks/{id}/status` | Update task status |

### Dashboard

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/admin/dashboard` | Admin statistics |
| GET | `/api/employee/dashboard` | Employee statistics |

## Database Entities

- User
- Employee
- Task
- TaskHistory

## Security

- Passwords are encrypted using BCrypt.
- JWT tokens are used for authentication.
- Spring Security enforces role-based authorization.
- Employees can update only their own assigned tasks.
- Admin-only operations are protected.

## Testing

Backend APIs were tested using Postman, covering:

- User registration and login.
- JWT authentication.
- Employee CRUD operations.
- Task creation and assignment.
- Employee task updates.
- Task history.
- Dashboard statistics.


UI

<img width="2555" height="1349" alt="image" src="https://github.com/user-attachments/assets/d1265532-a36d-4639-be58-f44f6ca46c86" />
<img width="2558" height="1048" alt="image" src="https://github.com/user-attachments/assets/486d568b-2da4-4c65-b4bc-fe20c96638d1" />
<img width="2558" height="1142" alt="image" src="https://github.com/user-attachments/assets/a4dbe4bb-e9db-4a79-85a4-4beb431c5121" />
<img width="2558" height="1342" alt="image" src="https://github.com/user-attachments/assets/189b0860-6708-44a0-a059-0ca7c15ffada" />
<img width="2229" height="1263" alt="image" src="https://github.com/user-attachments/assets/639c38c3-fae0-461b-b030-b9adf3ce7f13" />



## Author

**Vijayasankar**

GitHub: https://github.com/vijayasankar22

Portfolio: (https://vijayasankar-portfolio.vercel.app/)

---

*Built as an Employee & Task Management System using Java Spring Boot, React.js and MySQL.*
