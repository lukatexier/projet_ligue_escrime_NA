const services = require("./services");


const classement = async (req, res, next) => { 
    const { tireur } = req.params;

    try {
        const classement = await services.getClassementdetail(
          parseInt(tireur)
        );
        if (classement) {
          return res.status(200).json(classement);
        }else {
          return res.status(404).json({ error: "Classement non trouvé." });
        }
      } catch (err) {
        console.error("Erreur dans getClassement:", err);
        res.status(500).json({ error: 'Erreur serveur lors du calcul du classement.' });
      }
}

module.exports = {
    classement
}