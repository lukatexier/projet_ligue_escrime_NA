const mariadb = require("mariadb");
const config = require("../../config.js");
const jwt = require('jsonwebtoken');

const login = async (login, password) => {
    let conn = await mariadb.createConnection({
        host: config.host,
        port: config.port,
        user: config.user,
        password: config.password,
        database: config.database,
    });
    let rows = await conn.query(
        "SELECT id,login,admin FROM Utilisateur WHERE login=? AND mdp=PASSWORD(?) and admin=1",
        [login, password]
    );
    conn.end();
    if (rows.length==0) {
        return null;
    } else {
        console.log('JWTKey:', config.JWTKey);
        const token = jwt.sign({id:rows[0].id,login:rows[0].login,admin:rows[0].admin}, config.JWTKey, { expiresIn: '1h' });
        return token;
    }
}

const test = async(login, password) => {
    let conn = await mariadb.createConnection({
        host: config.host,
        port: config.port,
        user: config.user,
        password: config.password,
        database: config.database,
    });
    let rows = await conn.query(
        "SELECT id,login,admin FROM Utilisateur WHERE login=? AND mdp=PASSWORD(?) and admin=1",
        [login, password]
    );
    conn.end();
    return rows;
    
}
    




module.exports={login, test};