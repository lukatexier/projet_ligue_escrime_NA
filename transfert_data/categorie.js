const sql = require('mssql');
const mariadb = require('mariadb'); // Connexion à MariaDB
require('dotenv').config();

// Vérification des variables d'environnement
console.log(process.env.SQL_SERVER_HOST);
console.log(process.env.SQL_SERVER_USER);
console.log(process.env.SQL_SERVER_DATABASE);

// Fonction pour récupérer les utilisateurs de SQL Server
async function getCategoriesFromSQLServer() {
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
    const result = await pool.request().query('SELECT id,libelle, surclassement, sousclassement, doublesurclassement, abreviation, couleur FROM Categorie');
    
    // Fermer la connexion à SQL Server
    await pool.close();

    return result.recordset; // Retourne les cate récupérés
  } catch (error) {
    console.error('Erreur lors de la récupération des categories depuis SQL Server:', error);
    throw error;
  }
}

async function createCategorieToMariaDB(categorie) {
    const connection = await mariadb.createConnection({
        host: process.env.MARIADB_HOST,
        user: process.env.MARIADB_USER,
        password: process.env.MARIADB_PASSWORD,
        port: process.env.MARIADB_PORT,
        database: process.env.MARIADB_DATABASE
      });

      const ids = await connection.query('select next value for categorie_id_seq as id');
      console.log(ids[0].id);
      if (ids.lenghth == 0) {
        console.log('Aucun id disponible dans la séquence categorie_id_seq');
        return null;
      }
      categorie.id = ids[0].id;
    
        // Insérer l'utilisateur dans MariaDB en préservant l'id et en cryptant le mot de passe
        const query = 'INSERT INTO Categorie (id, libelle, surclassement, sousclassement, doublesurclassement, abreviation, couleur) VALUES (?, ?, ?, ?, ?, ?, ?)';
        await connection.query(
            query,
            [categorie.id,categorie.libelle, categorie.surclassement, categorie.sousclassement, categorie.doublesurclassement, categorie.abreviation, categorie.couleur]
        );
    
        console.log(`Categorie ${categorie.libelle} inséré avec succès dans MariaDB avec l'id ${categorie.id}`);
      
    
      // Fermer la connexion après l'insertion
      connection.end();
      return categorie;
    }



// Fonction pour insérer les utilisateurs dans MariaDB
async function insertCategoriesToMariaDB(categories) {
const connection = await mariadb.createConnection({
    host: process.env.MARIADB_HOST,
    user: process.env.MARIADB_USER,
    password: process.env.MARIADB_PASSWORD,
    port: process.env.MARIADB_PORT,
    database: process.env.MARIADB_DATABASE
  });

  for (const categorie of categories) {

    // Insérer l'utilisateur dans MariaDB en préservant l'id et en cryptant le mot de passe
    const query = 'INSERT INTO Categorie (id, libelle, surclassement, sousclassement, doublesurclassement, abreviation, couleur) VALUES (?, ?, ?, ?, ?, ?, ?)';
    await connection.query(
        query,
        [categorie.id, categorie.libelle, categorie.surclassement, categorie.sousclassement, categorie.doublesurclassement, categorie.abreviation, categorie.couleur]

    );

    console.log(`Categorie ${categorie.libelle} inséré avec succès dans MariaDB avec l'id ${categorie.id}`);
}

  // Fermer la connexion après l'insertion
  connection.end();
}

// Fonction principale pour transférer les données
async function transferData() {
  try {
    // 1. Récupérer les utilisateurs de SQL Server
    const categories = await getCategoriesFromSQLServer();

    // 2. Insérer les utilisateurs dans MariaDB
    await insertCategoriesToMariaDB(categories);

    console.log('Transfert des categories terminé.');
  } catch (error) {
    console.error('Erreur lors du transfert des categories:', error);
  }
}

// Lancer le transfert de données
//transferData();
const test = async () => {
    await createCategorieToMariaDB({libelle: 'test', surclassement: 0, sousclassement: 0, doublesurclassement: 0, abreviation: 'test', couleur: 'test'});
    await createCategorieToMariaDB({libelle: 'test1', surclassement: 0, sousclassement: 0, doublesurclassement: 0, abreviation: 'test1', couleur: 'test1'});

}
test();

