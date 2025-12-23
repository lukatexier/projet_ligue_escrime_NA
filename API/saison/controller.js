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

const saisonActuelle = async (req, res, next) => {
    console.log("Requête reçue sur /api/saison/actuelle");
    try {
        var rows = await services.getSaisonActuelle();
        console.log("Saison actuelle trouvée :", rows);
        if (rows) {
            res.status(200).json(rows);
        } else {
            res.status(500).json({ error: "erreur no rows" });
        }
    } catch (error) {
        console.error(" Erreur dans saisonActuelle:", error);
        res.status(500).json({ error: error.message });
    }
}

const getById = async (req, res, next) => {
    try {
        var rows = await services.getById(req.params.id);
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
        let util = {id:req.body.id, libelle:req.body.libelle, actuelle:req.body.actuelle, debut:req.body.debut, fin:req.body.fin};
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
    saisonActuelle,
    getById,
    enregistre,
    efface
}