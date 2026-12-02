import { Routes, Route, Navigate } from "react-router-dom";

import { Toaster } from "react-hot-toast";

import AuthLayout from "./layouts/AuthLayout";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import AdminDashboard from "./pages/admin/AdminDashboard";
import StudentDashboard from "./pages/student/StudentDashboard";
import Unauthorized from "./pages/Unauthorized";
import ProtectedRoute from "./components/auth/ProtectedRoute";

// Phase 3 – Course Management
import AdminCourses from "./components/courses/AdminCourses";
import CreateCourse from "./components/courses/CreateCourse";
import EditCourse from "./components/courses/EditCourse";
import CourseCatalog from "./pages/student/CourseCatalog";
import CourseDetails from "./components/courses/CourseDetails";

export default function App() {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
        }}
      />

      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Authentication Routes */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />

          <Route path="/register" element={<Register />} />
        </Route>

        {/* Admin Routes */}
        <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />

          <Route path="/admin/courses" element={<AdminCourses />} />

          <Route path="/admin/courses/create" element={<CreateCourse />} />

          <Route path="/admin/courses/:id/edit" element={<EditCourse />} />

          <Route
            path="/admin/courses/:id"
            element={<CourseDetails isAdmin />}
          />
        </Route>

        {/* Student Routes */}
        <Route element={<ProtectedRoute allowedRoles={["STUDENT"]} />}>
          <Route path="/student/dashboard" element={<StudentDashboard />} />
        </Route>

        {/* Shared Course Routes */}
        <Route element={<ProtectedRoute allowedRoles={["STUDENT", "ADMIN"]} />}>
          <Route path="/courses" element={<CourseCatalog />} />

          <Route path="/courses/:id" element={<CourseDetails />} />
        </Route>

        {/* Unauthorized Route */}
        <Route element={<ProtectedRoute />}>
          <Route path="/unauthorized" element={<Unauthorized />} />
        </Route>

        {/* Fallback Route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
