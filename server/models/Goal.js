const mongoose = require('mongoose');

const goalSchema = new mongoose.Schema(
  {
    goalType: {
      type: String,
      required: [true, 'Please specify the goal type'],
      enum: {
        values: ['Workouts Count', 'Calories Burned'],
        message: 'Goal type must be either Workouts Count or Calories Burned'
      }
    },
    targetValue: {
      type: Number,
      required: [true, 'Please specify a target value'],
      min: [1, 'Target value must be at least 1']
    },
    timeframe: {
      type: String,
      required: [true, 'Please specify the timeframe'],
      enum: {
        values: ['Weekly', 'Monthly'],
        message: 'Timeframe must be either Weekly or Monthly'
      },
      default: 'Weekly'
    },
    startDate: {
      type: Date,
      required: true,
      default: Date.now
    },
    status: {
      type: String,
      required: true,
      enum: {
        values: ['Active', 'Completed', 'Failed'],
        message: 'Status must be Active, Completed, or Failed'
      },
      default: 'Active'
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Goal', goalSchema);
