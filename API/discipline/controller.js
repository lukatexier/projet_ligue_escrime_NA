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

const listebyarme = async (req, res, next) => {
    try {
        var rows = await services.listebyarme(req.params.arme);
        if (rows) {
            res.status(200).json(rows);
        } else {
            res.status(500).json({ error: "erreur" });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

const enregistre = async (req, res, next) => {
    try {
        //id, arme, sexe, categorie, abreviation, active
        let util = {id: req.body.id, arme: req.body.arme, sexe: req.body.sexe, categorie: req.body.categorie, 
            abreviation: req.body.abreviation, active: req.body.active};
            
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
    listebyarme,
    enregistre,
    efface
}