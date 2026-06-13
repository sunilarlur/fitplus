import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Workouts from './pages/Workouts';
import Analytics from './pages/Analytics';
import BMICalculator from './pages/BMICalculator';
import Goals from './pages/Goals'; // Import Goals Page

function App() {
  return (
    <Router>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        {/* Navigation Header */}
        <Navbar />

        {/* Primary Page Content Wrapper */}
        <main style={{ flex: '1', display: 'flex', flexDirection: 'column' }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/workouts" element={<Workouts />} />
            <Route path="/goals" element={<Goals />} /> {/* Mount Goals Page */}
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/bmi" element={<BMICalculator />} />
            {/* Fallback Catch */}
            <Route path="*" element={<Dashboard />} />
          </Routes>
        </main>
        
        {/* Footer */}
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
            <p>© {new Date().getFullYear()} PulseFit Tracker. Engineered for elite athletic metrics.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
