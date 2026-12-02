import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';

// Public Pages
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import CoursesPage from './pages/CoursesPage';
import AdmissionsPage from './pages/AdmissionsPage';
import FacilitiesPage from './pages/FacilitiesPage';
import FacultyPage from './pages/FacultyPage';
import CcsuWeblinksPage from './pages/CcsuWeblinksPage';
import PlacementsPage from './pages/PlacementsPage';
import LatestUpdatesPage from './pages/LatestUpdatesPage';
import ApplicationFormPage from './pages/ApplicationFormPage';

// Admin Components & Pages
import ProtectedRoute from './components/admin/ProtectedRoute';
import AdminLayout from './components/admin/AdminLayout';
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminAdmissionsPage from './pages/admin/AdminAdmissionsPage';
import AdminNoticesPage from './pages/admin/AdminNoticesPage';
import AdminCoursesPage from './pages/admin/AdminCoursesPage';
import AdminFacultyPage from './pages/admin/AdminFacultyPage';
import AdminLandingMediaPage from './pages/admin/AdminLandingMediaPage';
import AdminSettingsPage from './pages/admin/AdminSettingsPage';
import AdminScholarshipsPage from './pages/admin/AdminScholarshipsPage';
import AdminTestimonialsPage from './pages/admin/AdminTestimonialsPage';
import AdminGovernancePage from './pages/admin/AdminGovernancePage';
import AdminCompliancePage from './pages/admin/AdminCompliancePage';
import AdminFacilitiesPage from './pages/admin/AdminFacilitiesPage';
import AdminCampusUpdatesPage from './pages/admin/AdminCampusUpdatesPage';
import AdminWeblinksPage from './pages/admin/AdminWeblinksPage';

export default function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Institutional Portal & Dedicated Category Pages */}
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/courses" element={<CoursesPage />} />
            <Route path="/admissions" element={<AdmissionsPage />} />
            <Route path="/facilities" element={<FacilitiesPage />} />
            <Route path="/faculty" element={<FacultyPage />} />
            <Route path="/ccsu-weblinks" element={<CcsuWeblinksPage />} />
            <Route path="/placements" element={<PlacementsPage />} />
            <Route path="/latest-updates" element={<LatestUpdatesPage />} />
            <Route path="/application-form" element={<ApplicationFormPage />} />
            <Route path="/apply" element={<ApplicationFormPage />} />

            {/* Admin Authentication */}
            <Route path="/admin/login" element={<AdminLoginPage />} />

            {/* Protected Admin Console */}
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="/admin/dashboard" replace />} />
              <Route path="dashboard" element={<AdminDashboardPage />} />
              <Route path="admissions" element={<AdminAdmissionsPage />} />
              <Route path="courses" element={<AdminCoursesPage />} />
              <Route path="scholarships" element={<AdminScholarshipsPage />} />
              <Route path="faculty" element={<AdminFacultyPage />} />
              <Route path="media" element={<AdminLandingMediaPage />} />
              <Route path="gallery" element={<AdminLandingMediaPage />} />
              <Route path="notices" element={<AdminNoticesPage />} />
              <Route path="testimonials" element={<AdminTestimonialsPage />} />
              <Route path="governance" element={<AdminGovernancePage />} />
              <Route path="compliance" element={<AdminCompliancePage />} />
              <Route path="facilities" element={<AdminFacilitiesPage />} />
              <Route path="campus-updates" element={<AdminCampusUpdatesPage />} />
              <Route path="weblinks" element={<AdminWeblinksPage />} />
              <Route path="settings" element={<AdminSettingsPage />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AppProvider>
    </AuthProvider>
  );
}
