import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/common/ProtectedRoute";
import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";
import GroupChatModal from "./components/chat/GroupChatModal";

// Public Pages
import HomePage from "./pages/public/HomePage";
import LoginPage from "./pages/public/LoginPage";
import RegisterPage from "./pages/public/RegisterPage";
import CoursesPage from "./pages/public/CoursesPage";
import CourseDetailPage from "./pages/public/CourseDetailPage";
import NewsPage from "./pages/public/NewsPage";
import ContactPage from "./pages/public/ContactPage";

// Admin Pages
import AddCoursePage from "./pages/admin/AddCoursePage";
import CourseDetailsPage from "./pages/admin/CourseDetailsPage";
import FacultyDetailsPage from "./pages/admin/FacultyDetailsPage";
import StudentDetailsPage from "./pages/admin/StudentDetailsPage";
import AdminReportsPage from "./pages/admin/AdminReportsPage";
import ChangePasswordPage from "./pages/admin/ChangePasswordPage";

// Student Pages
import RequestCoursePage from "./pages/student/RequestCoursePage";
import ViewRequestPage from "./pages/student/ViewRequestPage";
import OwnCoursePage from "./pages/student/OwnCoursePage";
import CourseLearningPage from "./pages/student/CourseLearningPage";

// Faculty Pages
import FacultyHome from "./pages/faculty/FacultyHome";
import FacultyManageLessonsPage from "./pages/faculty/FacultyManageLessonsPage";
import FacultyQuizBuilderPage from "./pages/faculty/FacultyQuizBuilderPage";
import FacultyStudentsPage from "./pages/faculty/FacultyStudentsPage";

// Layout wrapper to conditionally show standard Navbar and Footer
const AppLayout = ({ children, onOpenChat }) => {
  const location = useLocation();
  const isLearningRoom = location.pathname.includes("/studentHome/learning/");

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {!isLearningRoom && <Navbar onOpenChat={onOpenChat} />}
      <main className="flex-1">{children}</main>
      {!isLearningRoom && <Footer />}
    </div>
  );
};

export const App = () => {
  const [chatModalOpen, setChatModalOpen] = useState(false);

  return (
    <AuthProvider>
      <BrowserRouter>
        <AppLayout onOpenChat={() => setChatModalOpen(true)}>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/courses" element={<CoursesPage />} />
            <Route path="/courses/:id" element={<CourseDetailPage />} />
            <Route path="/news" element={<NewsPage />} />
            <Route path="/contact" element={<ContactPage />} />

            {/* Admin Routes (Slide 12: /adminHome/addCourse) */}
            <Route
              path="/adminHome"
              element={<Navigate to="/adminHome/addCourse" replace />}
            />
            <Route
              path="/adminHome/addCourse"
              element={
                <ProtectedRoute allowedRoles={["admin"]}>
                  <AddCoursePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/adminHome/courseDetails"
              element={
                <ProtectedRoute allowedRoles={["admin"]}>
                  <CourseDetailsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/adminHome/facultyDetails"
              element={
                <ProtectedRoute allowedRoles={["admin"]}>
                  <FacultyDetailsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/adminHome/studentDetails"
              element={
                <ProtectedRoute allowedRoles={["admin"]}>
                  <StudentDetailsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/adminHome/reports"
              element={
                <ProtectedRoute allowedRoles={["admin"]}>
                  <AdminReportsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/adminHome/lessons"
              element={
                <ProtectedRoute allowedRoles={["admin"]}>
                  <FacultyManageLessonsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/adminHome/changePassword"
              element={
                <ProtectedRoute allowedRoles={["admin"]}>
                  <ChangePasswordPage />
                </ProtectedRoute>
              }
            />

            {/* Student Routes (Slide 13: /studentHome/viewCourseByStudent) */}
            <Route
              path="/studentHome"
              element={<Navigate to="/studentHome/viewCourseByStudent" replace />}
            />
            <Route
              path="/studentHome/viewCourseByStudent"
              element={
                <ProtectedRoute allowedRoles={["student"]}>
                  <RequestCoursePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/studentHome/viewRequest"
              element={
                <ProtectedRoute allowedRoles={["student"]}>
                  <ViewRequestPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/studentHome/ownCourse"
              element={
                <ProtectedRoute allowedRoles={["student"]}>
                  <OwnCoursePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/studentHome/learning/:courseId"
              element={
                <ProtectedRoute allowedRoles={["student"]}>
                  <CourseLearningPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/studentHome/changePassword"
              element={
                <ProtectedRoute allowedRoles={["student"]}>
                  <ChangePasswordPage />
                </ProtectedRoute>
              }
            />

            {/* Faculty (Instructor) Routes */}
            <Route
              path="/facultyHome"
              element={
                <ProtectedRoute allowedRoles={["instructor", "faculty"]}>
                  <FacultyHome />
                </ProtectedRoute>
              }
            />
            <Route
              path="/facultyHome/addCourse"
              element={
                <ProtectedRoute allowedRoles={["instructor", "faculty"]}>
                  <AddCoursePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/facultyHome/lessons"
              element={
                <ProtectedRoute allowedRoles={["instructor", "faculty"]}>
                  <FacultyManageLessonsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/facultyHome/quizBuilder"
              element={
                <ProtectedRoute allowedRoles={["instructor", "faculty"]}>
                  <FacultyQuizBuilderPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/facultyHome/students"
              element={
                <ProtectedRoute allowedRoles={["instructor", "faculty"]}>
                  <FacultyStudentsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/facultyHome/changePassword"
              element={
                <ProtectedRoute allowedRoles={["instructor", "faculty"]}>
                  <ChangePasswordPage />
                </ProtectedRoute>
              }
            />

            {/* Catch-all redirect */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppLayout>

        {/* Global Group Discussion Chat Modal */}
        <GroupChatModal
          isOpen={chatModalOpen}
          onClose={() => setChatModalOpen(false)}
        />
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
