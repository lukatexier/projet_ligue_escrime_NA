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

const enregistre = async (req, res, next) => {
    try {
        if (req.user != null && req.user.admin) {
            
            // Création d'un utilisateur
            if (req.body.id == 0) {
                if (!req.body.login || !req.body.mdp) {
                    return res.status(400).json({ message: 'Login et mot de passe requis' });
                }

                let util = { 
                    id: req.body.id, 
                    login: req.body.login, 
                    admin: req.body.admin, 
                    mdp: req.body.mdp 
                };

                await services.create(util);
            } 
            // Mise à jour d'un utilisateur (hors mot de passe)
            else {
                if (!req.body.login) {
                    return res.status(400).json({ message: 'Login requis' });
                }

                let util = { 
                    id: req.body.id, 
                    login: req.body.login, 
                    admin: req.body.admin 
                };

                await services.update(util);
            }

            res.status(200).json({ message: "ok" });
        } else {
            res.status(403).json({ error: "non autorisé" });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


const efface = async (req, res, next) => {  
    try {
        if (req.user != null && req.user.admin) {
            await services.remove(req.params.id);
            res.status(200).json({ message: "ok" });
        } else {
            res.status(403).json({ error: "non autorisé" });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

const mdp = async (req, res, next) => {
    try {
        if (req.user != null && req.user.admin) {
            await services.motDePasse(req.body.id, req.body.mdp);
            res.status(200).json({ message: "ok" });
        } else {
            res.status(403).json({ error: "non autorisé" });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

module.exports = {

    liste,
    enregistre,
    efface,
    mdp
}