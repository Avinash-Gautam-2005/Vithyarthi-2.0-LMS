// components/route-gaurd/index.jsx
import { Navigate, useLocation } from "react-router-dom";
import { Fragment } from "react";

// Add isPublicAuthPage prop
function RouteGuard({ authenticated, user, element, isPublicAuthPage }) {
  const location = useLocation();

  console.log(authenticated, user, "useruser (from RouteGuard)"); // For debugging

  // Rule 1: User is NOT authenticated AND current path is NOT a public auth page
  // Redirects unauthenticated users from protected routes to /auth
  if (!authenticated && !isPublicAuthPage) { // Check !isPublicAuthPage
    return <Navigate to="/auth" />;
  }

  // Rule 2: User IS authenticated AND current path IS a public auth page
  // Redirects authenticated users AWAY from /auth
  if (authenticated && isPublicAuthPage) {
    // Redirect authenticated users from /auth to their appropriate dashboard/home
    if (user?.role === "instructor") {
      return <Navigate to="/instructor" />;
    }
    return <Navigate to="/home" />; // Default for students
  }

  // Rule 3: Authenticated but NOT an instructor, AND trying to access instructor paths
  // Or trying to access auth path when already logged in as student
  if (
    authenticated &&
    user?.role !== "instructor" &&
    location.pathname.includes("instructor")
  ) {
    return <Navigate to="/home" />; // Or specific student dashboard
  }

  // Rule 4: Authenticated as an instructor, AND not on an instructor path
  if (
    authenticated &&
    user?.role === "instructor" &&
    !location.pathname.includes("instructor")
  ) {
    return <Navigate to="/instructor" />;
  }

  // If no redirection rules are met, render the element
  return <Fragment>{element}</Fragment>;
}

export default RouteGuard;