// routes/earn.js
const express = require('express');
const router = express.Router();
const user_jwt = require('../middlewares/user_jwt');
const EarnController = require('../controllers/EarnController');

// Define the route for earnAnalytics 
router.get('/earn', user_jwt, EarnController.earnAnalytics);

module.exports = router;
