import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import Index from "./pages/Index";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminAnnouncements from "./pages/admin/AdminAnnouncements";
import UserManagement from "./pages/admin/UserManagement";
import ScheduleManager from "./pages/admin/ScheduleManager";
import StaffDashboard from "./pages/staff/StaffDashboard";
import StaffAnnouncements from "./pages/staff/StaffAnnouncements";
import StaffMaterials from "./pages/staff/StaffMaterials";
import StaffSchedule from "./pages/staff/StaffSchedule";
import StudentDashboard from "./pages/student/StudentDashboard";
import StudentAnnouncements from "./pages/student/StudentAnnouncements";
import StudentSchedule from "./pages/student/StudentSchedule";
import StudentMaterials from "./pages/student/StudentMaterials";
import StudentNotifications from "./pages/student/StudentNotifications";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']}><DashboardLayout /></ProtectedRoute>}>
            <Route index element={<AdminDashboard />} />
            <Route path="announcements" element={<AdminAnnouncements />} />
            <Route path="users" element={<UserManagement />} />
            <Route path="schedule" element={<ScheduleManager />} />
          </Route>

          {/* Staff Routes */}
          <Route path="/staff" element={<ProtectedRoute allowedRoles={['staff']}><DashboardLayout /></ProtectedRoute>}>
            <Route index element={<StaffDashboard />} />
            <Route path="announcements" element={<StaffAnnouncements />} />
            <Route path="materials" element={<StaffMaterials />} />
            <Route path="schedule" element={<StaffSchedule />} />
          </Route>

          {/* Student Routes */}
          <Route path="/student" element={<ProtectedRoute allowedRoles={['student']}><DashboardLayout /></ProtectedRoute>}>
            <Route index element={<StudentDashboard />} />
            <Route path="announcements" element={<StudentAnnouncements />} />
            <Route path="schedule" element={<StudentSchedule />} />
            <Route path="materials" element={<StudentMaterials />} />
            <Route path="notifications" element={<StudentNotifications />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
