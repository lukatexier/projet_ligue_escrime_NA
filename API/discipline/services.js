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
        "SELECT id, abreviation FROM Dicipline"
    );
    conn.end();
    return rows;
}

const listebyarme = async (arme) => {
    let conn = await mariadb.createConnection({
        host: config.host,
        port: config.port,
        user: config.user,
        password: config.password,
        database: config.database,
    });
    let rows = await conn.query(
        "SELECT id, abreviation FROM Dicipline WHERE arme=?",
        [arme]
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
        "SELECT id, arme, sexe, categorie, abreviation, active FROM Dicipline WHERE id=?",
        [id]
    );
    conn.end();
    if (rows.length==0) {
        return null;
    } else {
        return rows[0];
    }
}

async function create(discipline) {
    let connection = await mariadb.createConnection({
        host: config.host,
        port: config.port,
        user: config.user,
        password: config.password,
        database: config.database,
        supportBigInt: false,
    });
    const ids = await connection.query('select next value for dicipline_id_seq as id');
    if (ids.length == 0) {
    console.log('Aucun id disponible dans la séquence dicipline');
    return null;
    }
    discipline.id = ids[0].id;

    // Insérer l'utilisateur dans MariaDB en préservant l'id et en cryptant le mot de passe
    const query = 'INSERT INTO Dicipline (id, arme, sexe, categorie, abreviation, active) VALUES (?, ?, ?, ?, ?, ?)';
    await connection.query(
        query,
        [discipline.id, discipline.arme, discipline.sexe, discipline.categorie, discipline.abreviation, discipline.active]
    );

    console.log(`dicipline inséré avec succès dans MariaDB avec l'id ${discipline.id}`);
    

    // Fermer la connexion après l'insertion
    connection.end();
    return discipline;
}

const update=async (discipline) => {
    let conn = await mariadb.createConnection({
        host: config.host,
        port: config.port,
        user: config.user,
        password: config.password,
        database: config.database,
    });
    await conn.query(
        "UPDATE Dicipline SET arme=?, sexe=?, categorie=?, abreviation=?, active=? WHERE id=?",
        [discipline.arme, discipline.sexe, discipline.categorie, discipline.abreviation, discipline.active, discipline.id]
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
        "DELETE FROM Dicipline WHERE id=?",
        [id]
    );
    conn.end();
}



module.exports={
    liste,
    listebyarme,
    getById,
    create,
    update,
    remove
}