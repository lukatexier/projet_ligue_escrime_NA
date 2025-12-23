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
        "SELECT id,login,admin FROM Utilisateur"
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
        "SELECT id,login,admin FROM Utilisateur WHERE id=?",
        [id]
    );
    conn.end();
    if (rows.length==0) {
        return null;
    } else {
        return rows[0];
    }
}

const create =async (utilisateur) => {
    let conn = await mariadb.createConnection({
        host: config.host,
        port: config.port,
        user: config.user,
        password: config.password,
        database: config.database,
    });
    let id=0;
    let ids = await conn.query("select next value for utilisateur_id_seq as id;");
    if (ids.length==0) {
        return null;
    } else {
        id = ids[0].id;
    }
    await conn.query(
        "INSERT INTO Utilisateur (id,login,mdp,admin) VALUES (?,?,PASSWORD(?),?)",
        [id,utilisateur.login,utilisateur.mdp, utilisateur.admin==null?false:utilisateur.admin]
    );
    conn.end();
    return id;
}

const update=async (utilisateur) => {
    let conn = await mariadb.createConnection({
        host: config.host,
        port: config.port,
        user: config.user,
        password: config.password,
        database: config.database,
    });
    await conn.query(
        "UPDATE Utilisateur SET login=?,admin=? WHERE id=?",
        [utilisateur.login,utilisateur.admin==null?false:utilisateur.admin,utilisateur.id]
    );
    conn.end();
}

const motDePasse=async (id,mdp) => {
    let conn = await mariadb.createConnection({
        host: config.host,
        port: config.port,
        user: config.user,
        password: config.password,
        database: config.database,
    });
    await conn.query(
        "UPDATE Utilisateur SET mdp=PASSWORD(?) WHERE id=?",
        [mdp,id]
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
        "DELETE FROM Utilisateur WHERE id=?",
        [id]
    );
    conn.end();
}

module.exports={
    liste,
   getById,
    create,
    update,
    remove,
    motDePasse
}
