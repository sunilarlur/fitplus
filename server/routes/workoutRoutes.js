const express = require('express');
const router = express.Router();
const {
  getWorkouts,
  createWorkout,
  updateWorkout,
  deleteWorkout
} = require('../controllers/workoutController');
const { protect } = require('../middleware/authMiddleware');

// Map base routes - secured with protect middleware
router.route('/')
  .get(protect, getWorkouts)
  .post(protect, createWorkout);

// Map specific ID routes - secured with protect middleware
router.route('/:id')
  .put(protect, updateWorkout)
  .delete(protect, deleteWorkout);

module.exports = router;
