import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import Auth from "./pages/Auth";

import AdminDashboard from "./pages/admin/AdminDashboard";
import StaffDashboard from "./pages/staff/StaffDashboard";
import StudentDashboard from "./pages/student/StudentDashboard";
import { DashboardLayout } from "./components/DashboardLayout";
import NotFound from "./pages/NotFound";
import Settings from "./pages/Settings";

// Import all pages
import Analytics from "./pages/admin/Analytics";
import Admissions from "./pages/admin/Admissions";
import AdminStudents from "./pages/admin/Students";
import AdminFees from "./pages/admin/Fees";
import AdminHostel from "./pages/admin/Hostel";
import AdminExams from "./pages/admin/Exams";

import StaffStudents from "./pages/staff/Students";
import StaffFees from "./pages/staff/Fees";
import StaffHostel from "./pages/staff/Hostel";
import StaffExams from "./pages/staff/Exams";

import Admission from "./pages/student/Admission";
import StudentFees from "./pages/student/Fees";
import StudentHostel from "./pages/student/Hostel";
import Library from "./pages/student/Library";
import PayFee from "./pages/student/PayFee";
import FeeSlip from "./pages/student/FeeSlip";
import StudentExams from "./pages/student/Exams";

const queryClient = new QueryClient();

const ProtectedRoute = ({ children, requiredRole }: { children: React.ReactNode; requiredRole?: string }) => {
  const { user, userRole, loading } = useAuth();
  
  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/auth" />;
  if (requiredRole && userRole?.role !== requiredRole) return <Navigate to="/dashboard" />;
  
  return <>{children}</>;
};

const AppRoutes = () => {
  const { user, userRole, loading } = useAuth();

  // Redirect to role-specific dashboard when user lands on generic /dashboard
  const getRoleBasedRedirect = (): string | null => {
    if (!userRole?.role) return null; // wait until role loads to avoid defaulting to student
    if (userRole.role === 'admin') return '/dashboard/admin';
    if (userRole.role === 'staff') return '/dashboard/staff';
    if (userRole.role === 'student') return '/dashboard/student';
    return '/dashboard/student'; // safe fallback
  };

  return (
    <Routes>
      <Route
        path="/auth"
        element={
          user ? (getRoleBasedRedirect() ? <Navigate to={getRoleBasedRedirect()!} /> : <div>Loading...</div>) : <Auth />
        }
      />
      <Route
        path="/"
        element={
          user ? (getRoleBasedRedirect() ? <Navigate to={getRoleBasedRedirect()!} /> : <div>Loading...</div>) : <Auth />
        }
      />
      
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            {getRoleBasedRedirect() ? <Navigate to={getRoleBasedRedirect()!} replace /> : <div>Loading...</div>}
          </ProtectedRoute>
        }
      />
      
      <Route path="/dashboard/settings" element={
        <ProtectedRoute>
          <DashboardLayout><Settings /></DashboardLayout>
        </ProtectedRoute>
      } />

      {/* Admin Routes */}
      <Route path="/dashboard/admin" element={<ProtectedRoute requiredRole="admin"><DashboardLayout><AdminDashboard /></DashboardLayout></ProtectedRoute>} />
      <Route path="/dashboard/admin/analytics" element={<ProtectedRoute requiredRole="admin"><DashboardLayout><Analytics /></DashboardLayout></ProtectedRoute>} />
      <Route path="/dashboard/admin/admissions" element={<ProtectedRoute requiredRole="admin"><DashboardLayout><Admissions /></DashboardLayout></ProtectedRoute>} />
      <Route path="/dashboard/admin/students" element={<ProtectedRoute requiredRole="admin"><DashboardLayout><AdminStudents /></DashboardLayout></ProtectedRoute>} />
      <Route path="/dashboard/admin/fees" element={<ProtectedRoute requiredRole="admin"><DashboardLayout><AdminFees /></DashboardLayout></ProtectedRoute>} />
      <Route path="/dashboard/admin/hostel" element={<ProtectedRoute requiredRole="admin"><DashboardLayout><AdminHostel /></DashboardLayout></ProtectedRoute>} />
      <Route path="/dashboard/admin/exams" element={<ProtectedRoute requiredRole="admin"><DashboardLayout><AdminExams /></DashboardLayout></ProtectedRoute>} />

      {/* Staff Routes */}
      <Route path="/dashboard/staff" element={<ProtectedRoute requiredRole="staff"><DashboardLayout><StaffDashboard /></DashboardLayout></ProtectedRoute>} />
      <Route path="/dashboard/staff/students" element={<ProtectedRoute requiredRole="staff"><DashboardLayout><StaffStudents /></DashboardLayout></ProtectedRoute>} />
      <Route path="/dashboard/staff/fees" element={<ProtectedRoute requiredRole="staff"><DashboardLayout><StaffFees /></DashboardLayout></ProtectedRoute>} />
      <Route path="/dashboard/staff/hostel" element={<ProtectedRoute requiredRole="staff"><DashboardLayout><StaffHostel /></DashboardLayout></ProtectedRoute>} />
      <Route path="/dashboard/staff/exams" element={<ProtectedRoute requiredRole="staff"><DashboardLayout><StaffExams /></DashboardLayout></ProtectedRoute>} />

      {/* Student Routes */}
      <Route path="/dashboard/student" element={<ProtectedRoute requiredRole="student"><DashboardLayout><StudentDashboard /></DashboardLayout></ProtectedRoute>} />
      <Route path="/dashboard/student/admission" element={<ProtectedRoute requiredRole="student"><DashboardLayout><Admission /></DashboardLayout></ProtectedRoute>} />
      <Route path="/dashboard/student/fees" element={<ProtectedRoute requiredRole="student"><DashboardLayout><StudentFees /></DashboardLayout></ProtectedRoute>} />
      <Route path="/dashboard/student/hostel" element={<ProtectedRoute requiredRole="student"><DashboardLayout><StudentHostel /></DashboardLayout></ProtectedRoute>} />
      <Route path="/dashboard/student/library" element={<ProtectedRoute requiredRole="student"><DashboardLayout><Library /></DashboardLayout></ProtectedRoute>} />
      <Route path="/dashboard/student/exams" element={<ProtectedRoute requiredRole="student"><DashboardLayout><StudentExams /></DashboardLayout></ProtectedRoute>} />
      <Route path="/dashboard/student/pay-fee" element={<ProtectedRoute requiredRole="student"><DashboardLayout><PayFee /></DashboardLayout></ProtectedRoute>} />
      <Route path="/dashboard/student/fee-slip" element={<ProtectedRoute requiredRole="student"><DashboardLayout><FeeSlip /></DashboardLayout></ProtectedRoute>} />
      
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
