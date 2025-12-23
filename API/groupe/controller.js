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

const listeepreuvebyGroup= async (req, res, next) => {
}

const enregistre = async (req, res, next) => { 
    try {
        let util = {id:req.body.id, libelle:req.body.libelle, dicipline:req.body.dicipline, 
            politique:req.body.politique, saison:req.body.saison};
        //id, competition, debut, fin, dicipline, participants, fichier, miseajour, equipe
        if(req.body.id == 0 || req.body.id == null){
            await services.create(util);
            res.status(200).json({message : "creation  ok"});
        }
        else {
            await services.update(util);
            res.status(200).json({message : "update ok"});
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
    efface
}