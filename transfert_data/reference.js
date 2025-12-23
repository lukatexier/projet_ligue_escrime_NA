const sql = require('mssql');
const mariadb = require('mariadb'); // Connexion à MariaDB
const bcrypt = require('bcrypt');
require('dotenv').config();

// Vérification des variables d'environnement
console.log(process.env.SQL_SERVER_HOST);
console.log(process.env.SQL_SERVER_USER);
console.log(process.env.SQL_SERVER_DATABASE);

// Fonction pour récupérer les utilisateurs de SQL Server
async function getReferencesFromSQLServer() {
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
    const result = await pool.request().query('SELECT dicipline, epreuve, coeficiant, calendrier FROM Reference');
    
    // Fermer la connexion à SQL Server
    await pool.close();

    return result.recordset; // Retourne les utilisateurs récupérés
  } catch (error) {
    console.error('Erreur lors de la récupération des references depuis SQL Server:', error);
    throw error;
  }
}

async function createReferenceToMariaDB(ref) {
    const connection = await mariadb.createConnection({
        host: process.env.MARIADB_HOST,
        user: process.env.MARIADB_USER,
        password: process.env.MARIADB_PASSWORD,
        port: process.env.MARIADB_PORT,
        database: process.env.MARIADB_DATABASE
      });


    
        // Insérer l'utilisateur dans MariaDB en préservant l'id et en cryptant le mot de passe
        const query = 'INSERT INTO Reference (dicipline, epreuve, coefficient, calendrier) VALUES (?, ?, ?, ?)';
        
        await connection.query(
            query,
            [ref.dicipline, ref.epreuve, ref.coefficient, ref.calendrier]
        );
    
        console.log(`groupe ${ref.dicipline} inséré avec succès dans MariaDB avec l'id ${ref.epreuve}`);
      
    
      // Fermer la connexion après l'insertion
      connection.end();
      return ref;
    }



// Fonction pour insérer les utilisateurs dans MariaDB
async function insertReferencesToMariaDB(refs) {
const connection = await mariadb.createConnection({
    host: process.env.MARIADB_HOST,
    user: process.env.MARIADB_USER,
    password: process.env.MARIADB_PASSWORD,
    port: process.env.MARIADB_PORT,
    database: process.env.MARIADB_DATABASE
  });

  for (const ref of refs) {

    // Insérer l'utilisateur dans MariaDB en préservant l'id et en cryptant le mot de passe
    const query = 'INSERT INTO Reference (dicipline, epreuve, coefficient, calendrier) VALUES (?, ?, ?, ?)';
    await connection.query(
        query,
        [ref.dicipline, ref.epreuve, ref.coeficiant, ref.calendrier]
    );

    console.log(`groupe ${ref.dicipline} inséré avec succès dans MariaDB avec l'id ${ref.epreuve}`);
}

  // Fermer la connexion après l'insertion
  connection.end();
}

// Fonction principale pour transférer les données
async function transferData() {
  try {
    // 1. Récupérer les utilisateurs de SQL Server
    const refs = await getReferencesFromSQLServer();

    // 2. Insérer les utilisateurs dans MariaDB
    await insertReferencesToMariaDB(refs);

    console.log('Transfert des utilisateurs terminé.');
  } catch (error) {
    console.error('Erreur lors du transfert des utilisateurs:', error);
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
 

