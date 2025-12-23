const mariadb = require("mariadb");
const config = require("../../config.js");

const liste = async (idTireur) => {
    let conn = await mariadb.createConnection({
        host: config.host,
        port: config.port,
        user: config.user,
        password: config.password,
        database: config.database,
    });
    let query = "SELECT t.nom AS nom_tireur, e.id AS id_epreuve, e.debut AS date_epreuve, c.nom AS nom_competition, r.place, r.points FROM Resultat r JOIN Tireur t ON r.tireur = t.id JOIN Epreuve e ON r.epreuve = e.id JOIN Competition c ON e.competition = c.id WHERE t.id = ?";
    let rows = await conn.query(
        query,
        [idTireur]
    );

    conn.end();
    return rows;
}

module.exports = {
    liste,
}
