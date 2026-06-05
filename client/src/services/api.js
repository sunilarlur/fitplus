import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Axios Request Interceptor to automatically attach JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('fitplus_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// USER AUTHENTICATION CALLS
export const loginUser = async (credentials) => {
  try {
    const response = await api.post('/users/login', credentials);
    return response.data; // response contains { success: true, data: { _id, name, email, token } }
  } catch (error) {
    console.error('Error logging in user:', error);
    throw error.response?.data || error.message;
  }
};

export const registerUser = async (userData) => {
  try {
    const response = await api.post('/users', userData);
    return response.data; // response contains { success: true, data: { _id, name, email, token } }
  } catch (error) {
    console.error('Error registering user:', error);
    throw error.response?.data || error.message;
  }
};

// WORKOUT CRUD CALLS
export const getWorkouts = async () => {
  try {
    const response = await api.get('/workouts');
    return response.data;
  } catch (error) {
    console.error('Error fetching workouts:', error);
    throw error.response?.data || error.message;
  }
};

export const createWorkout = async (workoutData) => {
  try {
    const response = await api.post('/workouts', workoutData);
    return response.data;
  } catch (error) {
    console.error('Error creating workout:', error);
    throw error.response?.data || error.message;
  }
};

export const updateWorkout = async (id, workoutData) => {
  try {
    const response = await api.put(`/workouts/${id}`, workoutData);
    return response.data;
  } catch (error) {
    console.error(`Error updating workout ${id}:`, error);
    throw error.response?.data || error.message;
  }
};

export const deleteWorkout = async (id) => {
  try {
    const response = await api.delete(`/workouts/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error deleting workout ${id}:`, error);
    throw error.response?.data || error.message;
  }
};

export default {
  loginUser,
  registerUser,
  getWorkouts,
  createWorkout,
  updateWorkout,
  deleteWorkout,
};
