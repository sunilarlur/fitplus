import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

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

// GOALS CRUD CALLS
export const getGoals = async () => {
  try {
    const response = await api.get('/goals');
    return response.data;
  } catch (error) {
    console.error('Error fetching goals:', error);
    throw error.response?.data || error.message;
  }
};

export const createGoal = async (goalData) => {
  try {
    const response = await api.post('/goals', goalData);
    return response.data;
  } catch (error) {
    console.error('Error creating goal:', error);
    throw error.response?.data || error.message;
  }
};

export const updateGoal = async (id, goalData) => {
  try {
    const response = await api.put(`/goals/${id}`, goalData);
    return response.data;
  } catch (error) {
    console.error(`Error updating goal ${id}:`, error);
    throw error.response?.data || error.message;
  }
};

export const deleteGoal = async (id) => {
  try {
    const response = await api.delete(`/goals/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error deleting goal ${id}:`, error);
    throw error.response?.data || error.message;
  }
};

export default {
  getWorkouts,
  createWorkout,
  updateWorkout,
  deleteWorkout,
  getGoals,
  createGoal,
  updateGoal,
  deleteGoal,
};
