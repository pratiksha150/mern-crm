const express = require('express');
const auth = require('../middleware/auth');
const { leadsByStatus, leadValueByStatus } = require('../controllers/stats.controller');

const router = express.Router();

router.get('/leads-by-status', auth(), leadsByStatus);
router.get('/lead-value-by-status', auth(), leadValueByStatus);

module.exports = router;


