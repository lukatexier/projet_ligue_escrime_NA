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

const listebyComp = async (req, res, next) => {
    try {
        var rows = await services.listeByComp(req.params.competition);
        if (rows) {
            res.status(200).json(rows);
        } else {
            res.status(500).json({ error: "erreur" });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

const listecoefByEpreuve = async (req, res, next) => {
    try {
        var rows = await services.listecoefByEpreuve(req.params.epreuve);
        if (rows) {
            res.status(200).json(rows);
        } else {
            res.status(500).json({ error: "erreur" });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

const listeTireursByEpreuve = async (req, res, next) => {
    try {
        var rows = await services.listeTireursByEpreuve(req.params.epreuve);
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
        let util = {id:req.body.id, competition:req.body.competition, debut:req.body.debut, fin:req.body.fin, 
            dicipline:req.body.dicipline, participants:req.body.participants, fichier:req.body.fichier, 
            miseajour:req.body.miseajour, equipe:req.body.equipe};
        //id, competition, debut, fin, dicipline, participants, fichier, miseajour, equipe
        if(req.body.id == 0 || req.body.id == null){
            const newEpreuve = await services.create(util);
            res.status(200).json(newEpreuve);
        }
        else {
            await services.update(util);
            res.status(200).json({message : "ok"});
        }
} catch (error) {
        res.status(500).json({ error: error.message });
    }
}

const enregistrebyCompetition = async (req, res, next) => {
    try {
        let util = {id:req.body.id, debut:req.body.debut, fin:req.body.fin, 
            dicipline:req.body.dicipline, participants:req.body.participants, fichier:req.body.fichier, 
            miseajour:req.body.miseajour, equipe:req.body.equipe};
        //id, debut, fin, dicipline, participants, fichier, miseajour, equipe
        if(req.body.id == 0 || req.body.id == null){
            const newEpreuve = await services.createByComp(req.params.competition, util);
            res.status(200).json(newEpreuve);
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
    listebyComp,
    listecoefByEpreuve,
    listeTireursByEpreuve,
    enregistre,
    enregistrebyCompetition,
    efface
}