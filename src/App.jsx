import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./components/Login";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import ProtectedRoute from "./routes/ProtectedRoute";

import AdminDashboard from "./pages/AdminDashboard";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import UserDashboard from "./pages/UserDashboard";

import Employees from "./pages/Employees";
import Attendance from "./pages/Attendance";
import Leave from "./pages/Leave";
import WorkUpdate from "./pages/WorkUpdate";

import DailyUpdates from "./pages/DailyUpdates";
import AdminDailyUpdates from "./pages/AdminDailyUpdates";

function App() {
  const token = localStorage.getItem("token");

  return (
    <BrowserRouter>

      {/* Navbar only after login */}
      {token && <Navbar />}

      <div style={{ display: "flex" }}>
        {/* Sidebar only after login */}
        {token && <Sidebar />}

        <div style={{ margin: "20px", flex: 1 }}>
          <Routes>

            {/* ===== PUBLIC ===== */}
            <Route path="/" element={<Login />} />

            {/* ===== ADMIN ROUTES ===== */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute allowedRole="admin">
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/employees"
              element={
                <ProtectedRoute allowedRole="admin">
                  <Employees />
                </ProtectedRoute>
              }
            />

            <Route
              path="/attendance"
              element={
                <ProtectedRoute allowedRole="admin">
                  <Attendance />
                </ProtectedRoute>
              }
            />

            <Route
              path="/leave"
              element={
                <ProtectedRoute allowedRole="admin">
                  <Leave />
                </ProtectedRoute>
              }
            />

            <Route
              path="/work"
              element={
                <ProtectedRoute allowedRole="admin">
                  <WorkUpdate />
                </ProtectedRoute>
              }
            />

            {/* ADMIN CAN SEE ALL EMPLOYEES' WORK */}
            <Route
              path="/admin/daily-updates"
              element={
                <ProtectedRoute allowedRole="admin">
                  <AdminDailyUpdates />
                </ProtectedRoute>
              }
            />

            {/* ===== EMPLOYEE ROUTES ===== */}
            <Route
              path="/employee"
              element={
                <ProtectedRoute allowedRole="employee">
                  <EmployeeDashboard />
                </ProtectedRoute>
              }
            />

            {/* EMPLOYEE WORK UPDATES PAGE */}
            <Route
              path="/daily-updates"
              element={
                <ProtectedRoute allowedRole="employee">
                  <DailyUpdates />
                </ProtectedRoute>
              }
            />

            {/* ===== USER ROUTES ===== */}
            <Route
              path="/user"
              element={
                <ProtectedRoute allowedRole="user">
                  <UserDashboard />
                </ProtectedRoute>
              }
            />

          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;