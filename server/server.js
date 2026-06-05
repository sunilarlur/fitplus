const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const workoutRoutes = require('./routes/workoutRoutes');
const userRoutes = require('./routes/userRoutes'); // Import User Auth Routes
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

// Load environment variables
dotenv.config();

// Connect to Database
connectDB();

// Initialize Express App
const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // Body parser

// Dev logging middleware
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// API Routes
app.use('/api/workouts', workoutRoutes);
app.use('/api/users', userRoutes); // Mount User Auth Routes

// Health check endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Fitness Tracker API is running smoothly.'
  });
});

// Mount error handlers
app.use(notFound);
app.use(errorHandler);

// Port configuration
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`\x1b[36m[Server] Running in ${process.env.NODE_ENV} mode on port ${PORT}\x1b[0m`);
  console.log(`\x1b[35m[API Access] http://localhost:${PORT}/api/workouts\x1b[0m`);
  console.log(`\x1b[35m[Auth Access] http://localhost:${PORT}/api/users\x1b[0m`);
});
