import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Dumbbell, LayoutDashboard, CalendarRange, BarChart3, Scale, Menu, X, Target } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navItems = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/workouts', label: 'Workouts', icon: CalendarRange },
    { path: '/goals', label: 'Goals', icon: Target },
    { path: '/analytics', label: 'Analytics', icon: BarChart3 },
    { path: '/bmi', label: 'Fitness Tools', icon: Scale },
  ];

  return (
    <nav className="glass-container-static" style={{
      borderRadius: '0',
      borderLeft: 'none',
      borderRight: 'none',
      borderTop: 'none',
      position: 'sticky',
      top: '0',
      zIndex: '1000',
      marginBottom: '30px'
    }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 'var(--nav-height)'
      }}>
        {/* Logo */}
        <NavLink to="/" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          textDecoration: 'none',
          color: 'var(--text-white)'
        }}>
          <div style={{
            background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-cyan) 100%)',
            padding: '8px',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 15px rgba(99, 102, 241, 0.3)'
          }}>
            <Dumbbell size={22} color="white" />
          </div>
          <span style={{
            fontSize: '1.25rem',
            fontWeight: '800',
            letterSpacing: '-0.02em',
            background: 'linear-gradient(135deg, #ffffff 50%, #9ca3af 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            PULSE<span style={{ color: 'var(--color-cyan)', WebkitTextFillColor: 'initial', fontWeight: '500' }}>FIT</span>
          </span>
        </NavLink>

        {/* Desktop Navigation Links */}
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }} className="desktop-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                style={({ isActive }) => ({
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 16px',
                  borderRadius: '10px',
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  color: isActive ? 'var(--text-white)' : 'var(--text-secondary)',
                  background: isActive ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
                  border: isActive ? '1px solid rgba(99, 102, 241, 0.25)' : '1px solid transparent',
                  boxShadow: isActive ? '0 0 15px rgba(99, 102, 241, 0.05)' : 'none',
                  transition: 'all 0.2s ease'
                })}
                className="nav-link-hover"
              >
                <Icon size={16} />
                {item.label}
              </NavLink>
            );
          })}
        </div>

        {/* Mobile Hamburger Toggle */}
        <button 
          onClick={toggleMenu} 
          style={{
            background: 'transparent',
            border: 'none',
            color: 'var(--text-white)',
            cursor: 'pointer',
            display: 'none',
            alignItems: 'center'
          }}
          className="mobile-toggle"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation Dropdown */}
      {isOpen && (
        <div style={{
          display: 'none',
          flexDirection: 'column',
          gap: '10px',
          padding: '16px 24px',
          borderTop: '1px solid var(--border-glass)',
          background: 'rgba(7, 10, 19, 0.95)',
          backdropFilter: 'blur(20px)'
        }} className="mobile-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                style={({ isActive }) => ({
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 16px',
                  borderRadius: '10px',
                  textDecoration: 'none',
                  fontSize: '1rem',
                  fontWeight: '600',
                  color: isActive ? 'var(--text-white)' : 'var(--text-secondary)',
                  background: isActive ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
                  border: isActive ? '1px solid rgba(99, 102, 241, 0.2)' : '1px solid transparent',
                })}
              >
                <Icon size={20} />
                {item.label}
              </NavLink>
            );
          })}
        </div>
      )}

      {/* Embedded CSS rules specifically to manage mobile and desktop responsiveness of Navbar */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-toggle {
            display: flex !important;
          }
          .mobile-nav {
            display: flex !important;
          }
        }
        .nav-link-hover:hover {
          color: var(--text-white) !important;
          background: rgba(255, 255, 255, 0.05);
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
