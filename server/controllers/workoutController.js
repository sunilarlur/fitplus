const Workout = require('../models/Workout');

// @desc    Get all workouts
// @route   GET /api/workouts
// @access  Public
const getWorkouts = async (req, res, next) => {
  try {
    const workouts = await Workout.find().sort({ date: -1 });
    res.status(200).json({
      success: true,
      count: workouts.length,
      data: workouts
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new workout
// @route   POST /api/workouts
// @access  Public
const createWorkout = async (req, res, next) => {
  try {
    const { workoutName, workoutType, duration, caloriesBurned, date } = req.body;

    // Validate inputs
    if (!workoutName || !workoutType || duration === undefined || caloriesBurned === undefined) {
      res.status(400);
      throw new Error('Please fill all required fields: workoutName, workoutType, duration, caloriesBurned');
    }

    const workout = await Workout.create({
      workoutName,
      workoutType,
      duration,
      caloriesBurned,
      date: date || new Date()
    });

    res.status(201).json({
      success: true,
      data: workout
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update an existing workout
// @route   PUT /api/workouts/:id
// @access  Public
const updateWorkout = async (req, res, next) => {
  try {
    const workout = await Workout.findById(req.params.id);

    if (!workout) {
      res.status(404);
      throw new Error(`Workout not found with ID ${req.params.id}`);
    }

    const { workoutName, workoutType, duration, caloriesBurned, date } = req.body;

    // Build update object
    const updateData = {};
    if (workoutName !== undefined) updateData.workoutName = workoutName;
    if (workoutType !== undefined) updateData.workoutType = workoutType;
    if (duration !== undefined) updateData.duration = duration;
    if (caloriesBurned !== undefined) updateData.caloriesBurned = caloriesBurned;
    if (date !== undefined) updateData.date = date;

    const updatedWorkout = await Workout.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
        runValidators: true
      }
    );

    res.status(200).json({
      success: true,
      data: updatedWorkout
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a workout
// @route   DELETE /api/workouts/:id
// @access  Public
const deleteWorkout = async (req, res, next) => {
  try {
    const workout = await Workout.findById(req.params.id);

    if (!workout) {
      res.status(404);
      throw new Error(`Workout not found with ID ${req.params.id}`);
    }

    await Workout.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getWorkouts,
  createWorkout,
  updateWorkout,
  deleteWorkout
};
