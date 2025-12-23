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
        "SELECT id, libelle, dicipline, politique, saison FROM Groupe"
    );
    conn.end();
    return rows;
}

const listeEpreuveByGroupe = async (id) => {
    let conn = await mariadb.createConnection({
        host: config.host,
        port: config.port,
        user: config.user,
        password: config.password,
        database: config.database,
    });
    let rows = await conn.query(
        "SELECT e.id, c.nom, d.abreviation AS dicipline FROM Epreuve as e JOIN Competition as c ON e.competition = c.id JOIN Dicipline as d ON e.dicipline = d.id WHERE e.groupe=?",
        [id]
    );
    conn.end();
    return rows;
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
        "SELECT id, libelle, dicipline, politique, saison FROM Groupe WHERE id=?",
        [id]
    );
    conn.end();
    if (rows.length==0) {
        return null;
    } else {
        return rows[0];
    }
}

async function create(groupe) {
    let connection = await mariadb.createConnection({
        host: config.host,
        port: config.port,
        user: config.user,
        password: config.password,
        database: config.database,
    });
    const ids = await connection.query('select next value for groupe_id_seq as id');
    if (ids.length == 0) {
    console.log('Aucun id disponible dans la séquence groupe');
    return null;
    }
    groupe.id = ids[0].id;

    // Insérer l'utilisateur dans MariaDB en préservant l'id et en cryptant le mot de passe
    const query = 'INSERT INTO Groupe (id, libelle, dicipline, politique, saison) VALUES (?, ?, ?, ?, ?)';
    await connection.query(
        query,
        [groupe.id, groupe.libelle, groupe.dicipline, groupe.politique, groupe.saison]
    );

    console.log(`groupe ${groupe.libelle} inséré avec succès dans MariaDB avec l'id ${groupe.id}`);
    

    // Fermer la connexion après l'insertion
    connection.end();
    return groupe;
}


const update=async (groupe) => {
    let conn = await mariadb.createConnection({
        host: config.host,
        port: config.port,
        user: config.user,
        password: config.password,
        database: config.database,
    });
    await conn.query(
        "UPDATE Groupe SET libelle=?, dicipline=?, politique=?, saison=? WHERE id=?",
        [groupe.libelle, groupe.dicipline, groupe.politique, groupe.saison, groupe.id]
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
        "DELETE FROM Groupe WHERE id=?",
        [id]
    );
    conn.end();
}



module.exports={
    liste,
   getById,
    create,
    update,
    remove
}