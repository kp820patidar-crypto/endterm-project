// src/App.jsx
import { lazy, Suspense }              from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster }                     from 'react-hot-toast';
import { AuthProvider }                from './contexts/AuthContext';
import { UserProfileProvider }         from './contexts/UserProfileContext';
import ProtectedRoute                  from './components/auth/ProtectedRoute';
import { FullPageSpinner }             from './components/ui/Spinner';

// Public pages — loaded eagerly
import Landing  from './pages/Landing';
import Login    from './pages/Login';
import { Signup } from './pages/Login';
import NotFound from './pages/NotFound';

// Protected pages — lazy loaded for code splitting
const Dashboard       = lazy(() => import('./pages/Dashboard'));
const RoleSelection   = lazy(() => import('./pages/RoleSelection'));
const Assessment      = lazy(() => import('./pages/Assessment'));
const Analysis        = lazy(() => import('./pages/Analysis'));
const LearningPlanPage = lazy(() => import('./pages/LearningPlanPage'));
const Progress        = lazy(() => import('./pages/Progress'));
const Social          = lazy(() => import('./pages/Social'));

function ProtectedLazy({ children }) {
  return (
    <ProtectedRoute>
      <Suspense fallback={<FullPageSpinner />}>
        {children}
      </Suspense>
    </ProtectedRoute>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <UserProfileProvider>
          {/* Toast notifications */}
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background:  '#1a1a2e',
                color:       '#e2e8f0',
                border:      '1px solid rgba(99,102,241,0.3)',
                borderRadius: '12px',
                fontSize:    '14px',
              },
              success: { iconTheme: { primary: '#6366f1', secondary: '#ffffff' } },
              error:   { iconTheme: { primary: '#f43f5e', secondary: '#ffffff' } },
            }}
          />

          <Routes>
            {/* Public routes */}
            <Route path="/"       element={<Landing />} />
            <Route path="/login"  element={<Login />}   />
            <Route path="/signup" element={<Signup />}  />

            {/* Protected routes — lazy loaded */}
            <Route path="/dashboard"     element={<ProtectedLazy><Dashboard /></ProtectedLazy>} />
            <Route path="/roles"         element={<ProtectedLazy><RoleSelection /></ProtectedLazy>} />
            <Route path="/assessment"    element={<ProtectedLazy><Assessment /></ProtectedLazy>} />
            <Route path="/analysis"      element={<ProtectedLazy><Analysis /></ProtectedLazy>} />
            <Route path="/learning-plan" element={<ProtectedLazy><LearningPlanPage /></ProtectedLazy>} />
            <Route path="/progress"      element={<ProtectedLazy><Progress /></ProtectedLazy>} />
            <Route path="/social"        element={<ProtectedLazy><Social /></ProtectedLazy>} />

            {/* Redirects */}
            <Route path="/app" element={<Navigate to="/dashboard" replace />} />

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </UserProfileProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
