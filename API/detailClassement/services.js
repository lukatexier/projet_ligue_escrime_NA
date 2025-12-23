const mariadb = require("mariadb");
const config = require("../../config.js");

const getClassementdetail = async (tireur) => {
    let conn = await mariadb.createConnection({
        host: config.host,
        port: config.port,
        user: config.user,
        password: config.password,
        database: config.database,
    });
    const rows = await conn.query(`
        SELECT 
            Competition.nom AS competition_nom,
            Competition.lieu AS competition_lieu,   
            Dicipline.abreviation AS dicipline_abreviation,
            DetailClassement.rang,
            DetailClassement.points,
            DetailClassement.pris_en_compte
        FROM 
            DetailClassement
        INNER JOIN 
            Dicipline ON Dicipline.id = DetailClassement.dicipline
        INNER JOIN 
            Epreuve ON Epreuve.id = DetailClassement.epreuve
        INNER JOIN
            Competition ON Competition.id = Epreuve.competition
        WHERE 
            DetailClassement.tireur = ?
    `, [tireur]);
    await conn.end();
    return rows;    
}


module.exports = {
    getClassementdetail,
};