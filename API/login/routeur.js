const controller = require("./controller");
const express = require('express');
const authenticateToken = require('../middleware/auth')
const router = express.Router()

router.get('', controller.login);
router.get('/checkAccess',authenticateToken, controller.checkAccess);
router.get('/test/:login/:password', controller.test);


module.exports = router;