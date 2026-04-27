import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { EventProvider } from './contexts/EventContext';
import LandingPage from './pages/LandingPage';
import AdminLogin from './pages/AdminLogin';
import StudentLogin from './pages/StudentLogin';
import AdminDashboard from './pages/AdminDashboard';
import StudentDashboard from './pages/StudentDashboard';
import CreateEvent from './pages/CreateEvent';
import EditEvent from './pages/EditEvent';
import EventDetails from './pages/EventDetails';
import EventRegistration from './pages/EventRegistration';
import EventSelect from './pages/EventSelect';
import ParticipantManagement from './pages/ParticipantManagement';
import QRAttendance from './pages/QRAttendance';
import WinnerUpdate from './pages/WinnerUpdate';
import CertificateGeneration from './pages/CertificateGeneration';
import BrowseEvents from './pages/BrowseEvents';
import MyRegistrations from './pages/MyRegistrations';
import MyCertificates from './pages/MyCertificates';
import StudentProfile from './pages/StudentProfile';
import Notifications from './pages/Notifications';

const ProtectedRoute = ({ children, requireAdmin = false }) => {
  const { user, loading, isAdmin, isStudent } = useAuth();
  
  if (loading) return <div className="flex items-center justify-center min-h-screen bg-gray-100"><div className="text-gray-600">Loading...</div></div>;
  
  if (!user) return <Navigate to="/" replace />;
  
  if (requireAdmin && !isAdmin()) return <Navigate to="/student-dashboard" replace />;
  
  return children;
};

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/admin-login" element={<AdminLogin />} />
      <Route path="/student-login" element={<StudentLogin />} />
      
      <Route path="/admin-dashboard" element={
        <ProtectedRoute requireAdmin>
          <AdminDashboard />
        </ProtectedRoute>
      } />
      
      <Route path="/student-dashboard" element={
        <ProtectedRoute>
          <StudentDashboard />
        </ProtectedRoute>
      } />
      
      <Route path="/create-event" element={
        <ProtectedRoute requireAdmin>
          <CreateEvent />
        </ProtectedRoute>
      } />
      
      <Route path="/edit-event/:id" element={
        <ProtectedRoute requireAdmin>
          <EditEvent />
        </ProtectedRoute>
      } />
      
      <Route path="/event/:id" element={
        <ProtectedRoute>
          <EventDetails />
        </ProtectedRoute>
      } />
      
      <Route path="/register/:eventId" element={
        <ProtectedRoute>
          <EventRegistration />
        </ProtectedRoute>
      } />
      
      <Route path="/participants/:eventId" element={
        <ProtectedRoute requireAdmin>
          <ParticipantManagement />
        </ProtectedRoute>
      } />
      
      <Route path="/attendance/:eventId" element={
        <ProtectedRoute requireAdmin>
          <QRAttendance />
        </ProtectedRoute>
      } />
      
      <Route path="/winners/:eventId" element={
        <ProtectedRoute requireAdmin>
          <WinnerUpdate />
        </ProtectedRoute>
      } />
      
      <Route path="/certificates/:eventId" element={
        <ProtectedRoute requireAdmin>
          <CertificateGeneration />
        </ProtectedRoute>
      } />
      
      <Route path="/profile" element={
        <ProtectedRoute>
          <StudentProfile />
        </ProtectedRoute>
      } />
      
      <Route path="/notifications" element={
        <ProtectedRoute>
          <Notifications />
        </ProtectedRoute>
      } />

      {/* Admin event selection pages (no eventId) */}
      <Route path="/participants" element={
        <ProtectedRoute requireAdmin>
          <EventSelect title="Participant Management" description="Select an event to view participants" actionLabel="View Participants" actionPath="/participants" />
        </ProtectedRoute>
      } />

      <Route path="/attendance" element={
        <ProtectedRoute requireAdmin>
          <EventSelect title="QR Attendance" description="Select an event to manage attendance" actionLabel="Mark Attendance" actionPath="/attendance" />
        </ProtectedRoute>
      } />

      <Route path="/winners" element={
        <ProtectedRoute requireAdmin>
          <EventSelect title="Update Winners" description="Select an event to record winners" actionLabel="Update Winners" actionPath="/winners" />
        </ProtectedRoute>
      } />

      <Route path="/certificates" element={
        <ProtectedRoute requireAdmin>
          <EventSelect title="Certificate Generation" description="Select an event to generate certificates" actionLabel="Generate Certificates" actionPath="/certificates" />
        </ProtectedRoute>
      } />

      {/* Student pages */}
      <Route path="/events" element={
        <ProtectedRoute>
          <BrowseEvents />
        </ProtectedRoute>
      } />

      <Route path="/my-registrations" element={
        <ProtectedRoute>
          <MyRegistrations />
        </ProtectedRoute>
      } />

      <Route path="/my-certificates" element={
        <ProtectedRoute>
          <MyCertificates />
        </ProtectedRoute>
      } />
      
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <EventProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </EventProvider>
    </AuthProvider>
  );
}

export default App;
