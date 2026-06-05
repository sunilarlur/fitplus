import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Dumbbell, LayoutDashboard, CalendarRange, BarChart3, Scale, Menu, X, LogOut, User } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleLogoutClick = () => {
    logout();
    setIsOpen(false);
    navigate('/login');
  };

  const navItems = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/workouts', label: 'Workouts', icon: CalendarRange },
    { path: '/analytics', label: 'Analytics', icon: BarChart3 },
    { path: '/bmi', label: 'BMI Calculator', icon: Scale },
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
        <NavLink to={user ? "/" : "/login"} style={{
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
            FIT<span style={{ color: 'var(--color-cyan)', WebkitTextFillColor: 'initial', fontWeight: '500' }}>PLUS</span>
          </span>
        </NavLink>

        {/* Desktop Navigation (Only rendered when user session is active) */}
        {user ? (
          <>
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

            {/* Profile greeting and Logout actions */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }} className="desktop-profile">
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 12px',
                borderRadius: '8px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid var(--border-glass)',
                fontSize: '0.85rem',
                fontWeight: '600',
                color: 'var(--text-primary)'
              }}>
                <User size={14} color="var(--color-emerald)" />
                <span>Hi, {user.name.split(' ')[0]}</span>
              </div>
              <button 
                onClick={handleLogoutClick}
                className="btn btn-secondary btn-sm"
                style={{ cursor: 'pointer', gap: '6px' }}
              >
                <LogOut size={14} />
                Logout
              </button>
            </div>
          </>
        ) : (
          /* Guest Access Actions */
          <div style={{ display: 'flex', gap: '12px' }}>
            <NavLink to="/login" className="btn btn-secondary btn-sm" style={{ textDecoration: 'none' }}>
              Sign In
            </NavLink>
            <NavLink to="/register" className="btn btn-primary btn-sm" style={{ textDecoration: 'none' }}>
              Sign Up
            </NavLink>
          </div>
        )}

        {/* Mobile Hamburger Toggle (Only for logged in users) */}
        {user && (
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
        )}
      </div>

      {/* Mobile Navigation Dropdown */}
      {user && isOpen && (
        <div style={{
          display: 'none',
          flexDirection: 'column',
          gap: '12px',
          padding: '16px 24px 24px',
          borderTop: '1px solid var(--border-glass)',
          background: 'rgba(7, 10, 19, 0.95)',
          backdropFilter: 'blur(20px)'
        }} className="mobile-nav">
          {/* Mobile greeting */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 16px',
            borderRadius: '8px',
            background: 'rgba(255, 255, 255, 0.03)',
            fontSize: '0.9rem',
            fontWeight: '600',
            color: 'var(--text-primary)',
            marginBottom: '4px'
          }}>
            <User size={16} color="var(--color-emerald)" />
            <span>Hi, {user.name}</span>
          </div>

          {/* Links */}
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

          {/* Mobile Logout */}
          <button 
            onClick={handleLogoutClick}
            className="btn btn-danger"
            style={{ width: '100%', marginTop: '8px', justifyContent: 'center' }}
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      )}

      {/* Embedded CSS rules for media-queries */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }
          .desktop-profile {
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
