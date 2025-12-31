const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Helper pour générer un token
const signToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN
    });
};

// @route   POST /api/auth/register
// @desc    Register a new user
// @access  Public
router.post('/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: 'Veuillez remplir tous les champs' });
        }

        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'Cet utilisateur existe déjà' });
        }

        const newUser = await User.create({
            name,
            email,
            password,
            role: 'user' // Rôle par défaut
        });

        const token = signToken(newUser._id);

        res.status(201).json({
            status: 'success',
            token,
            data: {
                user: {
                    id: newUser._id,
                    name: newUser.name,
                    email: newUser.email,
                    role: newUser.role
                }
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   POST /api/auth/login
// @desc    Connexion administrateur
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1) Vérifier si l'email et le mot de passe existent
        if (!email || !password) {
            return res.status(400).json({ message: 'Veuillez fournir un email et un mot de passe' });
        }

        // 2) Vérifier si l'utilisateur existe et si le mot de passe est correct
        const user = await User.findOne({ email }).select('+password');

        if (!user || !(await user.comparePassword(password, user.password))) {
            return res.status(401).json({ message: 'Email ou mot de passe incorrect' });
        }

        // 3) Si tout est ok, envoyer le token
        const token = signToken(user._id);

        res.status(200).json({
            status: 'success',
            token,
            data: {
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role
                }
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/auth/seed
// @desc    Créer un compte admin par défaut (uniquement en développement)
router.get('/seed', async (req, res) => {
    // Désactiver en production pour plus de sécurité
    if (process.env.NODE_ENV === 'production') {
        return res.status(403).json({ message: 'Action non autorisée en production.' });
    }

    try {
        // Vérifier si un admin existe déjà
        const adminExists = await User.findOne({ email: 'admin@safee.gn' });
        if (adminExists) {
            return res.status(400).json({ message: 'Le compte admin par défaut existe déjà' });
        }

        const newUser = await User.create({
            name: 'Administratrice SAFEE',
            email: 'admin@safee.gn',
            password: 'password123',
            role: 'admin'
        });

        res.status(201).json({
            message: 'Compte admin créé avec succès',
            credentials: {
                email: 'admin@safee.gn',
                password: 'password123'
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
