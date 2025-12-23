const express = require('express')
const router = express.Router()
const authenticateToken = require('../middleware/auth')
const controller = require("./controller")


router.get('', controller.liste);
router.get('/liste/:competition', controller.listebyComp);
router.get('/coef/:epreuve', controller.listecoefByEpreuve);
router.post('', controller.enregistre);
router.post('/:competition', controller.enregistrebyCompetition);
router.get('/resultat/:epreuve', controller.listeTireursByEpreuve);
router.delete('/:id', controller.efface);


module.exports = router;