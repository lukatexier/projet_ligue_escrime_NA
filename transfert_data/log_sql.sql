CREATE SEQUENCE utilisateur_id_seq
  START WITH 8
  INCREMENT BY 1;


CREATE TABLE Utilisateur (
  id INT NOT NULL,
  login VARCHAR(255),
  mdp VARCHAR(255),
  admin BOOLEAN,
  debut DATETIME,
  PRIMARY KEY (id)
);

CREATE SEQUENCE saison_id_seq
  START WITH 8
  INCREMENT BY 1;

  CREATE TABLE Saison(
    id INT NOT NULL,
	libelle VARCHAR(255) NOT NULL,
    actuelle BOOLEAN NOT NULL,
    debut DATETIME NOT NULL,
    fin DATETIME NOT NULL,
    PRIMARY KEY (id)
);   

CREATE TABLE Categorie(
    id INT NOT NULL,
    libelle VARCHAR(255) NOT NULL,
    surclassement INT NOT NULL,
    sousclassement INT NOT NULL,
    doublesurclassement INT NOT NULL,
    abreviation VARCHAR(50) NOT NULL,
    couleur VARCHAR(50) NOT NULL,
    PRIMARY KEY (id)
);







