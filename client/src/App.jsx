import { Routes, Route } from 'react-router-dom';
import AuthPage from './pages/auth/index.jsx'
import RouteGuard from './components/route-gaurd/index.jsx';
import { useContext } from 'react';
import { AuthContext } from './context/auth-context/index.jsx';
import InstructorDashboardPage from './pages/instructor/index.jsx';
import StudentViewCommonLayout from './components/student-view/common-layout.jsx';
import StudentHomePage from './pages/student/home/index.jsx';
import NotFoundPage from './pages/not-found/index.jsx';
import AddNewCoursePage from './pages/instructor/add-new-course.jsx';
import StudentViewCoursesPage from './pages/student/courses/index.jsx';
import StudentViewCourseDetailsPage from './pages/student/course-details/index.jsx';
import PaypalPaymentReturnPage from './pages/student/payment-return/index.jsx';
import StudentCoursesPage from './pages/student/student-courses/index.jsx';
import StudentViewCourseProgressPage from './pages/student/course-progress/index.jsx';


function App() {
  const { auth, loading } = useContext(AuthContext); // Destructure loading as well

  // Optional: Show a global loading state if auth data is not yet available
  if (loading) {
    return <div>Loading application...</div>; // Or your Skeleton component
  }

  return (
    <Routes>
      {/* Auth Page Route: Should be accessible when not authenticated, but redirects authenticated users */}
      <Route
        path="/auth"
        element={
          <RouteGuard
            element={<AuthPage />}
            authenticated={auth?.authenticate}
            user={auth?.user}
            // Add a prop to indicate this is an auth-related public page
            isPublicAuthPage={true}
          />
        }
      />

      {/* Instructor Dashboard (Protected Route) */}
      <Route
        path="/instructor"
        element={
          <RouteGuard
            element={<InstructorDashboardPage />}
            authenticated={auth?.authenticate}
            user={auth?.user}
          />
        }
      />
      <Route
        path="/instructor/create-new-course"
        element={
          <RouteGuard
            element={<AddNewCoursePage />}
            authenticated={auth?.authenticate}
            user={auth?.user}
          />
        }
      />

      <Route
        path="/instructor/edit-course/:courseId"
        element={
          <RouteGuard
            element={<AddNewCoursePage />}
            authenticated={auth?.authenticate}
            user={auth?.user}
          />
        }
      />

      {/* Student View Common Layout (Protected Route for general student pages) */}
      {/* Assuming StudentViewCommonLayout contains the nested routes for student pages like /student-home or / */}
      <Route
        path="/" // This path should typically be for authenticated users' default view
        element={
          <RouteGuard
            element={<StudentViewCommonLayout />} // This common layout might render specific student pages inside
            authenticated={auth?.authenticate}
            user={auth?.user}
          />
        }
      >
        {/* Nested routes for StudentViewCommonLayout */}
        {/* These paths are relative to the parent path ("/") */}
        <Route path="" element={<StudentHomePage />} /> {/* Matches "/" */}
        <Route path="home" element={<StudentHomePage />} /> {/* Matches "/home" */}
        <Route path="courses" element={<StudentViewCoursesPage />} />
        <Route path="course/details/:id" element={<StudentViewCourseDetailsPage/>} />
        <Route path="payment-return" element={<PaypalPaymentReturnPage />} />
        <Route path="student-courses" element={<StudentCoursesPage />} />
        <Route path="course-progress/:id" element={<StudentViewCourseProgressPage />} />
        {/* Add other student-related routes here, e.g., <Route path="courses" element={<StudentCourses />} /> */}
      </Route>

      {/* NotFoundPage: If you want to show it for both authenticated/unauthenticated, it typically goes outside RouteGuard.
          If it should only show if not logged in, put it inside a specific RouteGuard setup.
          For a catch-all, it often doesn't need a RouteGuard if the RouteGuard on other paths handles unauthenticated redirects.
      */}
      <Route path="*" element={<NotFoundPage />} />

    </Routes>
  );
}

export default App;