const sql = require('mssql');
const mariadb = require('mariadb'); // Connexion à MariaDB
const bcrypt = require('bcrypt');
require('dotenv').config();

// Vérification des variables d'environnement
console.log(process.env.SQL_SERVER_HOST);
console.log(process.env.SQL_SERVER_USER);
console.log(process.env.SQL_SERVER_DATABASE);

// Fonction pour récupérer les utilisateurs de SQL Server
async function getArmesFromSQLServer() {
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
    const result = await pool.request().query('SELECT id, libelle, abreviation FROM Armes');
    
    // Fermer la connexion à SQL Server
    await pool.close();

    return result.recordset; // Retourne les utilisateurs récupérés
  } catch (error) {
    console.error('Erreur lors de la récupération des utilisateurs depuis SQL Server:', error);
    throw error;
  }
}

async function createArmeToMariaDB(arme) {
    const connection = await mariadb.createConnection({
        host: process.env.MARIADB_HOST,
        user: process.env.MARIADB_USER,
        password: process.env.MARIADB_PASSWORD,
        port: process.env.MARIADB_PORT,
        database: process.env.MARIADB_DATABASE
      });

      const ids = await connection.query('select next value for Arme_id_seq as id');
      console.log(ids[0].id);
      if (ids.lenghth == 0) {
        console.log('Aucun id disponible dans la séquence utilisateur_id_seq');
        return null;
      }
      arme.id = ids[0].id;
    
        // Insérer l'utilisateur dans MariaDB en préservant l'id et en cryptant le mot de passe
        const query = 'INSERT INTO Arme (id, libelle, abreviation) VALUES (?, ?, ?)';
        
        await connection.query(
            query,
            [arme.id, arme.libelle, arme.abreviation]
        );
    
        console.log(`Utilisateur ${arme.libelle} inséré avec succès dans MariaDB avec l'id ${arme.id}`);
      
    
      // Fermer la connexion après l'insertion
      connection.end();
      return arme;
    }



// Fonction pour insérer les utilisateurs dans MariaDB
async function insertArmesToMariaDB(armes) {
const connection = await mariadb.createConnection({
    host: process.env.MARIADB_HOST,
    user: process.env.MARIADB_USER,
    password: process.env.MARIADB_PASSWORD,
    port: process.env.MARIADB_PORT,
    database: process.env.MARIADB_DATABASE
  });

  for (const arme of armes) {

    // Insérer l'utilisateur dans MariaDB en préservant l'id et en cryptant le mot de passe
    const query = 'INSERT INTO Arme (id, libelle, abreviation) VALUES (?, ?, ?)';
    await connection.query(
        query,
        [arme.id, arme.libelle, arme.abreviation]
    );

    console.log(`Utilisateur ${arme.libelle} inséré avec succès dans MariaDB avec l'id ${arme.id}`);
  }

  // Fermer la connexion après l'insertion
  connection.end();
}

// Fonction principale pour transférer les données
async function transferData() {
  try {
    // 1. Récupérer les utilisateurs de SQL Server
    const armes = await getArmesFromSQLServer();

    // 2. Insérer les utilisateurs dans MariaDB
    await insertArmesToMariaDB(armes);

    console.log('Transfert des utilisateurs terminé.');
  } catch (error) {
    console.error('Erreur lors du transfert des utilisateurs:', error);
  }
}

// Lancer le transfert de données
//transferData();
const test = async () => {
    await createArmeToMariaDB({libelle: 'test', abreviation: 'test'});
    await createArmeToMariaDB({libelle: 'test2', abreviation: 'test2'});

}
test();
 

