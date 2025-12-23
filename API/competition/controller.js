const services = require("./services");

const liste = async (req, res, next) => {
    try {
        var rows = await services.liste();
        if (rows) {
            res.status(200).json(rows);
        } else {
            res.status(500).json({ error: "erreur" });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

const getBySaison = async (req, res, next) => {
    try {
      const rows = await services.getBySaison(req.params.saison);
      res.status(200).json(rows);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };
  

const enregistre = async (req, res, next) => {
    try {
        let util = {id:req.body.id, nom:req.body.nom, date:req.body.date, lieu:req.body.lieu, saison:req.body.saison};
        if(req.body.id == 0 || req.body.id == null){
        const newCompetition = await services.create(util);
        res.status(200).json(newCompetition);
    } else {
        await services.update(util);
        res.status(200).json({message : "ok"});
    }
} catch (error) {
        res.status(500).json({ error: error.message });
    }
}

const efface = async (req, res, next) => {  
    try {
        await services.remove(req.params.id);
        res.status(200).json({ message: "ok" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

module.exports = {

    liste,
    enregistre,
    getBySaison,
    efface
}