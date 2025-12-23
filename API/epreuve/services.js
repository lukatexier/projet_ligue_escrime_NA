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
        "SELECT id, competition, debut, fin, dicipline, participants, fichier, miseajour, equipe FROM Epreuve"
    );
    conn.end();
    return rows;
}

const listeByComp = async (idCompetition) => {
    let conn = await mariadb.createConnection({
        host: config.host,
        port: config.port,
        user: config.user,
        password: config.password,
        database: config.database,
    });
    let rows = await conn.query(
        "SELECT E.id, D.abreviation AS discipline, E.debut, E.participants, S.libelle AS sexe, C.libelle AS categorie, A.libelle AS arme, R.coefficient FROM Epreuve E JOIN Dicipline D ON E.dicipline = D.id JOIN Sexe S ON D.sexe = S.id JOIN Categorie C ON D.categorie = C.id JOIN Arme A ON D.arme = A.id JOIN Reference R ON R.dicipline = E.dicipline AND R.epreuve = E.id WHERE E.competition = ?;", 
        [idCompetition]
    );
    conn.end();
    return rows;
}

const listecoefByEpreuve = async (idEpreuve) => {
    let conn = await mariadb.createConnection({
        host: config.host,
        port: config.port,
        user: config.user,
        password: config.password,
        database: config.database,
    });
    let rows = await conn.query(
        "SELECT R.*, D.abreviation from Reference R JOIN Dicipline D ON R.dicipline = D.id where epreuve = ?;",
        [idEpreuve]
    );
    conn.end();
    return rows;
}

const listeTireursByEpreuve = async (idEpreuve) => {
    let conn = await mariadb.createConnection({
        host: config.host,
        port: config.port,
        user: config.user,
        password: config.password,
        database: config.database,
    });
    const sqlquery = `
        SELECT 
            t.licence,
            COALESCE(r.place, 0) AS place,
            t.nom,
            t.prenom,
            t.club,
            c_tireur.libelle AS categorie
        
            FROM Epreuve e
            JOIN Dicipline d 
                ON e.dicipline = d.id
            JOIN Categorie c_epreuve 
                ON c_epreuve.id = d.categorie
            JOIN Saison s 
                ON e.debut BETWEEN s.debut AND s.fin  
            JOIN Tireur t 
                ON t.saison = s.id
            AND t.categorie IN (c_epreuve.id, c_epreuve.surclassement, c_epreuve.doublesurclassement, c_epreuve.sousclassement)
            AND (
                (d.sexe = 1 AND t.sexe = 0)   
                OR (d.sexe = 2 AND t.sexe = 1) 
                OR (d.sexe = 3)                
            )
            JOIN Categorie c_tireur 
                ON c_tireur.id = t.categorie   
            LEFT JOIN Resultat r 
                ON r.tireur = t.id 
            AND r.epreuve = e.id
            WHERE e.id = ?
            ORDER BY 
                CASE WHEN r.place > 0 THEN 0 ELSE 1 END, 
                r.place ASC; `;

    let rows = await conn.query(sqlquery, [idEpreuve]);
    conn.end(); 
    if (rows.length==0) {
        return null;
    } else {
        return rows;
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
        "SELECT id, competition, debut, fin, dicipline, participants, fichier, miseajour, equipe FROM Epreuve WHERE id=?",
        [id]
    );
    conn.end();
    if (rows.length==0) {
        return null;
    } else {
        return rows[0];
    }
}

async function createByComp(idCompetition,epreuve) {
    let connection = await mariadb.createConnection({
        host: config.host,
        port: config.port,
        user: config.user,
        password: config.password,
        database: config.database,
    });
    const ids = await connection.query('select next value for epreuve_id_seq as id');
    if (ids.length == 0) {
    console.log('Aucun id disponible dans la séquence epreuve');
    return null;
    }
    epreuve.id = ids[0].id;
    // Insérer l'utilisateur dans MariaDB en préservant l'id et en cryptant le mot de passe
    const query = 'INSERT INTO Epreuve (id, competition, debut, fin, dicipline, participants, fichier, miseajour, equipe) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)';
    await connection.query(
        query,
        [epreuve.id, idCompetition, epreuve.debut, epreuve.fin, epreuve.dicipline, epreuve.participants, epreuve.fichier, epreuve.miseajour, epreuve.equipe]
    );

    console.log(`epreuve inséré avec succès dans MariaDB avec l'id ${epreuve.id}`);
    

    // Fermer la connexion après l'insertion
    connection.end();
    return epreuve;
}

async function create(epreuve) {
    let connection = await mariadb.createConnection({
        host: config.host,
        port: config.port,
        user: config.user,
        password: config.password,
        database: config.database,
    });
    const ids = await connection.query('select next value for epreuve_id_seq as id');
    if (ids.length == 0) {
    console.log('Aucun id disponible dans la séquence epreuve');
    return null;
    }
    epreuve.id = ids[0].id;

    // Insérer l'utilisateur dans MariaDB en préservant l'id et en cryptant le mot de passe
    const query = 'INSERT INTO Epreuve (id, competition, debut, fin, dicipline, participants, fichier, miseajour, equipe) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)';
    await connection.query(
        query,
        [epreuve.id, epreuve.competition, epreuve.debut, epreuve.fin, epreuve.dicipline, epreuve.participants, epreuve.fichier, epreuve.miseajour, epreuve.equipe]
    );

    console.log(`epreuve inséré avec succès dans MariaDB avec l'id ${epreuve.id}`);
    

    // Fermer la connexion après l'insertion
    connection.end();
    return epreuve;
}


//TODO : a modifier car pas fonctionnel 
// il faut faire un update de l'epreuve en fonction de l'idCompetition
// a voir comment on fais la modification de l'epreuve
const updatebyComp=async (idCompetition,epreuve) => {
    let conn = await mariadb.createConnection({
        host: config.host,
        port: config.port,
        user: config.user,
        password: config.password,
        database: config.database,
    });
    await conn.query(
        "UPDATE Epreuve SET debut=?, fin=?, dicipline=?, participants=?, fichier=?, miseajour=?, equipe=? WHERE id=?",
        [epreuve.debut, epreuve.fin, epreuve.dicipline, epreuve.participants, epreuve.fichier, epreuve.miseajour, epreuve.equipe, idCompetition]
    );
    conn.end();
}

const update=async (epreuve) => {
    let conn = await mariadb.createConnection({
        host: config.host,
        port: config.port,
        user: config.user,
        password: config.password,
        database: config.database,
    });
    await conn.query(
        "UPDATE Epreuve SET competition=?, debut=?, fin=?, dicipline=?, participants=?, fichier=?, miseajour=?, equipe=? WHERE id=?",
        [epreuve.competition, epreuve.debut, epreuve.fin, epreuve.dicipline, epreuve.participants, epreuve.fichier, epreuve.miseajour, epreuve.equipe, epreuve.id]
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
        "DELETE FROM Epreuve WHERE id=?",
        [id]
    );
    conn.end();
}

module.exports={
    liste,
    listeByComp,
    listecoefByEpreuve,
    listeTireursByEpreuve,
    getById,
    create,
    createByComp,
    updatebyComp,
    update,
    remove
}