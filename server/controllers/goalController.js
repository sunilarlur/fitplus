const Goal = require('../models/Goal');

// @desc    Get all goals
// @route   GET /api/goals
// @access  Public
const getGoals = async (req, res, next) => {
  try {
    const goals = await Goal.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: goals.length,
      data: goals
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new goal
// @route   POST /api/goals
// @access  Public
const createGoal = async (req, res, next) => {
  try {
    const { goalType, targetValue, timeframe, startDate } = req.body;

    if (!goalType || targetValue === undefined) {
      res.status(400);
      throw new Error('Please fill all required fields: goalType, targetValue');
    }

    const goal = await Goal.create({
      goalType,
      targetValue,
      timeframe: timeframe || 'Weekly',
      startDate: startDate || new Date(),
      status: 'Active'
    });

    res.status(201).json({
      success: true,
      data: goal
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a goal
// @route   PUT /api/goals/:id
// @access  Public
const updateGoal = async (req, res, next) => {
  try {
    const goal = await Goal.findById(req.params.id);

    if (!goal) {
      res.status(404);
      throw new Error(`Goal not found with ID ${req.params.id}`);
    }

    const { targetValue, timeframe, status } = req.body;

    const updateData = {};
    if (targetValue !== undefined) updateData.targetValue = targetValue;
    if (timeframe !== undefined) updateData.timeframe = timeframe;
    if (status !== undefined) updateData.status = status;

    const updatedGoal = await Goal.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
        runValidators: true
      }
    );

    res.status(200).json({
      success: true,
      data: updatedGoal
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a goal
// @route   DELETE /api/goals/:id
// @access  Public
const deleteGoal = async (req, res, next) => {
  try {
    const goal = await Goal.findById(req.params.id);

    if (!goal) {
      res.status(404);
      throw new Error(`Goal not found with ID ${req.params.id}`);
    }

    await Goal.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getGoals,
  createGoal,
  updateGoal,
  deleteGoal
};
