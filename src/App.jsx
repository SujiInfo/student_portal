import { Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Login from "./pages/Login.jsx";
import Courses from "./pages/Courses.jsx";
import CourseDetails from "./pages/CourseDetails.jsx";

import Dashboard from "./pages/Dashboard.jsx";
import Profile from "./pages/Profile.jsx";
import MyCourses from "./pages/MyCourses.jsx";

import Admin from "./pages/Admin.jsx";
import AddCourse from "./pages/AddCourse.jsx";

import Unauthorized from "./pages/Unauthorized.jsx";
import NotFound from "./pages/NotFound.jsx";

function App() {

  const [role, setRole] = useState(null);

  return (
    <>
      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/login" element={<Login setRole={setRole} />} />

        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:id" element={<CourseDetails />} />

        {/* Student Protected Routes */}

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute role={role} allowedRole="student">
              <Dashboard />
            </ProtectedRoute>
          }
        >
          <Route path="profile" element={<Profile />} />
          <Route path="mycourses" element={<MyCourses />} />
        </Route>

        {/* Admin Protected Routes */}

        <Route
          path="/admin"
          element={
            <ProtectedRoute role={role} allowedRole="admin">
              <Admin />
            </ProtectedRoute>
          }
        >
          <Route path="addcourse" element={<AddCourse />} />
        </Route>

        <Route path="/unauthorized" element={<Unauthorized />} />

        <Route path="*" element={<NotFound />} />

      </Routes>
    </>
  );
}

export default App;