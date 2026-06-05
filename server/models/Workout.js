const mongoose = require('mongoose');

const workoutSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User'
    },
    workoutName: {
      type: String,
      required: [true, 'Please add a workout name'],
      trim: true,
      maxlength: [100, 'Name cannot be more than 100 characters']
    },
    workoutType: {
      type: String,
      required: [true, 'Please specify the workout type (e.g., Cardio, Strength, Flexibility)'],
      trim: true
    },
    duration: {
      type: Number,
      required: [true, 'Please add a duration in minutes'],
      min: [1, 'Duration must be at least 1 minute']
    },
    caloriesBurned: {
      type: Number,
      required: [true, 'Please add the amount of calories burned'],
      min: [0, 'Calories burned cannot be negative']
    },
    date: {
      type: Date,
      required: [true, 'Please add a valid date'],
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Workout', workoutSchema);
