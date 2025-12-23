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
        "SELECT id, nom, date, lieu, saison FROM Competition"
    );
    rows = rows.map(row => ({
        ...row,
        date: row.date.toISOString().split('T')[0]
      }));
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
        "SELECT id, nom, date, lieu FROM Competition WHERE id=?",
        [id]
    );
    conn.end();
    if (rows.length==0) {
        return null;
    } else {
        return rows[0];
    }
}

const getBySaison = async (saison) => {
    let conn = await mariadb.createConnection({
        host: config.host,
        port: config.port,
        user: config.user,
        password: config.password,
        database: config.database,
    });
    let rows = await conn.query(
        "SELECT id, nom, date, lieu, saison FROM Competition WHERE saison=?",
        [saison]
    );
    rows = rows.map(row => ({
        ...row,
        date: row.date.toISOString().split('T')[0]
      }));
    conn.end();
    return rows;
} 

async function create(competition) {
    let connection = await mariadb.createConnection({
        host: config.host,
        port: config.port,
        user: config.user,
        password: config.password,
        database: config.database,
        supportBigInt: false,
    });
    const ids = await connection.query('select next value for competition_id_seq as id');
    if (ids.length == 0) {
    console.log('Aucun id disponible dans la séquence competition_id_seq');
    return null;
    }
    competition.id = ids[0].id;

    // Insérer l'utilisateur dans MariaDB en préservant l'id et en cryptant le mot de passe
    const query = 'INSERT INTO Competition (id, nom, date, lieu, saison) VALUES (?, ?, ?, ?, ?)';
    await connection.query(
        query,
        [competition.id, competition.nom, competition.date, competition.lieu, competition.saison]
    );

    console.log(`compete ${competition.nom} inséré avec succès dans MariaDB avec l'id ${competition.id}`);
    

    // Fermer la connexion après l'insertion
    connection.end();
    return competition;
}

const update=async (competition) => {
    let conn = await mariadb.createConnection({
        host: config.host,
        port: config.port,
        user: config.user,
        password: config.password,
        database: config.database,
    });
    await conn.query(
        "UPDATE Competition SET nom=?, date=?, lieu=?, saison=? WHERE id=?",
        [competition.nom, competition.date, competition.lieu, competition.saison, competition.id]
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
        "DELETE FROM Competition WHERE id=?",
        [id]
    );
    conn.end();
}

module.exports={
    liste,
    getById,
    getBySaison,
    create,
    update,
    remove
}