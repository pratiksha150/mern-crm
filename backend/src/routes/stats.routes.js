const express = require('express');
const auth = require('../middleware/auth');
const { leadsByStatus } = require('../controllers/stats.controller');

const router = express.Router();

router.get('/leads-by-status', auth(), leadsByStatus);

module.exports = router;


