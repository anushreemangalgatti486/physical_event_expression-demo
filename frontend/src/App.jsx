import { Navigate, Route, Routes } from "react-router-dom";
import ShellLayout from "./components/ShellLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { EventProvider } from "./context/EventContext";
import LoginPage from "./pages/LoginPage";
import AttendeeDashboard from "./pages/AttendeeDashboard";
import NavigationPage from "./pages/NavigationPage";
import ServicesPage from "./pages/ServicesPage";
import ParkingPage from "./pages/ParkingPage";
import AdminDashboard from "./pages/AdminDashboard";

function AppRoutes() {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={isAuthenticated ? <Navigate to="/" replace /> : <LoginPage />} />
      <Route
        path="/*"
        element={
          <ProtectedRoute>
            <EventProvider>
              <ShellLayout>
                <Routes>
                  <Route path="/" element={<AttendeeDashboard />} />
                  <Route path="/navigation" element={<NavigationPage />} />
                  <Route path="/services" element={<ServicesPage />} />
                  <Route path="/parking" element={<ParkingPage />} />
                  <Route
                    path="/admin"
                    element={
                      <ProtectedRoute requireAdmin>
                        <AdminDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </ShellLayout>
            </EventProvider>
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}
