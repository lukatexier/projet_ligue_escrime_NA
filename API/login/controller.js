const services = require("./services");

const login = async (req, res) => {
    try {
        if (!req.headers.authorization || req.headers.authorization.indexOf('Basic ') === -1) {
            return res.status(401).json({ message: 'Missing Authorization Header' });
        }
        const base64Credentials =  req.headers.authorization.split(' ')[1];
        const credentials = Buffer.from(base64Credentials, 'base64').toString('ascii');
        const [username, password] = credentials.split(':');
        const user = await services.login( username, password );
        if (!user) {
            return res.status(401).json({ message: 'Invalid Authentication Credentials' });
        }

        // attach user to request object
        res.cookie("utilisateur",user);

        return res.status(200).json({ message: 'Login successful', token: user });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
}

const test = async (req, res) => {
    const { login, password } = req.params;
    try {
        var rows = await services.test(login, password);
        if (rows) {
            res.status(200).json(rows);
        } else {
            res.status(500).json({ error: "erreur" });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

const checkAccess = async (req, res) => {
    try {
        if (req.user != null) {

            return res.status(200).json(req.user);
        } else {
            return res.status(401).json({ message: 'Unauthorized' });
        }
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
}

module.exports={login, checkAccess, test};