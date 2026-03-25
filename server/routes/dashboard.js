// Dashboard Routes — Aggregate statistics
const express = require('express');
const router = express.Router();
const { getStats } = require('../controllers/dashboard');

router.get('/stats', getStats);

module.exports = router;
