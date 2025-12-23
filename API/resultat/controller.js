const services = require("./services");

const liste = async (req, res, next) => {
    try {
        var rows = await services.liste(req.params.id);
        if (rows) {
            res.status(200).json(rows);
        } else {
            res.status(500).json({ error: "erreur" });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}
 module.exports = { 
    liste
 }