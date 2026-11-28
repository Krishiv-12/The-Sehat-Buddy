const express = require('express');
const { checkHealth, getRoot } = require('../controllers/healthController');

const router = express.Router();

router.get('/', getRoot);
router.get('/health', checkHealth);

module.exports = router;
