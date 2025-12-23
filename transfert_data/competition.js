const sql = require('mssql');
const mariadb = require('mariadb'); // Connexion à MariaDB
const bcrypt = require('bcrypt');
require('dotenv').config();

// Vérification des variables d'environnement
console.log(process.env.SQL_SERVER_HOST);
console.log(process.env.SQL_SERVER_USER);
console.log(process.env.SQL_SERVER_DATABASE);

// Fonction pour récupérer les utilisateurs de SQL Server
async function getCompetitionsFromSQLServer() {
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

    // Exemple de requête pour récupérer les cate
    const result = await pool.request().query('SELECT id, nom, date, lieu, saison FROM Competition');
    
    // Fermer la connexion à SQL Server
    await pool.close();

    return result.recordset; // Retourne les compete récupérés
  } catch (error) {
    console.error('Erreur lors de la récupération des competes depuis SQL Server:', error);
    throw error;
  }
}

async function createCompToMariaDB(competition) {
    const connection = await mariadb.createConnection({
        host: process.env.MARIADB_HOST,
        user: process.env.MARIADB_USER,
        password: process.env.MARIADB_PASSWORD,
        port: process.env.MARIADB_PORT,
        database: process.env.MARIADB_DATABASE
      });

      const ids = await connection.query('select next value for competition_id_seq as id');
      console.log(ids[0].id);
      if (ids.length == 0) {
        console.log('Aucun id disponible dans la séquence competition_id_seq');
        return null;
      }
      competition.id = ids[0].id;
    
        // Insérer l'utilisateur dans MariaDB en préservant l'id et en cryptant le mot de passe
        const query = 'INSERT INTO Competition (id, nom, date, lieu, saison) VALUES (?, ?, ?, ?, ?)';
        await connection.query(
            query,
            [competition.id, competition.nom, competition.date, competition.lieu, competition.saison]
        );
    
        console.log(`compete ${competition.nom} inséré avec succès dans MariaDB avec l'id ${competition.id}`);
      
    
      // Fermer la connexion après l'insertion
      connection.end();
      return competition;
    }



// Fonction pour insérer les utilisateurs dans MariaDB
async function insertCompetitionsToMariaDB(competitions) {
const connection = await mariadb.createConnection({
    host: process.env.MARIADB_HOST,
    user: process.env.MARIADB_USER,
    password: process.env.MARIADB_PASSWORD,
    port: process.env.MARIADB_PORT,
    database: process.env.MARIADB_DATABASE
  });

  for (const competition of competitions) {

    // Insérer l'utilisateur dans MariaDB en préservant l'id et en cryptant le mot de passe
    const query = 'INSERT INTO Competition (id, nom, date, lieu, saison) VALUES (?, ?, ?, ?, ?)';
    await connection.query(
        query,
        [competition.id, competition.nom, competition.date, competition.lieu, competition.saison]

    );

    console.log(`compete ${competition.nom} inséré avec succès dans MariaDB avec l'id ${competition.id}`);
}

  // Fermer la connexion après l'insertion
  connection.end();
}

// Fonction principale pour transférer les données
async function transferData() {
  try {
    // 1. Récupérer les utilisateurs de SQL Server
    const competitions = await getCompetitionsFromSQLServer();

    // 2. Insérer les utilisateurs dans MariaDB
    await insertCompetitionsToMariaDB(competitions);

    console.log('Transfert des competes terminé.');
  } catch (error) {
    console.error('Erreur lors du competes des categories:', error);
  }
}

// Lancer le transfert de données
//transferData();
const test = async () => {
    await createCompToMariaDB({nom: 'test1', date: '2023-10-01', lieu: 'test1', saison: 1});
    await createCompToMariaDB({nom: 'test2', date: '2023-10-01', lieu: 'test2', saison: 1});

}
transferData();

