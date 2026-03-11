const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');
const authenticateToken = require('../middleware/auth');

// All report routes require authentication
router.use(authenticateToken);

router.get('/summary', reportController.getSummary);
router.get('/category-stats', reportController.getCategoryStats);
router.get('/monthly-trend', reportController.getMonthlyTrend);

module.exports = router;
