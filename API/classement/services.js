const mariadb = require("mariadb");
const config = require("../../config.js");

const getPolitique = async (epreuveId, diciplineId) => {
    let conn = await mariadb.createConnection({
        host: config.host,
        port: config.port,
        user: config.user,
        password: config.password,
        database: config.database,
    });
    try {
        const rows = await conn.query(
          `SELECT politique
           FROM EpreuveGroupe
           INNER JOIN Groupe ON Groupe.id = EpreuveGroupe.groupe
           WHERE EpreuveGroupe.epreuve = ? AND Groupe.dicipline = ?`,
          [epreuveId, diciplineId]
        );
    
        await conn.end();
    
        if (rows.length > 0) {
          return rows[0].politique ?? 0;  
        } else {
          return 0;  
        }
    
      } catch (err) {
        await conn.end();
        throw err; 
      }
};


const getGroupe = async (epreuveId, diciplineId) => {
    const conn = await mariadb.createConnection({
      host: config.host,
      port: config.port,
      user: config.user,
      password: config.password,
      database: config.database,
    });
  
    try {
      const rows = await conn.query(
        `SELECT groupe 
         FROM EpreuveGroupe
         INNER JOIN Groupe ON Groupe.id = EpreuveGroupe.groupe
         WHERE EpreuveGroupe.epreuve = ? AND Groupe.dicipline = ?`,
        [epreuveId, diciplineId]
      );
  
      await conn.end();
  
      if (rows.length > 0) {
        return rows[0].groupe ?? 0;
      } else {
        return 0;
      }
  
    } catch (err) {
      await conn.end();
      throw err;
    }
};

const calculeJeremy = (place, participant, coef) => {
    if (coef === 0) return 0;
  
    if (participant < 1) return 0;
    if (participant === 1) return 1.5;
  
    return (1 - (Math.log(place) / Math.log(participant))) * (participant / 1.72) * coef + 0.5;
  };

  const calculPoints = (saison, place, participant, coef) => {
    switch (saison) {
      case 1:
      case 2:
      case 3:
      case 4:
        return calculeJeremy(place, participant, coef);
      case 6:
        return calculeJeremy(place, participant, coef);
      default:
        return calculeJeremy(place, participant, coef);
    }
  };


    
// Fonction pour lister les points des tireurs  
  const listePointsTireurs = async (tireurId, diciplineId, saisonId) => {
    const conn = await mariadb.createConnection({
        host: config.host,
        port: config.port,
        user: config.user,
        password: config.password,
        database: config.database,
      });
      const rows = await conn.query(`
        SELECT
          Resultat.epreuve,
          Competition.nom AS nomCompetition,
          Competition.lieu AS lieu,

          Epreuve.debut,
          Resultat.place,
          Resultat.deltaPlace,
          Resultat.tireur,
          Reference.coefficient,
          Epreuve.participants
        FROM Resultat
        INNER JOIN Epreuve ON Epreuve.id = Resultat.epreuve
        INNER JOIN Reference ON Reference.dicipline = ? AND Reference.epreuve = Epreuve.id
        INNER JOIN Competition ON Competition.id = Epreuve.competition
        WHERE Resultat.tireur = ? AND Competition.saison = ?
      `, [diciplineId, tireurId, saisonId]);
    
      const data = [];
      for (const row of rows) {
        const placeFinal = row.place + row.deltaPlace;
        const points = await calculPoints(saisonId, placeFinal, row.participants, row.coefficient);
        const groupe = await getGroupe(row.epreuve, diciplineId);
        const politique = await getPolitique(row.epreuve, diciplineId);
    
        data.push({
          ...row,
          points,
          placeFinal,
          groupe,
          politique
        });
      }
    
      const grouped = {};
      for (const item of data) {
        if (!grouped[item.groupe]) grouped[item.groupe] = [];
        grouped[item.groupe].push(item);
      }
    
      const finalResults = [];
      for (const groupItems of Object.values(grouped)) {
        groupItems.sort((a, b) => b.points - a.points || new Date(a.debut) - new Date(b.debut));
        groupItems.forEach((item, index) => {
          const rang = index + 1;
          const pointsReel = item.politique === 0 || rang <= item.politique ? item.points : 0.0;
    
          finalResults.push({
            nom : item.nomCompetition,
            lieu: item.lieu,
            pointsReel,
            points: parseFloat(item.points.toFixed(2)),
            rang,
            epreuve: item.epreuve,
            date : item.debut.toISOString().split('T')[0],
            place: item.place,
            coefficient: item.coefficient,
            participants: item.participants,
            placeFinal: item.placeFinal
          });
        });
      }
    
      await conn.end();
      return finalResults;

  }

  const pointsTireur = async (tireurId, diciplineId, saisonId) => {
    try {
      const resultats = await listePointsTireurs(tireurId, diciplineId, saisonId);
      
      const total = resultats.reduce((sum, item) => sum + (item.pointsReel || 0), 0);
  
      return total;
  
    } catch (err) {
      console.error("Erreur dans pointsTireur:", err);
      throw err;
    }
  };
  


  
  

const classementTireurDicipline = async (diciplineId, saisonId) => {
  const conn = await mariadb.createConnection(config);

  try {
    // Récupérer tous les tireurs concernés
    const rows = await conn.query(`
      SELECT DISTINCT Tireur.*, cate2.libelle, cate2.abreviation
      FROM Tireur
      INNER JOIN Resultat ON Tireur.id = Resultat.tireur
      INNER JOIN Epreuve ON Resultat.epreuve = Epreuve.id
      INNER JOIN Competition ON Epreuve.competition = Competition.id
      INNER JOIN Reference ON Reference.epreuve = Epreuve.id
      INNER JOIN Dicipline ON Dicipline.id = ?
      INNER JOIN Categorie ON Dicipline.categorie = Categorie.id
      INNER JOIN Categorie AS cate2 ON cate2.id = Tireur.categorie
      WHERE Reference.dicipline = ?
        AND Competition.saison = ?
        AND Dicipline.sexe - 1 = Tireur.sexe
        AND (
          Tireur.Categorie = Categorie.id
          OR Tireur.Categorie = Categorie.surclassement
          OR Tireur.Categorie = Categorie.sousclassement
          OR Tireur.Categorie = Categorie.doublesurclassement
          OR (Categorie.id = 7 AND Tireur.Categorie IN (8, 11, 12, 13))
        )
    `, [diciplineId, diciplineId, saisonId]);

    // Calculer les points pour chaque tireur
    const classement = [];
    for (const tireur of rows) {
      const points = await pointsTireur(tireur.id, diciplineId, saisonId);
      classement.push({
        ...tireur,
        points,
        iddici: diciplineId
      });
    }

    // 3. Classer les tireurs par points (descendant) et assigner le rang
    classement.sort((a, b) => b.points - a.points);
    classement.forEach((t, i) => {
      t.rang = i + 1;
    });

    await conn.end();
    return classement;

  } catch (err) {
    await conn.end();
    console.error("Erreur dans classementTireurDicipline:", err);
    throw err;
  }
};

module.exports = {
  getPolitique,
  getGroupe,
  calculeJeremy,
  calculPoints, 
  listePointsTireurs,
  pointsTireur,
  classementTireurDicipline,
};


