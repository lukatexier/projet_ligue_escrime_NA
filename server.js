
const express = require('express');
const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser');
const config = require('./config');


var app = express();
app.use(cookieParser());
app.use(express.json());


const competition = require('./API/competition/routeur');
const epreuve = require('./API/epreuve/routeur');
const groupe = require('./API/groupe/routeur');
const saison = require('./API/saison/routeur');
const discipline = require('./API/discipline/routeur');
const Resultat = require('./API/resultat/routeur');
const classement = require('./API/classement/routeur');
const detailClassement = require('./API/detailClassement/routeur');
const user = require('./API/utilisateur/routeur');
const login = require('./API/login/routeur');
const logout = require('./API/logout/routeur');
//app.use(cookieParser());
app.use(express.json());

app.use(express.static(__dirname + '/wwwroot'));

app.use((req, res, next) => {
   
    if (req.path.includes('/administration')) {
      /// verification de l'authentification est bien faite
      if (!req.cookies.utilisateur) {
          res.redirect('/login.html');
          return;
      } else {
          const token = req.cookies.utilisateur;
          if (!token) {
              res.redirect('/login.html');
              return;
          }
          jwt.verify(token, config.JWTKey, (err, decoded) => {
                  if (err) {
                      res.redirect('/login.html');
                      return;
                  } else {
                      req.user = decoded;
                  }
              });
  
      }
    }       
  
    next()
  })

app.use('/api/competition', competition);
app.use('/api/epreuve', epreuve);
app.use('/api/groupe', groupe);
app.use('/api/saison', saison);
app.use('/api/discipline', discipline);
app.use('/api/resultat', Resultat);
app.use('/api/classement', classement);
app.use('/api/detailClassement', detailClassement);
app.use('/api/utilisateur', user);
app.use('/api/login', login);
app.use('/api/logout', logout);

// Middleware to handle 404 errors
app.listen(process.env.serverPort || 5213, () => console.log(`Example app listening on port ${process.env.serverPort}!`));