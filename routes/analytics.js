const express = require('express');
const router = express.Router();
const user_jwt = require('../middlewares/user_jwt');
const AnalyticsController = require('../controllers/AnalyticsController');
// , user_jwt, 
// exportaAnalytics

router.get(
    '/analytics',
    user_jwt,
    AnalyticsController.analytics
    );


module.exports = router;
