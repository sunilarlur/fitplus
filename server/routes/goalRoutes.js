const express = require('express');
const router = express.Router();
const {
  getGoals,
  createGoal,
  updateGoal,
  deleteGoal
} = require('../controllers/goalController');

// Map base routes
router.route('/')
  .get(getGoals)
  .post(createGoal);

// Map parametric routes
router.route('/:id')
  .put(updateGoal)
  .delete(deleteGoal);

module.exports = router;
