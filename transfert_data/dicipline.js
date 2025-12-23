const sql = require('mssql');
 

// Vérification des variables d'environnement
console.log(process.env.SQL_SERVER_HOST);
console.log(process.env.SQL_SERVER_USER);
console.log(process.env.SQL_SERVER_DATABASE);

// Fonction pour récupérer les utilisateurs de SQL Server
async function getDiciplinesFromSQLServer() {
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
    const result = await pool.request().query('SELECT id, arme, sexe, categorie, abreviation, active FROM Dicipline');
    
    // Fermer la connexion à SQL Server
    await pool.close();

    return result.recordset; // Retourne les utilisateurs récupérés
  } catch (error) {
    console.error('Erreur lors de la récupération des diciplines depuis SQL Server:', error);
    throw error;
  }
}

async function createDiciplineToMariaDB(dicipline) {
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
      dicipline.id = ids[0].id;
    
        // Insérer l'utilisateur dans MariaDB en préservant l'id et en cryptant le mot de passe
        const query = 'INSERT INTO Dicipline (id, arme, sexe, categorie, abreviation, active) VALUES (?, ?, ?, ?, ?, ?)';
        
        await connection.query(
            query,
            [dicipline.id, dicipline.arme, dicipline.sexe, dicipline.categorie, dicipline.abreviation, dicipline.active]
        );
    
        console.log(`dicipline inséré avec succès dans MariaDB avec l'id ${dicipline.id}`);
      
    
      // Fermer la connexion après l'insertion
      connection.end();
      return dicipline;
    }



// Fonction pour insérer les utilisateurs dans MariaDB
async function insertDiciplinesToMariaDB(diciplines) {
const connection = await mariadb.createConnection({
    host: process.env.MARIADB_HOST,
    user: process.env.MARIADB_USER,
    password: process.env.MARIADB_PASSWORD,
    port: process.env.MARIADB_PORT,
    database: process.env.MARIADB_DATABASE
  });

  for (const dicipline of diciplines) {

    // Insérer l'utilisateur dans MariaDB en préservant l'id et en cryptant le mot de passe
    const query = 'INSERT INTO Dicipline (id, arme, sexe, categorie, abreviation, active) VALUES (?, ?, ?, ?, ?, ?)';
    await connection.query(
        query,
        [dicipline.id, dicipline.arme, dicipline.sexe, dicipline.categorie, dicipline.abreviation, dicipline.active]
    );

    console.log(`dicipline inséré avec succès dans MariaDB avec l'id ${dicipline.id}`);
}

  // Fermer la connexion après l'insertion
  connection.end();
}

// Fonction principale pour transférer les données
async function transferData() {
  try {
    // 1. Récupérer les utilisateurs de SQL Server
    const diciplines = await getDiciplinesFromSQLServer();

    // 2. Insérer les utilisateurs dans MariaDB
    await insertDiciplinesToMariaDB(diciplines);

    console.log('Transfert des utilisateurs terminé.');
  } catch (error) {
    console.error('Erreur lors du transfert des utilisateurs:', error);
  }
}

// Lancer le transfert de données
//transferData();
const test = async () => {
    await createDiciplineToMariaDB({arme: 1, sexe: 1, categorie: 1, abreviation: 'test', active: 1});
    await createDiciplineToMariaDB({arme: 2, sexe: 1, categorie: 1, abreviation: 'test2', active: 1});

}
transferData();
 

