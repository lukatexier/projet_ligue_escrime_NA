const sql = require('mssql');
const mariadb = require('mariadb'); // Connexion à MariaDB
const bcrypt = require('bcrypt');
require('dotenv').config();

// Vérification des variables d'environnement
console.log(process.env.SQL_SERVER_HOST);
console.log(process.env.SQL_SERVER_USER);
console.log(process.env.SQL_SERVER_DATABASE);

// Fonction pour récupérer les utilisateurs de SQL Server
async function getTempsFromSQLServer() {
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
    const result = await pool.request().query('SELECT ville1, ville2, temps, nomV1, nomV2, distance FROM TempsDeplacement');
    
    // Fermer la connexion à SQL Server
    await pool.close();

    return result.recordset; // Retourne les utilisateurs récupérés
  } catch (error) {
    console.error('Erreur lors de la récupération des temps depuis SQL Server:', error);
    throw error;
  }
}

async function createTempToMariaDB(temps) {
    const connection = await mariadb.createConnection({
        host: process.env.MARIADB_HOST,
        user: process.env.MARIADB_USER,
        password: process.env.MARIADB_PASSWORD,
        port: process.env.MARIADB_PORT,
        database: process.env.MARIADB_DATABASE
      });


    
        // Insérer l'utilisateur dans MariaDB en préservant l'id et en cryptant le mot de passe
        const query = 'INSERT INTO TempsDeplacement (ville1, ville2, temps, nomV1, nomV2, distance) VALUES (?, ?, ?, ?, ?, ?)';
        
        await connection.query(
            query,
            [temps.ville1, temps.ville2, temps.temps, temps.nomV1, temps.nomV2, temps.distance]
        );
    
        console.log(`resultat du temps entre ${temps.ville1} et ${temps.ville2} inséré avec succès dans MariaDB avec le temps ${temps.temps}`);
      
    
      // Fermer la connexion après l'insertion
      connection.end();
      return temps;
    }



// Fonction pour insérer les utilisateurs dans MariaDB
async function insertTempsToMariaDB(temps) {
const connection = await mariadb.createConnection({
    host: process.env.MARIADB_HOST,
    user: process.env.MARIADB_USER,
    password: process.env.MARIADB_PASSWORD,
    port: process.env.MARIADB_PORT,
    database: process.env.MARIADB_DATABASE
  });

  for (const time of temps) {

    // Insérer l'utilisateur dans MariaDB en préservant l'id et en cryptant le mot de passe
    const query = 'INSERT INTO TempsDeplacement (ville1, ville2, temps, nomV1, nomV2, distance) VALUES (?, ?, ?, ?, ?, ?)';
    await connection.query(
        query,
        [time.ville1, time.ville2, time.temps, time.nomV1, time.nomV2, time.distance]
    );

    console.log(`resultat du temps entre ${time.ville1} et ${time.ville2} inséré avec succès dans MariaDB avec le temps ${time.temps}`);
}

  // Fermer la connexion après l'insertion
  connection.end();
}

// Fonction principale pour transférer les données
async function transferData() {
  try {
    // 1. Récupérer les utilisateurs de SQL Server
    const results = await getTempsFromSQLServer();

    // 2. Insérer les utilisateurs dans MariaDB
    await insertTempsToMariaDB(results);

    console.log('Transfert des temps terminé.');
  } catch (error) {
    console.error('Erreur lors du transfert des temps:', error);
  }
}

// Lancer le transfert de données
//transferData();
const test = async () => {
    await createReferenceToMariaDB({
        dicipline: 1,
        epreuve: 1,
        coefficient: 1,
        calendrier: '2023-10-10'

    });

}
transferData();
 

