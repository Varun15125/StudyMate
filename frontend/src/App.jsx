
import { Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "./pages/Dashboard.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import AIAssistant from "./pages/AIAssistant.jsx";
import Documents from "./pages/Documents.jsx";
import StudyPlans from "./pages/StudyPlans.jsx";
import Profile from "./pages/Profile.jsx";

import { useAuth } from "./context/AuthContext";
import Topics from "./pages/Topics.jsx";

function ProtectedRoute({ children }) {
  const { user, authLoading } = useAuth();

  if (authLoading) {
    return <div>Loading StudyMate AI...</div>;
  }

  return user ? children : <Navigate to="/login" replace />;
}

function GuestRoute({ children }) {
  const { user, authLoading } = useAuth();

  if (authLoading) {
    return <div>Loading StudyMate AI...</div>;
  }

  return user ? <Navigate to="/" replace /> : children;
}

function App() {
  return (
    <Routes>
      {/* Dashboard */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      {/* AI Assistant */}
      <Route
        path="/ai-assistant"
        element={
          <ProtectedRoute>
            <AIAssistant />
          </ProtectedRoute>
        }
      />

      {/* My Documents */}
      <Route
        path="/documents"
        element={
          <ProtectedRoute>
            <Documents />
          </ProtectedRoute>
        }
      />

      {/* Study Plans */}
      <Route
        path="/study-plans"
        element={
          <ProtectedRoute>
            <StudyPlans />
          </ProtectedRoute>
        }
      />

      {/* Profile & Settings */}
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />

      {/* Login */}
      <Route
        path="/login"
        element={
          <GuestRoute>
            <Login />
          </GuestRoute>
        }
      />

      {/* Register */}
      <Route
        path="/register"
        element={
          <GuestRoute>
            <Register />
          </GuestRoute>
        }
      />
      <Route path="/topics" element={<Topics />} />

      {/* Unknown routes */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>

  );
}

export default App;
