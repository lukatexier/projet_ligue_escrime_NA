const express = require('express')
const router = express.Router()
const authenticateToken = require('../middleware/auth')
const controller = require("./controller")

router.get('/:discipline/:saison',controller.classement);
router.get('/:tireur/:discipline/:saison',controller.listetireurspoints);

module.exports = router;