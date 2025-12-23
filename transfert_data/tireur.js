const sql = require('mssql');
const mariadb = require('mariadb'); // Connexion à MariaDB
const bcrypt = require('bcrypt');
require('dotenv').config();

// Vérification des variables d'environnement
console.log(process.env.SQL_SERVER_HOST);
console.log(process.env.SQL_SERVER_USER);
console.log(process.env.SQL_SERVER_DATABASE);

// Fonction pour récupérer les utilisateurs de SQL Server
async function getTireursFromSQLServer() {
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
    const result = await pool.request().query('SELECT id, licence, nom, prenom, naissance, sexe, club, zone, ligue, categorie, saison FROM Tireurs');
    
    // Fermer la connexion à SQL Server
    await pool.close();

    return result.recordset; // Retourne les cate récupérés
  } catch (error) {
    console.error('Erreur lors de la récupération des tireurs depuis SQL Server:', error);
    throw error;
  }
}

async function createTireurToMariaDB(tireur) {
    const connection = await mariadb.createConnection({
        host: process.env.MARIADB_HOST,
        user: process.env.MARIADB_USER,
        password: process.env.MARIADB_PASSWORD,
        port: process.env.MARIADB_PORT,
        database: process.env.MARIADB_DATABASE
      });

      const ids = await connection.query('select next value for tireur_id_seq as id');
      console.log(ids[0].id);
      if (ids.lenghth == 0) {
        console.log('Aucun id disponible dans la séquence tireur_id_seq');
        return null;
      }
      categorie.id = ids[0].id;
    
        // Insérer l'utilisateur dans MariaDB en préservant l'id et en cryptant le mot de passe
        const query = 'INSERT INTO Tireur (id, licence, nom, prenom, naissance, sexe, zone, ligue, categorie, saison, club) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)';
        await connection.query(
            query,
            [tireur.id, tireur.licence, tireur.nom, tireur.prenom, tireur.naissance, tireur.sexe, tireur.zone, tireur.ligue, tireur.categorie, tireur.saison, tireur.club]
        );
    
        console.log(`Tireur ${tireur.nom} inséré avec succès dans MariaDB avec l'id ${tireur.id}`);
      
    
      // Fermer la connexion après l'insertion
      connection.end();
      return tireur;
    }



// Fonction pour insérer les utilisateurs dans MariaDB
async function insertTireursToMariaDB(tireurs) {
const connection = await mariadb.createConnection({
    host: process.env.MARIADB_HOST,
    user: process.env.MARIADB_USER,
    password: process.env.MARIADB_PASSWORD,
    port: process.env.MARIADB_PORT,
    database: process.env.MARIADB_DATABASE
  });

  for (const tireur of tireurs) {

    // Insérer l'utilisateur dans MariaDB en préservant l'id et en cryptant le mot de passe
    const query = 'INSERT INTO Tireur (id, licence, nom, prenom, naissance, sexe, zone, ligue, categorie, saison, club) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)';
    await connection.query(
        query,
        [tireur.id, tireur.licence, tireur.nom, tireur.prenom, tireur.naissance, tireur.sexe, tireur.zone, tireur.ligue, tireur.categorie, tireur.saison, tireur.club]

    );

    console.log(`Tireur ${tireur.nom} inséré avec succès dans MariaDB avec l'id ${tireur.id}`);
}

  // Fermer la connexion après l'insertion
  connection.end();
}

// Fonction principale pour transférer les données
async function transferData() {
  try {
    // 1. Récupérer les utilisateurs de SQL Server
    const tireurs = await getTireursFromSQLServer();

    // 2. Insérer les utilisateurs dans MariaDB
    await insertTireursToMariaDB(tireurs);

    console.log('Transfert des tireurs terminé.');
  } catch (error) {
    console.error('Erreur lors du transfert des tireus:', error);
  }
}

// Lancer le transfert de données
//transferData();
const test = async () => {
    await createTireurToMariaDB({libelle: 'test', surclassement: 0, sousclassement: 0, doublesurclassement: 0, abreviation: 'test', couleur: 'test'});
    await createTireurToMariaDB({libelle: 'test1', surclassement: 0, sousclassement: 0, doublesurclassement: 0, abreviation: 'test1', couleur: 'test1'});

}
transferData();

