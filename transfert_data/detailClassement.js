const mariadb = require('mariadb'); // Connexion à MariaDB
const bcrypt = require('bcrypt');
require('dotenv').config();
const config = require('../config.js'); // Configuration de la base de données
const SClassement = require('../API/classement/services'); // Services de classement



  const remplirResultatsCalcules = async () => {
    console.log("Début du remplissage des résultats calculés");
    const connection = await mariadb.createConnection({
        host: config.host,
        port: config.port,
        user: config.user,
        password: config.password,
        database: config.database,
      });

  
    // Étape 1 : récupérer toutes les lignes de Resultat
    const resultats = await connection.query(`
      SELECT 
        Resultat.epreuve,
        Resultat.tireur,
        Resultat.place,
        Resultat.deltaPlace,
        Epreuve.participants,
        Reference.coefficient,
        Reference.dicipline,
        Competition.saison
      FROM Resultat
      INNER JOIN Epreuve ON Epreuve.id = Resultat.epreuve
      INNER JOIN Competition ON Competition.id = Epreuve.competition
      INNER JOIN Reference ON Reference.epreuve = Epreuve.id
    `);
    console.log("Nombre de résultats récupérés : " + resultats.length);
  
    // Étape 2 : traiter chaque ligne
    for (const row of resultats) {

        const res = await connection.query('SELECT NEXT VALUE FOR DetailClassement_seq as id');
        const id = res[0].id;
        const placeFinal = row.place + row.deltaPlace;
    
        const points = await SClassement.calculPoints(row.saison, placeFinal, row.participants, row.coefficient);
        const groupe = await SClassement.getGroupe(row.epreuve, row.dicipline);
        const politique = await SClassement.getPolitique(row.epreuve, row.dicipline);
    
        const pris_en_compte = politique === 0 || true;
    
        await connection.query(`
            INSERT INTO DetailClassement (id,tireur, dicipline, epreuve, points, rang, pris_en_compte)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `, [
            id,
            row.tireur,
            row.dicipline,
            row.epreuve,
            points,
            placeFinal,
            pris_en_compte ? 1 : 0
        ]);
        console.log(`Détail de classement inséré avec succès : ${id}, ${row.tireur}, ${row.dicipline}, ${row.epreuve}, ${points}, ${placeFinal}, ${pris_en_compte}`);
    }
  
    await connection.end();
    console.log("Tous les résultats calculés ont été insérés.");
  };

  remplirResultatsCalcules();
  