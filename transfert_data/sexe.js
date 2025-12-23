const sql = require('mssql');
const mariadb = require('mariadb'); // Connexion à MariaDB
const bcrypt = require('bcrypt');
require('dotenv').config();

// Vérification des variables d'environnement
console.log(process.env.SQL_SERVER_HOST);
console.log(process.env.SQL_SERVER_USER);
console.log(process.env.SQL_SERVER_DATABASE);

// Fonction pour récupérer les utilisateurs de SQL Server
async function getSexesFromSQLServer() {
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

    const result = await pool.request().query('SELECT id, libelle, abreviation FROM Sexe');
    
    // Fermer la connexion à SQL Server
    await pool.close();

    return result.recordset; // Retourne les sexes récupérés
  } catch (error) {
    console.error('Erreur lors de la récupération des sexes depuis SQL Server:', error);
    throw error;
  }
}




// Fonction pour insérer les utilisateurs dans MariaDB
async function insertSexesToMariaDB(sexes) {
const connection = await mariadb.createConnection({
    host: process.env.MARIADB_HOST,
    user: process.env.MARIADB_USER,
    password: process.env.MARIADB_PASSWORD,
    port: process.env.MARIADB_PORT,
    database: process.env.MARIADB_DATABASE
  });

  for (const sexe of sexes) {

    // Insérer l'utilisateur dans MariaDB en préservant l'id et en cryptant le mot de passe
    const query = 'INSERT INTO Sexe (id, libelle, abreviation) VALUES (?, ?, ?)';
    await connection.query(
        query,
        [sexe.id, sexe.libelle, sexe.abreviation]
    );

    console.log(`sexe ${sexe.libelle} inséré avec succès dans MariaDB avec l'id ${sexe.id}`);
}

  // Fermer la connexion après l'insertion
  connection.end();
}

// Fonction principale pour transférer les données
async function transferData() {
  try {
    // 1. Récupérer les utilisateurs de SQL Server
    const saisons = await getSexesFromSQLServer();

    // 2. Insérer les utilisateurs dans MariaDB
    await insertSexesToMariaDB(saisons);

    console.log('Transfert des sexes terminé.');
  } catch (error) {
    console.error('Erreur lors du transfert des sexes:', error);
  }
}
transferData();




