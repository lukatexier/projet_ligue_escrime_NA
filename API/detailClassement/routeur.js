const express = require('express')
const router = express.Router()
const authenticateToken = require('../middleware/auth')
const controller = require("./controller")

router.get('/:tireur', controller.classement);

module.exports = router;