const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
    try {
        let token;

        // 1) Vérifier si le token est présent dans les headers
        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
        }

        if (!token) {
            return res.status(401).json({ message: 'Vous n êtes pas connecté. Veuillez vous connecter pour accéder à cette ressource.' });
        }

        // 2) Vérifier la validité du token (verification)
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // 3) Vérifier si l utilisateur existe toujours
        const currentUser = await User.findById(decoded.id);
        if (!currentUser) {
            return res.status(401).json({ message: 'L utilisateur appartenant à ce token n existe plus.' });
        }

        // 4) Autoriser l accès
        req.user = currentUser;
        next();
    } catch (error) {
        if (error.name === 'JsonWebTokenError') {
            return res.status(401).json({ message: 'Token invalide. Veuillez vous reconnecter.' });
        }
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({ message: 'Votre session a expiré. Veuillez vous reconnecter.' });
        }
        res.status(500).json({ message: error.message });
    }
};

const restrictTo = (...roles) => {
    return (req, res, next) => {
        // roles est un tableau ['admin', 'manager']
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                message: "Vous n'avez pas la permission d'effectuer cette action."
            });
        }
        next();
    };
};

module.exports = { protect, restrictTo };
