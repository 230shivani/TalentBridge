import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

/* LAYOUT */
import Layout from "./components/Layout";



/* PAGES */
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Blog from "./pages/Blog";
import Jobs from "./pages/Jobs";

import AllPages from "./pages/Allpages";
import ForgotPassword from "./pages/ForgotPassword";
import Subscription from "./pages/Subcription";
import CompanyDetails from "./pages/CompanyDetails";
import ApplyJob from "./pages/ApplyJob";
import CategoryPage from "./pages/CategoryPage";
import JobFair from "./pages/JobFair";
import JobFairDetails from "./pages/JobFairDetails";
import JobSeekerDashboard from "./pages/JobSeekerDashboard";
import EmployerDashboard from "./pages/EmployerDashboard";
import AdminLogin from "./pages/AdminLogin";

import AdminDashboard from "./pages/AdminDashboard";
import AdminLayout from "./components/AdminLayout";
import AdminUserDetails from "./pages/AdminUserDetails";
import EditEducation from "./pages/EditEducation";
import EditSkills from "./pages/EditSkills";
import EditProjects from "./pages/EditProjects";
import EditExperience from "./pages/EditExperience";
import Applications from "./pages/Applications"



/* 🔐 PROTECTED ROUTE */
function ProtectedRoute({ isLoggedIn, children }) {
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  return (
    <BrowserRouter>
      <Routes>

        {/* PUBLIC PAGES */}
        <Route path="/" element={<Layout isLoggedIn={isLoggedIn}><Home /></Layout>} />
        <Route path="/jobs" element={<Layout isLoggedIn={isLoggedIn}><Jobs /></Layout>} />
        <Route path="/blog" element={<Layout isLoggedIn={isLoggedIn}><Blog /></Layout>} />
        
        <Route path="/pages" element={<Layout isLoggedIn={isLoggedIn}><AllPages /></Layout>} />
        <Route path="/company/:companyName" element={<CompanyDetails />} />
        <Route path="/apply/:jobId" element={<ApplyJob />} />
        <Route path="/category/:categoryName" element={<CategoryPage />} />
        <Route path="/admin/users/:id" element={<AdminUserDetails />} />
        <Route path="/dashboard/edit-education" element={<EditEducation />} />
<Route path="/dashboard/edit-skills" element={<EditSkills />} />
<Route path="/dashboard/edit-projects" element={<EditProjects />} />
<Route path="/dashboard/edit-experience" element={<EditExperience />} />



        <Route
  path="/job-fair"
  element={
    <Layout isLoggedIn={isLoggedIn}>
      <JobFair />
    </Layout>
  }
/>

<Route
  path="/job-fair/:slug"
  element={
    <Layout isLoggedIn={isLoggedIn}>
      <JobFairDetails />
    </Layout>
  }
/>
✔ Ab Navbar ka Job Fair link kaam karega


<Route
  path="/dashboard"
  element={
    <ProtectedRoute isLoggedIn={isLoggedIn}>
      <Layout isLoggedIn={isLoggedIn}>
        <JobSeekerDashboard />
      </Layout>
    </ProtectedRoute>
  }
/>

<Route
  path="/dashboard/applications"
  element={
    <ProtectedRoute isLoggedIn={isLoggedIn}>
      <Layout isLoggedIn={isLoggedIn}>
        <Applications />
      </Layout>
    </ProtectedRoute>
  }
/>

<Route
  path="/employer-dashboard"
  element={
    <ProtectedRoute isLoggedIn={isLoggedIn}>
      <Layout isLoggedIn={isLoggedIn}>
        <EmployerDashboard />
      </Layout>
    </ProtectedRoute>
  }
/>



<Route path="/admin-login" element={<AdminLogin />} />

        {/* 🧠 ADMIN DASHBOARD (NO NAVBAR / FOOTER) */}
        
        <Route
  path="/admin-dashboard"
  element={<AdminDashboard />}
/>

     

        
        {/* 🔐 SUBSCRIPTION (LOGIN REQUIRED) */}
        <Route
          path="/subscription"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <Layout isLoggedIn={isLoggedIn}>
                <Subscription />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* 🔑 AUTH PAGES (NOW WITH HEADER + FOOTER) */}
        <Route
          path="/login"
          element={
            <Layout isLoggedIn={isLoggedIn}>
              <Login setIsLoggedIn={setIsLoggedIn} />
            </Layout>
          }
        />

        <Route
          path="/register"
          element={
            <Layout isLoggedIn={isLoggedIn}>
              <Register />  
            </Layout>
          }
        />


        <Route
          path="/forgot-password"
          element={
            <Layout isLoggedIn={isLoggedIn}>
              <ForgotPassword />
            </Layout>
          }
        />
                 
        {/* FALLBACK */}
        <Route path="*" element={<Navigate to="/" />} />
        
        
      </Routes>
    </BrowserRouter>
  );
}
