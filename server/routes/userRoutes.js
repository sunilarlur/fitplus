const express = require('express');
const router = express.Router();
const {
  registerUser,
  loginUser,
  getUserProfile
} = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

// Public registration
router.post('/', registerUser);

// Public credentials login
router.post('/login', loginUser);

// Secure private profile retrieval
router.get('/profile', protect, getUserProfile);

module.exports = router;
