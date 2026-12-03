import { Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";

// Layouts
import AuthLayout from "./layouts/AuthLayout";

// Phase 2 – Authentication and Authorization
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

// Phase 4 – Student Enrollment and Learning
import MyCourses from "./pages/student/MyCourses";
import CourseLearning from "./pages/student/CourseLearning";

// Phase 4 – Admin Lesson Management
import AdminLessons from "./pages/admin/AdminLessons";
import CreateLesson from "./pages/admin/CreateLesson";
import EditLesson from "./pages/admin/EditLesson";

import AdminQuizzes from "./pages/admin/quizzes/AdminQuizzes";
import ManageQuiz from "./pages/admin/quizzes/ManageQuiz";
import TakeQuiz from "./pages/student/quizzes/TakeQuiz";
import QuizResult from "./pages/student/quizzes/QuizResult";
import QuizAttempts from "./pages/student/quizzes/QuizAttempts";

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
        {/* Default Route */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Authentication Routes */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />

          <Route path="/register" element={<Register />} />
        </Route>

        {/* Admin Routes */}
        <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
          {/* Admin Dashboard */}
          <Route path="/admin/dashboard" element={<AdminDashboard />} />

          {/* Phase 3 – Course Management */}
          <Route path="/admin/courses" element={<AdminCourses />} />

          <Route path="/admin/courses/create" element={<CreateCourse />} />

          <Route path="/admin/courses/:id/edit" element={<EditCourse />} />

          <Route
            path="/admin/courses/:id"
            element={<CourseDetails isAdmin />}
          />

          {/* Phase 4 – Lesson Management */}
          <Route
            path="/admin/courses/:courseId/lessons"
            element={<AdminLessons />}
          />

          <Route
            path="/admin/courses/:courseId/lessons/create"
            element={<CreateLesson />}
          />

          <Route
            path="/admin/courses/:courseId/lessons/:lessonId/edit"
            element={<EditLesson />}
          />
          <Route
            path="/admin/courses/:courseId/quizzes"
            element={<AdminQuizzes />}
          />

          <Route path="/admin/quizzes/:quizId" element={<ManageQuiz />} />
        </Route>

        {/* Student Routes */}
        <Route element={<ProtectedRoute allowedRoles={["STUDENT"]} />}>
          {/* Student Dashboard */}
          <Route path="/student/dashboard" element={<StudentDashboard />} />

          {/* Phase 4 – Student Enrollment */}
          <Route path="/student/my-courses" element={<MyCourses />} />

          {/* Phase 4 – Course Learning and Progress */}
          <Route
            path="/student/courses/:courseId/learn"
            element={<CourseLearning />}
          />

          <Route path="/student/quizzes/:quizId" element={<TakeQuiz />} />

          <Route
            path="/student/quizzes/:quizId/attempts"
            element={<QuizAttempts />}
          />

          <Route
            path="/student/quiz-results/:attemptId"
            element={<QuizResult />}
          />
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
