import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Workouts from './pages/Workouts';
import Analytics from './pages/Analytics';
import BMICalculator from './pages/BMICalculator';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          {/* Shared Header Navigation */}
          <Navbar />

          {/* Primary Viewport */}
          <main style={{ flex: '1', display: 'flex', flexDirection: 'column' }}>
            <Routes>
              {/* Public Authentications Portals */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Private Athlete Cockpit Modules (Guarded by ProtectedRoute) */}
              <Route element={<ProtectedRoute />}>
                <Route path="/" element={<Dashboard />} />
                <Route path="/workouts" element={<Workouts />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/bmi" element={<BMICalculator />} />
              </Route>

              {/* Secure Catch-All Redirect */}
              <Route path="*" element={<Dashboard />} />
            </Routes>
          </main>
          
          {/* Shared Footer */}
          <footer style={{
            padding: '24px 0',
            borderTop: '1px solid var(--border-glass)',
            textAlign: 'center',
            fontSize: '0.8rem',
            color: 'var(--text-muted)',
            marginTop: 'auto',
            background: 'rgba(7, 10, 19, 0.4)',
            backdropFilter: 'blur(10px)'
          }}>
            <div className="container">
              <p>© {new Date().getFullYear()} FitPlus Tracker. Securely engineered for elite athletic metrics.</p>
            </div>
          </footer>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
