import React, { useState, useEffect, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import axios from 'axios';
import Login from './components/reuse/Login';
import { API_BASE_URL } from './services/apiConfig';
import { medaApi } from './services/medaApi';
import { energyApi } from './services/energyApi';

const medaTheme = createTheme({
  palette: {
    primary: {
      main: '#1e2e66',
      dark: '#16224d',
      light: '#40569b',
    },
  },
  typography: {
    fontSize: 12.5,
    fontFamily: "'Noto Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },
});

// Lazy-loaded layout & route pages to keep initial Login bundle tiny
const Sidebar = lazy(() => import('./components/reuse/Sidebar'));
const Dashboard = lazy(() => import('./components/reuse/Dashboard'));
const Accounts = lazy(() => import('./components/accounts/Accounts'));
const Templates = lazy(() => import('./components/templates/Templates'));
const ShowData = lazy(() => import('./components/templates/ShowData'));
const Settings = lazy(() => import('./components/settings/Settings'));

// MEDA Integration Lazy Page Imports
const MedaLogin = lazy(() => import('./components/meda/MedaLogin'));
const MedaFetch = lazy(() => import('./components/meda/MedaFetch'));
const MedaSyncHistory = lazy(() => import('./components/meda/MedaSyncHistory'));
const MedaRawData = lazy(() => import('./components/meda/MedaRawData'));
const MedaApiLogs = lazy(() => import('./components/meda/MedaApiLogs'));
const MedaStructuredData = lazy(() => import('./components/meda/MedaStructuredData'));
const KusumDistrictDataView = lazy(() => import('./components/meda/KusumDistrictDataView'));

const RouteFallback = () => (
  <div className="flex min-h-screen w-full items-center justify-center bg-slate-50 text-sm font-semibold text-slate-500">
    Loading portal...
  </div>
);

const isSuperuserSession = () => {
  const token = localStorage.getItem('token');
  if (!token) return false;
  try {
    const rawUser = localStorage.getItem('user');
    if (!rawUser) return false;
    const parsed = JSON.parse(rawUser);
    return Boolean(parsed && parsed.is_superuser === true);
  } catch {
    return false;
  }
};

// Strict Protected Route Wrapper for Superuser Auth
const ProtectedRoute = ({ children }) => {
  if (!isSuperuserSession()) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

// Meda Access Guard: Only accessible when Superuser + MEDA or KUSUM connection is active
const MedaProtectedRoute = ({ children, isMedaConnected }) => {
  if (!isSuperuserSession()) {
    return <Navigate to="/login" replace />;
  }
  if (!isMedaConnected) {
    return <Navigate to="/meda/login" replace />;
  }
  return children;
};

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [isMedaConnected, setIsMedaConnected] = useState(false);

  const refreshConnectionStatus = () => {
    if (!localStorage.getItem('token')) {
      setIsMedaConnected(false);
      return;
    }
    Promise.allSettled([medaApi.getStatus(), medaApi.getKusumStatus()])
      .then(([medaRes, kusumRes]) => {
        const isConnected = Boolean(medaRes.value?.is_connected || kusumRes.value?.is_connected);
        setIsMedaConnected(isConnected);
      })
      .catch(() => setIsMedaConnected(false));
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        if (parsed?.is_superuser === true) {
          setCurrentUser(parsed);
        } else {
          localStorage.clear();
          setCurrentUser(null);
          return;
        }
      } catch (e) {
        console.error('Error parsing session user', e);
        localStorage.clear();
        return;
      }
    }
    if (token) {
      axios
        .get(`${API_BASE_URL}/api/accounts/profile/`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => {
          if (res.data?.is_superuser === true) {
            localStorage.setItem('user', JSON.stringify(res.data));
            setCurrentUser(res.data);
          } else {
            handleLogout();
          }
        })
        .catch((err) => {
          if (err.response && (err.response.status === 401 || err.response.status === 403)) {
            handleLogout();
          }
        });
    }
    refreshConnectionStatus();
  }, []);

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    medaApi.clearStatusCache();
    energyApi.invalidateAnalyticsCache();
    refreshConnectionStatus();
  };

  const handleLogout = () => {
    localStorage.clear();
    medaApi.clearStatusCache();
    energyApi.invalidateAnalyticsCache();
    setCurrentUser(null);
    setIsMedaConnected(false);
  };

  const handleMedaConnectionChange = (connected) => {
    setIsMedaConnected(connected);
  };

  const isAuthenticated = () => {
    return isSuperuserSession();
  };

  return (
    <ThemeProvider theme={medaTheme}>
      <BrowserRouter>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          {/* Root Route -> Opens /login by default if unauthenticated */}
          <Route
            path="/"
            element={<Navigate to={isAuthenticated() ? "/dashboard" : "/login"} replace />}
          />

          {/* Public Login Route */}
          <Route
            path="/login"
            element={
              isAuthenticated() ? (
                <Navigate to="/dashboard" replace />
              ) : (
                <Login onLoginSuccess={handleLoginSuccess} />
              )
            }
          />

          {/* Protected Dashboard Route */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Sidebar currentUser={currentUser} onLogout={handleLogout} isMedaConnected={isMedaConnected}>
                  <Dashboard currentUser={currentUser} />
                </Sidebar>
              </ProtectedRoute>
            }
          />

          {/* Navigation Shortcuts keeping all dashboard headers & category tabs active */}
          <Route
            path="/off-grid"
            element={
              <ProtectedRoute>
                <Navigate to="/dashboard?tab=solar-offgrid-sum" replace />
              </ProtectedRoute>
            }
          />
          <Route
            path="/rooftop"
            element={
              <ProtectedRoute>
                <Navigate to="/dashboard?tab=solar-rooftop" replace />
              </ProtectedRoute>
            }
          />
          <Route
            path="/grid-connected"
            element={
              <ProtectedRoute>
                <Navigate to="/dashboard?tab=solar-grid-conn" replace />
              </ProtectedRoute>
            }
          />

          {/* Protected Accounts Route (Staff & Category Management) */}
          <Route
            path="/accounts"
            element={
              <ProtectedRoute>
                <Sidebar currentUser={currentUser} onLogout={handleLogout} isMedaConnected={isMedaConnected}>
                  <Accounts />
                </Sidebar>
              </ProtectedRoute>
            }
          />

          {/* Protected Energy Templates Route */}
          <Route
            path="/energy-templates"
            element={
              <ProtectedRoute>
                <Sidebar currentUser={currentUser} onLogout={handleLogout} isMedaConnected={isMedaConnected}>
                  <Templates />
                </Sidebar>
              </ProtectedRoute>
            }
          />

          {/* Protected Energy Show Data Route */}
          <Route
            path="/show-data"
            element={
              <ProtectedRoute>
                <Sidebar currentUser={currentUser} onLogout={handleLogout} isMedaConnected={isMedaConnected}>
                  <ShowData />
                </Sidebar>
              </ProtectedRoute>
            }
          />

          {/* Protected Analytics Route */}
          <Route
            path="/analytics"
            element={
              <ProtectedRoute>
                <Sidebar currentUser={currentUser} onLogout={handleLogout} isMedaConnected={isMedaConnected}>
                  <Dashboard currentUser={currentUser} />
                </Sidebar>
              </ProtectedRoute>
            }
          />

          {/* Protected Settings Route */}
          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <Sidebar currentUser={currentUser} onLogout={handleLogout} isMedaConnected={isMedaConnected}>
                  <Settings currentUser={currentUser} />
                </Sidebar>
              </ProtectedRoute>
            }
          />

          {/* ========================================================= */}
          {/* MEDA INTEGRATION MODULE ROUTES                            */}
          {/* ========================================================= */}

          {/* 1. MEDA Login Page */}
          <Route
            path="/meda/login"
            element={
              <ProtectedRoute>
                <Sidebar currentUser={currentUser} onLogout={handleLogout} isMedaConnected={isMedaConnected}>
                  <MedaLogin onConnectionChange={handleMedaConnectionChange} />
                </Sidebar>
              </ProtectedRoute>
            }
          />

          {/* 2. Fetch Data Page */}
          <Route
            path="/meda/fetch"
            element={
              <MedaProtectedRoute isMedaConnected={isMedaConnected}>
                <Sidebar currentUser={currentUser} onLogout={handleLogout} isMedaConnected={isMedaConnected}>
                  <MedaFetch />
                </Sidebar>
              </MedaProtectedRoute>
            }
          />

          {/* 3. Sync History Page */}
          <Route
            path="/meda/sync-history"
            element={
              <MedaProtectedRoute isMedaConnected={isMedaConnected}>
                <Sidebar currentUser={currentUser} onLogout={handleLogout} isMedaConnected={isMedaConnected}>
                  <MedaSyncHistory />
                </Sidebar>
              </MedaProtectedRoute>
            }
          />

          {/* 4. Raw Data Page */}
          <Route
            path="/meda/raw-data"
            element={
              <MedaProtectedRoute isMedaConnected={isMedaConnected}>
                <Sidebar currentUser={currentUser} onLogout={handleLogout} isMedaConnected={isMedaConnected}>
                  <MedaRawData />
                </Sidebar>
              </MedaProtectedRoute>
            }
          />

          {/* 5. API Logs Page */}
          <Route
            path="/meda/api-logs"
            element={
              <MedaProtectedRoute isMedaConnected={isMedaConnected}>
                <Sidebar currentUser={currentUser} onLogout={handleLogout} isMedaConnected={isMedaConnected}>
                  <MedaApiLogs />
                </Sidebar>
              </MedaProtectedRoute>
            }
          />

          {/* 6. Structured Data Page (Both MEDA & KUSUM) */}
          <Route
            path="/meda/structured-data"
            element={
              <MedaProtectedRoute isMedaConnected={isMedaConnected}>
                <Sidebar currentUser={currentUser} onLogout={handleLogout} isMedaConnected={isMedaConnected}>
                  <MedaStructuredData />
                </Sidebar>
              </MedaProtectedRoute>
            }
          />

          {/* Backward Compatibility: Kusum direct URL redirects/maps to Structured Data */}
          <Route
            path="/meda/kusum-data"
            element={
              <MedaProtectedRoute isMedaConnected={isMedaConnected}>
                <Sidebar currentUser={currentUser} onLogout={handleLogout} isMedaConnected={isMedaConnected}>
                  <MedaStructuredData />
                </Sidebar>
              </MedaProtectedRoute>
            }
          />

          {/* Security Catch-All Wildcard Route */}
          <Route
            path="*"
            element={<Navigate to={isAuthenticated() ? "/dashboard" : "/login"} replace />}
          />
        </Routes>
      </Suspense>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
