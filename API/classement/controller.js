const services = require("./services");


const listetireurspoints = async (req, res, next) => {
    const { tireur, discipline, saison } = req.params;
    try {
        var rows = await services.listePointsTireurs(parseInt(tireur), parseInt(discipline), parseInt(saison));
        if (rows) {
            res.status(200).json(rows);
        } else {
            res.status(500).json({ error: "erreur" });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

const classement = async (req, res, next) => {
    const { discipline, saison } = req.params;

    try {

        const classement = await services.classementTireurDicipline(
          parseInt(discipline),
          parseInt(saison)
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
    listetireurspoints,
    classement
}
