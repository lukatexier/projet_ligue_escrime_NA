const sql = require('mssql');
const mariadb = require('mariadb'); // Connexion à MariaDB
const bcrypt = require('bcrypt');
require('dotenv').config();

// Vérification des variables d'environnement
console.log(process.env.SQL_SERVER_HOST);
console.log(process.env.SQL_SERVER_USER);
console.log(process.env.SQL_SERVER_DATABASE);

// Fonction pour récupérer les utilisateurs de SQL Server
async function getVillesFromSQLServer() {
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

    const result = await pool.request().query('SELECT id, nom, latitude, longitude FROM Ville');
    
    // Fermer la connexion à SQL Server
    await pool.close();

    return result.recordset; // Retourne les villes récupérés
  } catch (error) {
    console.error('Erreur lors de la récupération des villes depuis SQL Server:', error);
    throw error;
  }
}

async function createVilleToMariaDB(ville) {
    const connection = await mariadb.createConnection({
        host: process.env.MARIADB_HOST,
        user: process.env.MARIADB_USER,
        password: process.env.MARIADB_PASSWORD,
        port: process.env.MARIADB_PORT,
        database: process.env.MARIADB_DATABASE
      });

      const ids = await connection.query('select next value for ville_id_seq as id');
      console.log(ids[0].id);
      if (ids.lenghth == 0) {
        console.log('Aucun id disponible dans la séquence ville_id_seq');
        return null;
      }
      ville.id = ids[0].id;
    
        // Insérer l'utilisateur dans MariaDB en préservant l'id et en cryptant le mot de passe
        const query = 'INSERT INTO Ville (id, nom, latitude, longitude) VALUES (?, ?, ?, ?)';
        
        await connection.query(
            query,
            [ville.id, ville.nom, ville.latitude, ville.longitude]
        );
    
        console.log(`Utilisateur ${ville.nom} inséré avec succès dans MariaDB avec l'id ${ville.id}`);
      
    
      // Fermer la connexion après l'insertion
      connection.end();
      return ville;
    }



// Fonction pour insérer les utilisateurs dans MariaDB
async function insertVillesToMariaDB(villes) {
const connection = await mariadb.createConnection({
    host: process.env.MARIADB_HOST,
    user: process.env.MARIADB_USER,
    password: process.env.MARIADB_PASSWORD,
    port: process.env.MARIADB_PORT,
    database: process.env.MARIADB_DATABASE
  });

  for (const ville of villes) {

    // Insérer l'utilisateur dans MariaDB en préservant l'id et en cryptant le mot de passe
    const query = 'INSERT INTO Ville (id, nom, latitude, longitude) VALUES (?, ?, ?, ?)';
    await connection.query(
        query,
        [ville.id, ville.nom, ville.latitude, ville.longitude]
    );

    console.log(`ville ${ville.nom} inséré avec succès dans MariaDB avec l'id ${ville.id}`);
}

  // Fermer la connexion après l'insertion
  connection.end();
}

// Fonction principale pour transférer les données
async function transferData() {
  try {
    // 1. Récupérer les utilisateurs de SQL Server
    const saisons = await getVillesFromSQLServer();

    // 2. Insérer les utilisateurs dans MariaDB
    await insertVillesToMariaDB(saisons);

    console.log('Transfert des saisons terminé.');
  } catch (error) {
    console.error('Erreur lors du transfert des saions:', error);
  }
}

// Lancer le transfert de données
//transferData();
const test = async () => {
    await createVilleToMariaDB({id: 1, nom: 'test', latitude: '48.8566', longitude: '2.3522'});
    await createVilleToMariaDB({id: 2, nom: 'test2', latitude: '48.8566', longitude: '2.3522'});  

}
test();

