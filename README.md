# 🚖 RouteX — Ride Hailing Application

RouteX is a full-stack ride-hailing platform inspired by modern transportation apps. It allows users to book rides, drivers to manage trips, and both to interact in real time through a smooth and responsive interface.

Built using the MERN stack, the project focuses on real-time communication, secure authentication, and scalable architecture.

---

## ✨ Features

### 👤 User

- Register and login securely
- Book rides with pickup & drop locations
- Get fare estimation before booking
- Track rides in real time
- Make payments (cash / online)
- View trip history

### 🚗 Driver (Captain)

- Register with personal and vehicle details
- Accept or reject ride requests
- Start rides using OTP verification
- Navigate routes with live tracking
- View ride and earnings details

---

## ⚙️ Tech Stack

### Frontend

- React.js
- CSS
- Framer Motion
- GoMaps API

### Backend

- Node.js
- Express.js
- MongoDB
- Multer

### Tools & Libraries

- Axios
- JWT (Authentication)
- Socket.io (Real-time communication)

---

## 🧠 Highlights

- Real-time ride tracking using WebSockets
- Secure authentication with JWT
- Modular backend architecture
- Event-driven communication between user and driver

---

---

## Installation

### Prerequisites

- Node.js installed on your machine.
- MongoDB database setup.

### Steps to Run Locally

1. Clone the repository:

   ```bash
   git clone <repository-url>
   ```

2. Navigate to the project directory:

   ```bash
   cd uber-project
   ```

3. Set up the backend:

   - Navigate to the `backend` directory:
     ```bash
     cd backend
     ```
   - Install dependencies:
     ```bash
     npm install
     ```
   - Create a `.env` file with the following variables:
     ```env
     PORT=3000
     DB_URI=your-mongodb-connection-string
     JWT_SECRET=your-secret-key
     ```
   - Start the server:
     ```bash
     npm start
     ```

4. Set up the frontend:

   - Navigate to the `frontend` directory:
     ```bash
     cd ../frontend
     ```
   - Install dependencies:
     ```bash
     npm install
     ```
   - Start the development server:
     ```bash
     npm start
     ```

5. Access the application:
   - Frontend: `http://localhost:3000`
   - Backend: `http://localhost:5000`

---

## Folder Structure

```
uber-project/
  |-- backend/
  |     |-- controllers/
  |     |-- models/
  |     |-- routes/
  |     |-- server.js
  |
  |-- frontend/
  |     |-- src/
  |         |-- pages/
  |         |-- components/
  |         |-- App.js
  |-- README.md
```

---

## Key Endpoints

### Backend

- **User Registration**: `POST /user/register`
- **Driver Registration**: `POST /driver/register`
- **Login**: `POST /login`
- **Ride Booking**: `POST /rides`
- **Real-time Tracking**: `GET /tracking`

### Frontend

- **Landing Page**
- **User Login and Signup**
- **Driver Login and Signup**
- **Ride Booking Page**
- **Live Tracking Page**
- **Payment Page**

---
