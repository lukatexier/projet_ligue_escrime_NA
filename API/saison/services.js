const mariadb = require("mariadb");
const config = require("../../config.js");

const liste = async () => {
    let conn = await mariadb.createConnection({
        host: config.host,
        port: config.port,
        user: config.user,
        password: config.password,
        database: config.database,
    });
    let rows = await conn.query(
        "SELECT id, libelle, actuelle, debut, fin FROM Saison"
    );
    conn.end();
    return rows;
}

const getSaisonActuelle = async () => {
    let conn = await mariadb.createConnection({
        host: config.host,
        port: config.port,
        user: config.user,
        password: config.password,
        database: config.database,
    });
    let rows = await conn.query(
        "SELECT id, libelle, actuelle, debut, fin FROM Saison WHERE actuelle=1"
    );
    conn.end();
    if (rows.length==0) {
        return null;
    } else {
        return rows[0];
    }
}

const getById = async (id) => {
    let conn = await mariadb.createConnection({
        host: config.host,
        port: config.port,
        user: config.user,
        password: config.password,
        database: config.database,
    });
    let rows = await conn.query(
        "SELECT libelle FROM Saison WHERE id=?",
        [id]
    );
    conn.end();
    if (rows.length==0) {
        return null;
    } else {
        return rows[0];
    }
}

async function create(saison) {
    let connection = await mariadb.createConnection({
        host: config.host,
        port: config.port,
        user: config.user,
        password: config.password,
        database: config.database,
    });
    const ids = await connection.query('select next value for saison_id_seq as id');
    if (ids.length == 0) {
    console.log('Aucun id disponible dans la séquence groupe');
    return null;
    }
    saison.id = ids[0].id;

    // Insérer l'utilisateur dans MariaDB en préservant l'id et en cryptant le mot de passe
    const query = 'INSERT INTO Saison (id, libelle, actuelle, debut, fin) VALUES (?, ?, ?, ?, ?)';
    await connection.query(
        query,
        [saison.id, saison.libelle, saison.actuelle, saison.debut, saison.fin]
    );

    console.log(`Saison ${saison.libelle} inséré avec succès dans MariaDB avec l'id ${saison.id}`);
    

    // Fermer la connexion après l'insertion
    connection.end();
    return saison;
}


const update=async (saison) => {
    let conn = await mariadb.createConnection({
        host: config.host,
        port: config.port,
        user: config.user,
        password: config.password,
        database: config.database,
    });
    await conn.query(
        "UPDATE Saison SET libelle=?, actuelle=?, debut=?, fin=? WHERE id=?",
        [saison.libelle, saison.actuelle, saison.debut, saison.fin, saison.id]
    );
    conn.end();
}

const remove=async (id) => {
    let conn = await mariadb.createConnection({
        host: config.host,
        port: config.port,
        user: config.user,
        password: config.password,
        database: config.database,
    });
    await conn.query(
        "DELETE FROM Saison WHERE id=?",
        [id]
    );
    conn.end();
}

module.exports={
    liste,
    getSaisonActuelle,
   getById,
    create,
    update,
    remove
}