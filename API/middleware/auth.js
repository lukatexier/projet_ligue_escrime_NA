const jwt = require('jsonwebtoken');

cookieParser = require('cookie-parser');
//services=require('./services');
const config = require("../../config");


function verifyToken(token) {
  return new Promise((resolve, reject) => {
    jwt.verify(token, config.JWTKey, (err, decoded) => {
      if (err) {
        return reject(err);
      }
      resolve(decoded);
    });
  });
}



const authenticateToken =async (req, res, next) => {

  
  const token =req.cookies.utilisateur;
 
  if (token == null) return res.sendStatus(401);

  try {
    /// verification du access_token
   // const decoded = await verifyToken(token);
    /// recupération du user associé
    //req.user = await services.get(decoded.upn);

    var user = await verifyToken(token);
    if (!user) {
      return res.sendStatus(403);
    }
    req.user = user;


    next();
  } catch (err) {
    res.sendStatus(403);
  }
  
};

module.exports = authenticateToken; 