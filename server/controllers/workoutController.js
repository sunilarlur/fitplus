const Workout = require('../models/Workout');

// @desc    Get all workouts of the logged-in user
// @route   GET /api/workouts
// @access  Private
const getWorkouts = async (req, res, next) => {
  try {
    // Scope results to the active authenticated user only
    const workouts = await Workout.find({ user: req.user._id }).sort({ date: -1 });
    res.status(200).json({
      success: true,
      count: workouts.length,
      data: workouts
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new workout for the logged-in user
// @route   POST /api/workouts
// @access  Private
const createWorkout = async (req, res, next) => {
  try {
    const { workoutName, workoutType, duration, caloriesBurned, date } = req.body;

    // Validate inputs
    if (!workoutName || !workoutType || duration === undefined || caloriesBurned === undefined) {
      res.status(400);
      throw new Error('Please fill all required fields: workoutName, workoutType, duration, caloriesBurned');
    }

    // Attach user ownership context
    const workout = await Workout.create({
      user: req.user._id,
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

// @desc    Update an existing workout belonging to user
// @route   PUT /api/workouts/:id
// @access  Private
const updateWorkout = async (req, res, next) => {
  try {
    const workout = await Workout.findById(req.params.id);

    if (!workout) {
      res.status(404);
      throw new Error(`Workout not found with ID ${req.params.id}`);
    }

    // Security check: Ensure logged-in user owns this workout record
    if (workout.user.toString() !== req.user._id.toString()) {
      res.status(401);
      throw new Error('Not authorized to update this workout record');
    }

    const { workoutName, workoutType, duration, caloriesBurned, date } = req.body;

    // Build update data object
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

// @desc    Delete a workout belonging to user
// @route   DELETE /api/workouts/:id
// @access  Private
const deleteWorkout = async (req, res, next) => {
  try {
    const workout = await Workout.findById(req.params.id);

    if (!workout) {
      res.status(404);
      throw new Error(`Workout not found with ID ${req.params.id}`);
    }

    // Security check: Ensure logged-in user owns this workout record
    if (workout.user.toString() !== req.user._id.toString()) {
      res.status(401);
      throw new Error('Not authorized to delete this workout record');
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
