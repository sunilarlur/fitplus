import React, { createContext, useState, useEffect, useContext } from 'react';
import { loginUser, registerUser } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Check if token and user exist in local storage on launch
  useEffect(() => {
    const initializeAuth = () => {
      try {
        const savedToken = localStorage.getItem('fitplus_token');
        const savedUser = localStorage.getItem('fitplus_user');

        if (savedToken && savedUser) {
          setUser(JSON.parse(savedUser));
        }
      } catch (err) {
        console.error('Error parsing saved auth state:', err);
        // Clear broken localStorage
        localStorage.removeItem('fitplus_token');
        localStorage.removeItem('fitplus_user');
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  // Login handler
  const login = async (email, password) => {
    try {
      setError(null);
      const res = await loginUser({ email, password });
      const userData = res.data;

      // Extract details
      const { token, ...profile } = userData;

      // Save in LocalStorage
      localStorage.setItem('fitplus_token', token);
      localStorage.setItem('fitplus_user', JSON.stringify(profile));

      setUser(profile);
      return true;
    } catch (err) {
      setError(err.message || 'Login failed. Please verify credentials.');
      throw err;
    }
  };

  // Registration handler
  const register = async (name, email, password) => {
    try {
      setError(null);
      const res = await registerUser({ name, email, password });
      const userData = res.data;

      const { token, ...profile } = userData;

      // Save in LocalStorage
      localStorage.setItem('fitplus_token', token);
      localStorage.setItem('fitplus_user', JSON.stringify(profile));

      setUser(profile);
      return true;
    } catch (err) {
      setError(err.message || 'Registration failed.');
      throw err;
    }
  };

  // Logout handler
  const logout = () => {
    setUser(null);
    setError(null);
    
    // Clear credentials
    localStorage.removeItem('fitplus_token');
    localStorage.removeItem('fitplus_user');
    
    // Clear user cached metrics to keep it private
    localStorage.removeItem('fitplus_bmi');
    localStorage.removeItem('fitplus_bmi_category');
    localStorage.removeItem('fitplus_weight');
    localStorage.removeItem('fitplus_height');
    localStorage.removeItem('fitplus_unit');
  };

  const val = {
    user,
    loading,
    error,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={val}>{children}</AuthContext.Provider>;
};

// Custom Hook to utilize auth context easily
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be consumed within an AuthProvider');
  }
  return context;
};

export default AuthContext;
