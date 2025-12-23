// logout/controller.js
const logout = (req, res) => {
    res.clearCookie('utilisateur', {
      httpOnly: true,
      secure: true, // uniquement en HTTPS
      sameSite: 'Strict'
    });
    res.sendStatus(200);
  };
  
  module.exports = { logout };
  