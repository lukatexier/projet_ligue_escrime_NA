const express = require('express')
const router = express.Router()
const authenticateToken = require('../middleware/auth')
const controller = require("./controller")


router.get('', controller.liste);
router.get('/actuelle', controller.saisonActuelle);
router.get('/:id', controller.getById);

router.post('', controller.enregistre);
router.delete('/:id', controller.efface);


module.exports = router;