// logout/routeur.js
const express = require('express');
const router = express.Router();
const logout = require('./controller');

// Route GET /api/logout
router.post('/', logout.logout);

module.exports = router;