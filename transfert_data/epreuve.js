const sql = require('mssql');
const mariadb = require('mariadb'); // Connexion à MariaDB
const bcrypt = require('bcrypt');
require('dotenv').config();

// Vérification des variables d'environnement
console.log(process.env.SQL_SERVER_HOST);
console.log(process.env.SQL_SERVER_USER);
console.log(process.env.SQL_SERVER_DATABASE);

// Fonction pour récupérer les utilisateurs de SQL Server
async function getEpreuvesFromSQLServer() {
  try {
    const pool = await sql.connect({
      user: process.env.SQL_SERVER_USER,
      password: process.env.SQL_SERVER_PASSWORD,
      server: process.env.SQL_SERVER_HOST,
      database: process.env.SQL_SERVER_DATABASE,
      options: {
        encrypt: true, 
        trustServerCertificate: true
      }
    });

    // Exemple de requête pour récupérer les utilisateurs
    const result = await pool.request().query('SELECT id, competition, debut, fin, dicipline, participants, fichier, miseajour, equipe FROM Epreuve');
    
    // Fermer la connexion à SQL Server
    await pool.close();

    return result.recordset; // Retourne les utilisateurs récupérés
  } catch (error) {
    console.error('Erreur lors de la récupération des epreuves depuis SQL Server:', error);
    throw error;
  }
}

async function createEpreuveToMariaDB(epreuve) {
    const connection = await mariadb.createConnection({
        host: process.env.MARIADB_HOST,
        user: process.env.MARIADB_USER,
        password: process.env.MARIADB_PASSWORD,
        port: process.env.MARIADB_PORT,
        database: process.env.MARIADB_DATABASE
      });

      const ids = await connection.query('select next value for dicipline_id_seq as id');
      console.log(ids[0].id);
      if (ids.lenghth == 0) {
        console.log('Aucun id disponible dans la séquence dicipline_id_seq');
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



// Fonction pour insérer les utilisateurs dans MariaDB
async function insertEpreuvesToMariaDB(epreuves) {
const connection = await mariadb.createConnection({
    host: process.env.MARIADB_HOST,
    user: process.env.MARIADB_USER,
    password: process.env.MARIADB_PASSWORD,
    port: process.env.MARIADB_PORT,
    database: process.env.MARIADB_DATABASE
  });

  for (const epreuve of epreuves) {

    // Insérer l'utilisateur dans MariaDB en préservant l'id et en cryptant le mot de passe
    const query = 'INSERT INTO Epreuve (id, competition, debut, fin, dicipline, participants, fichier, miseajour, equipe) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)';
    await connection.query(
        query,
        [epreuve.id, epreuve.competition, epreuve.debut, epreuve.fin, epreuve.dicipline, epreuve.participants, epreuve.fichier, epreuve.miseajour, epreuve.equipe]
    );

    console.log(`epreuve inséré avec succès dans MariaDB avec l'id ${epreuve.id}`);
}

  // Fermer la connexion après l'insertion
  connection.end();
}

// Fonction principale pour transférer les données
async function transferData() {
  try {
    // 1. Récupérer les utilisateurs de SQL Server
    const epreuves = await getEpreuvesFromSQLServer();

    // 2. Insérer les utilisateurs dans MariaDB
    await insertEpreuvesToMariaDB(epreuves);

    console.log('Transfert des utilisateurs terminé.');
  } catch (error) {
    console.error('Erreur lors du transfert des utilisateurs:', error);
  }
}

// Lancer le transfert de données
//transferData();
const test = async () => {
    await createEpreuveToMariaDB({
        id: 1,
        competition: 'Test',
        debut: '2023-10-01',
        fin: '2023-10-02',
        dicipline: 1,
        participants: 10,
        fichier: 'test.txt',
        miseajour: '2023-10-01',
        equipe: 1
    });

}
transferData();
 

