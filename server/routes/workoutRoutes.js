const express = require('express');
const router = express.Router();
const {
  getWorkouts,
  createWorkout,
  updateWorkout,
  deleteWorkout
} = require('../controllers/workoutController');

// Map base routes
router.route('/')
  .get(getWorkouts)
  .post(createWorkout);

// Map specific ID routes
router.route('/:id')
  .put(updateWorkout)
  .delete(deleteWorkout);

module.exports = router;
