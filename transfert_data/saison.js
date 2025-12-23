const sql = require('mssql');
const mariadb = require('mariadb'); // Connexion à MariaDB
const bcrypt = require('bcrypt');
require('dotenv').config();

// Vérification des variables d'environnement
console.log(process.env.SQL_SERVER_HOST);
console.log(process.env.SQL_SERVER_USER);
console.log(process.env.SQL_SERVER_DATABASE);

// Fonction pour récupérer les utilisateurs de SQL Server
async function getSaisonsFromSQLServer() {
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
    const result = await pool.request().query('SELECT id, libelle, actuelle, debut, fin FROM Saison');
    
    // Fermer la connexion à SQL Server
    await pool.close();

    return result.recordset; // Retourne les utilisateurs récupérés
  } catch (error) {
    console.error('Erreur lors de la récupération des utilisateurs depuis SQL Server:', error);
    throw error;
  }
}

async function createSaisonToMariaDB(saison) {
    const connection = await mariadb.createConnection({
        host: process.env.MARIADB_HOST,
        user: process.env.MARIADB_USER,
        password: process.env.MARIADB_PASSWORD,
        port: process.env.MARIADB_PORT,
        database: process.env.MARIADB_DATABASE
      });

      const ids = await connection.query('select next value for saison_id_seq as id');
      console.log(ids[0].id);
      if (ids.lenghth == 0) {
        console.log('Aucun id disponible dans la séquence utilisateur_id_seq');
        return null;
      }
      saison.id = ids[0].id;
    
        // Insérer l'utilisateur dans MariaDB en préservant l'id et en cryptant le mot de passe
        const query = 'INSERT INTO Saison (id, libelle, actuelle, debut, fin) VALUES (?, ?, ?, ?, ?)';
        
        await connection.query(
            query,
            [saison.id, saison.libelle, saison.actuelle, saison.debut, saison.fin]
        );
    
        console.log(`Utilisateur ${saison.libelle} inséré avec succès dans MariaDB avec l'id ${saison.id}`);
      
    
      // Fermer la connexion après l'insertion
      connection.end();
      return saison;
    }



// Fonction pour insérer les utilisateurs dans MariaDB
async function insertSaisonsToMariaDB(saisons) {
const connection = await mariadb.createConnection({
    host: process.env.MARIADB_HOST,
    user: process.env.MARIADB_USER,
    password: process.env.MARIADB_PASSWORD,
    port: process.env.MARIADB_PORT,
    database: process.env.MARIADB_DATABASE
  });

  for (const saison of saisons) {

    // Insérer l'utilisateur dans MariaDB en préservant l'id et en cryptant le mot de passe
    const query = 'INSERT INTO Saison (id, libelle, actuelle, debut, fin) VALUES (?, ?, ?, ?, ?)';
    await connection.query(
        query,
        [saison.id, saison.libelle, saison.actuelle, saison.debut, saison.fin]
    );

    console.log(`Utilisateur ${saison.libelle} inséré avec succès dans MariaDB avec l'id ${saison.id}`);
}

  // Fermer la connexion après l'insertion
  connection.end();
}

// Fonction principale pour transférer les données
async function transferData() {
  try {
    // 1. Récupérer les utilisateurs de SQL Server
    const saisons = await getSaisonsFromSQLServer();

    // 2. Insérer les utilisateurs dans MariaDB
    await insertSaisonsToMariaDB(saisons);

    console.log('Transfert des saisons terminé.');
  } catch (error) {
    console.error('Erreur lors du transfert des saions:', error);
  }
}

// Lancer le transfert de données
//transferData();
const test = async () => {
    await createSaisonToMariaDB({libelle: 'test', actuelle: 1, debut: '2023-01-01', fin: '2023-12-31'});
    await createSaisonToMariaDB({libelle: 'test2', actuelle: 0, debut: '2023-01-01', fin: '2023-12-31'});  

}
test();

