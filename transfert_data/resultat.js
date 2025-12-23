const sql = require('mssql');
const mariadb = require('mariadb'); // Connexion à MariaDB
const bcrypt = require('bcrypt');
require('dotenv').config();

// Vérification des variables d'environnement
console.log(process.env.SQL_SERVER_HOST);
console.log(process.env.SQL_SERVER_USER);
console.log(process.env.SQL_SERVER_DATABASE);

// Fonction pour récupérer les utilisateurs de SQL Server
async function getResultatsFromSQLServer() {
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
    const result = await pool.request().query('SELECT tireur, epreuve, points, place, deltaPlace FROM Resultat');
    
    // Fermer la connexion à SQL Server
    await pool.close();

    return result.recordset; // Retourne les utilisateurs récupérés
  } catch (error) {
    console.error('Erreur lors de la récupération des resulats depuis SQL Server:', error);
    throw error;
  }
}

async function createResultatToMariaDB(res) {
    const connection = await mariadb.createConnection({
        host: process.env.MARIADB_HOST,
        user: process.env.MARIADB_USER,
        password: process.env.MARIADB_PASSWORD,
        port: process.env.MARIADB_PORT,
        database: process.env.MARIADB_DATABASE
      });


    
        // Insérer l'utilisateur dans MariaDB en préservant l'id et en cryptant le mot de passe
        const query = 'INSERT INTO Resultat (tireur, epreuve, points, place, deltaPlace) VALUES (?, ?, ?, ?, ?)';
        
        await connection.query(
            query,
            [res.tireur, res.epreuve, res.points, res.place, res.deltaPlace]
        );
    
        console.log(`resultat du tireur ${res.tireur} inséré avec succès dans MariaDB avec la place ${res.place}`);
      
    
      // Fermer la connexion après l'insertion
      connection.end();
      return ref;
    }



// Fonction pour insérer les utilisateurs dans MariaDB
async function insertResultatsToMariaDB(results) {
const connection = await mariadb.createConnection({
    host: process.env.MARIADB_HOST,
    user: process.env.MARIADB_USER,
    password: process.env.MARIADB_PASSWORD,
    port: process.env.MARIADB_PORT,
    database: process.env.MARIADB_DATABASE
  });

  for (const res of results) {

    // Insérer l'utilisateur dans MariaDB en préservant l'id et en cryptant le mot de passe
    const query = 'INSERT INTO Resultat (tireur, epreuve, points, place, deltaPlace) VALUES (?, ?, ?, ?, ?)';
    await connection.query(
        query,
        [res.tireur, res.epreuve, res.points, res.place, res.deltaPlace]
    );

    console.log(`resultat du tireur ${res.tireur} inséré avec succès dans MariaDB avec la place ${res.place}`);
}

  // Fermer la connexion après l'insertion
  connection.end();
}

// Fonction principale pour transférer les données
async function transferData() {
  try {
    // 1. Récupérer les utilisateurs de SQL Server
    const results = await getResultatsFromSQLServer();

    // 2. Insérer les utilisateurs dans MariaDB
    await insertResultatsToMariaDB(results);

    console.log('Transfert des resultats terminé.');
  } catch (error) {
    console.error('Erreur lors du transfert des resultats:', error);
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
 

