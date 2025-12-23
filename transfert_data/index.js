const sql = require('mssql');
const mariadb = require('mariadb'); // Connexion à MariaDB
const bcrypt = require('bcrypt');
require('dotenv').config();

// Vérification des variables d'environnement
console.log(process.env.SQL_SERVER_HOST);
console.log(process.env.SQL_SERVER_USER);
console.log(process.env.SQL_SERVER_DATABASE);

// Fonction pour récupérer les utilisateurs de SQL Server
async function getUsersFromSQLServer() {
  try {
    const pool = await sql.connect({
      user: process.env.SQL_SERVER_USER,
      password: process.env.SQL_SERVER_PASSWORD,
      server: process.env.SQL_SERVER_HOST,
      database: process.env.SQL_SERVER_DATABASE,
      options: {
        encrypt: true, // pour la connexion sécurisée
        trustServerCertificate: true
      }
    });

    // Exemple de requête pour récupérer les utilisateurs
    const result = await pool.request().query('SELECT id, login, mdp, admin FROM Utilisateur');
    
    // Fermer la connexion à SQL Server
    await pool.close();

    return result.recordset; // Retourne les utilisateurs récupérés
  } catch (error) {
    console.error('Erreur lors de la récupération des utilisateurs depuis SQL Server:', error);
    throw error;
  }
}

async function createUserToMariaDB(user) {
    const connection = await mariadb.createConnection({
        host: process.env.MARIADB_HOST,
        user: process.env.MARIADB_USER,
        password: process.env.MARIADB_PASSWORD,
        port: process.env.MARIADB_PORT,
        database: process.env.MARIADB_DATABASE
      });

      const ids = await connection.query('select next value for utilisateur_id_seq as id');
      console.log(ids[0].id);
      if (ids.lenghth == 0) {
        console.log('Aucun id disponible dans la séquence utilisateur_id_seq');
        return null;
      }
      user.id = ids[0].id;
    
        // Insérer l'utilisateur dans MariaDB en préservant l'id et en cryptant le mot de passe
        const query = 'INSERT INTO Utilisateur (id, login, mdp, admin) VALUES (?, ?, PASSWORD(?), ?)';
        //const [rows] = await connection.promise().execute(query, [user.id, user.login, user.mdp, user.admin]);
        await connection.query(
            query,
            [user.id, user.login, user.mdp, user.admin]
        );
    
        console.log(`Utilisateur ${user.login} inséré avec succès dans MariaDB avec l'id ${user.id}`);
      
    
      // Fermer la connexion après l'insertion
      connection.end();
      return user;
    }



// Fonction pour insérer les utilisateurs dans MariaDB
async function insertUsersToMariaDB(users) {
const connection = await mariadb.createConnection({
    host: process.env.MARIADB_HOST,
    user: process.env.MARIADB_USER,
    password: process.env.MARIADB_PASSWORD,
    port: process.env.MARIADB_PORT,
    database: process.env.MARIADB_DATABASE
  });

  for (const user of users) {

    // Insérer l'utilisateur dans MariaDB en préservant l'id et en cryptant le mot de passe
    const query = 'INSERT INTO Utilisateur (id, login, mdp, admin) VALUES (?, ?, PASSWORD(?), ?)';
    //const [rows] = await connection.promise().execute(query, [user.id, user.login, user.mdp, user.admin]);
    await connection.query(
        query,
        [user.id, user.login, user.mdp, user.admin]
    );

    console.log(`Utilisateur ${user.login} inséré avec succès dans MariaDB avec l'id ${user.id}`);
  }

  // Fermer la connexion après l'insertion
  connection.end();
}

// Fonction principale pour transférer les données
async function transferData() {
  try {
    // 1. Récupérer les utilisateurs de SQL Server
    const users = await getUsersFromSQLServer();

    // 2. Insérer les utilisateurs dans MariaDB
    await insertUsersToMariaDB(users);

    console.log('Transfert des utilisateurs terminé.');
  } catch (error) {
    console.error('Erreur lors du transfert des utilisateurs:', error);
  }
}

// Lancer le transfert de données
//transferData();
const test = async () => {
    await createUserToMariaDB({login: 'test', mdp: 'test', admin: 1});
    await createUserToMariaDB({login: 'test2', mdp: 'test2', admin: 0});

}
test(); 

