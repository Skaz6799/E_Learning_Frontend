import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import LoadingSpinner from "./LoadingSpinner";

export const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <LoadingSpinner fullScreen text="Checking credentials..." />;
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Check if role is allowed
  if (allowedRoles.length > 0) {
    const userRole = user.role.toLowerCase();
    const isAllowed = allowedRoles.some((role) => {
      const normalized = role.toLowerCase();
      // Handle faculty vs instructor
      if (normalized === "faculty" && userRole === "instructor") return true;
      if (normalized === "instructor" && userRole === "faculty") return true;
      return normalized === userRole;
    });

    if (!isAllowed) {
      // Redirect to their own dashboard
      if (userRole === "admin") {
        return <Navigate to="/adminHome/addCourse" replace />;
      } else if (userRole === "instructor") {
        return <Navigate to="/facultyHome" replace />;
      } else {
        return <Navigate to="/studentHome/viewCourseByStudent" replace />;
      }
    }
  }

  return children;
};

export default ProtectedRoute;
