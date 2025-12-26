# Setup Instructions

## Environment Variables

### Backend (Server/.env)
Create a `.env` file in the `Server` directory with the following:

```env
# Database Configuration
DATABASE_URL=postgresql://postgres:V@pg123@localhost:5432/medicare_db

# JWT Secret Key (change this in production!)
JWT_SECRET_KEY=your-super-secret-jwt-key-change-this-in-production

# Cookie Secret (change this in production!)
COOKIE_SECRET=your-super-secret-cookie-key-change-this-in-production

# Server Port (optional, defaults to 5000)
PORT=5000
```

### Frontend (Client/.env)
Create a `.env` file in the `Client` directory with the following:

```env
# Backend API URL
VITE_BACKEND_URL=http://localhost:5000
```

## What Was Fixed

### 1. Authentication System
- ✅ Fixed `useAxiosSecure` to work with cookie-based authentication (removed localStorage token logic)
- ✅ Updated `useAxiosPublic` to send cookies with requests
- ✅ Fixed Header component to handle user properties correctly
- ✅ Fixed `useRoleCheck` hook to work without @tanstack/react-query dependency

### 2. Backend API Improvements
- ✅ Standardized all API responses to include `success` field
- ✅ Added role column to users table with migration support
- ✅ Added `updateUserRole` endpoint for admin role management
- ✅ Fixed response formats for consistency across all endpoints
- ✅ Improved error handling and messages

### 3. Frontend-Backend Connections
- ✅ Connected UserManagement page to backend API (fetch, update role, delete)
- ✅ Connected PatientList page to backend API (fetch all patients)
- ✅ Created PatientDetails page for viewing full patient information
- ✅ Fixed Register.jsx to use axios hooks instead of hardcoded URLs
- ✅ Added proper loading states and error handling throughout

### 4. New Features
- ✅ Patient details page with full patient information display
- ✅ Role management system (Admin, Doctor, Nurse, Patient, Staff)
- ✅ Proper error messages and loading indicators

## Running the Application

1. **Start the backend:**
   ```bash
   cd Server
   npm run dev
   ```
   The server will run on `http://localhost:5000`

2. **Start the frontend:**
   ```bash
   cd Client
   npm run dev
   ```
   The frontend will run on `http://localhost:5173`

## API Endpoints

### User Endpoints
- `GET /api/user/get-all` - Get all users (requires auth)
- `POST /api/user/signup` - Create new user
- `POST /api/user/login` - Login user
- `POST /api/user/logout` - Logout user
- `GET /api/user/me` - Get current user (requires auth)
- `PATCH /api/user/update` - Update current user (requires auth)
- `PATCH /api/user/update-role` - Update user role (requires auth)
- `DELETE /api/user/delete/:id` - Delete user (requires auth)

### Patient Endpoints
- `GET /api/patient/get-all` - Get all patients (requires auth)
- `GET /api/patient/:id` - Get patient by ID (requires auth)
- `GET /api/patient/search?phn=xxx` - Search patient by PHN (requires auth)
- `POST /api/patient/create` - Create new patient (requires auth)
- `PATCH /api/patient/update/:id` - Update patient (requires auth)
- `DELETE /api/patient/delete/:id` - Delete patient (requires auth)

## Notes

- All authenticated endpoints require a valid session cookie
- The backend uses cookie-based authentication (httpOnly, signed cookies)
- User roles: Admin, Doctor, Nurse, Patient, Staff
- Default role for new users is "Patient"
- The database will automatically add the role column to existing tables







