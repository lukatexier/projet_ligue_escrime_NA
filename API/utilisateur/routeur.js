const express = require('express')
const router = express.Router()
const authenticateToken = require('../middleware/auth')
const controller = require("./controller")



router.get('',authenticateToken, controller.liste);
router.post('',authenticateToken, controller.enregistre);

router.delete('/:id',authenticateToken, controller.efface);
router.post('/mdp',authenticateToken, controller.mdp);

module.exports = router;