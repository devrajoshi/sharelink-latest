// src/App.tsx
import React, { Suspense, lazy, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import {
  ThemeProvider,
  CssBaseline,
  CircularProgress,
  Box,
} from "@mui/material";
import { MobXProvider } from "./providers/MobXProvider";
import { observer } from "mobx-react-lite";
import { useStore } from "./hooks/useStore";
import { theme } from "./app/config/theme";

// Layout Components (lazy-loaded)
const MainLayout = lazy(() => import("./components/layout/MainLayout"));
const Login = lazy(() => import("./components/layout/Login"));
const Register = lazy(() => import("./components/layout/Register"));
const NotFound = lazy(() => import("./components/layout/NotFound"));
const Dashboard = lazy(() => import("./components/layout/Dashboard"));

// Protected Route Component
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = observer(
  ({ children }) => {
    console.log("🔒 ProtectedRoute rendering");
    const { authStore } = useStore();
    console.log("🔐 Auth status:", authStore.isAuthenticated);
    return authStore.isAuthenticated ? (
      <>{children}</>
    ) : (
      <Navigate to="/login" replace />
    );
  }
);

const LoadingScreen: React.FC = () => {
  console.log("⏳ Loading screen showing");
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
      }}
    >
      <CircularProgress color="primary" />
    </Box>
  );
};

const AppContent: React.FC = observer(() => {
  console.log("🎨 AppContent rendering");

  const { authStore } = useStore();
  console.log("👤 Auth Store retrieved:", authStore);
  console.log("🔓 Is Authenticated:", authStore.isAuthenticated);

  useEffect(() => {
    console.log("✅ AppContent mounted");
  }, []);

  return (
    <Router>
      <Suspense fallback={<LoadingScreen />}>
        <Routes>
          {/* Public Routes */}
          <Route
            path="/login"
            element={
              authStore.isAuthenticated ? (
                <Navigate to="/dashboard" replace />
              ) : (
                <Login />
              )
            }
          />
          <Route
            path="/register"
            element={
              authStore.isAuthenticated ? (
                <Navigate to="/dashboard" replace />
              ) : (
                <Register />
              )
            }
          />

          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <MainLayout>
                  <Dashboard />
                </MainLayout>
              </ProtectedRoute>
            }
          />

          {/* Default Redirects */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </Router>
  );
});

const App: React.FC = () => {
  console.log("🚀 App component rendering");

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <MobXProvider>
        <AppContent />
      </MobXProvider>
    </ThemeProvider>
  );
};

export default App;
