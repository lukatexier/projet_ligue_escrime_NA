const express = require('express')
const router = express.Router()
const authenticateToken = require('../middleware/auth')
const controller = require("./controller")


router.get('', controller.liste);
router.get('/saison/:saison', controller.getBySaison);
router.post('', controller.enregistre);
router.delete('/:id', controller.efface);


module.exports = router;