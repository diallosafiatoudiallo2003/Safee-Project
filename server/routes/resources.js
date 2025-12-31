const express = require('express');
const router = express.Router();
const Resource = require('../models/Resource');

// @route   GET /api/resources
// @desc    Get all resources
// @access  Public
router.get('/', async (req, res) => {
    try {
        let resources = await Resource.find();

        // Seed data if empty (for demo purposes)
        if (resources.length === 0) {
            const seedData = [
                {
                    name: "Commissariat Central de Labé",
                    type: "Police",
                    description: "Unité de protection des femmes et mineurs.",
                    phone: "117",
                    address: "Centre-ville, Labé",
                    coordinates: { lat: 11.316, lng: -12.283 }
                },
                {
                    name: "Hôpital Régional de Labé",
                    type: "Médecin",
                    description: "Service d'urgence et soins post-traumatiques.",
                    phone: "620 00 00 00",
                    address: "Quartier Tata, Labé",
                    coordinates: { lat: 11.320, lng: -12.290 }
                },
                {
                    name: "ONG Femmes Solidaires",
                    type: "ONG",
                    description: "Écoute, hébergement d'urgence et accompagnement.",
                    phone: "621 11 22 33",
                    address: "Quartier Kouroula, Labé",
                    coordinates: { lat: 11.310, lng: -12.280 }
                },
                {
                    name: "Cabinet Maître Diallo",
                    type: "Avocat",
                    description: "Aide juridique gratuite pour les victimes.",
                    phone: "622 44 55 66",
                    address: "Près du marché central",
                    coordinates: { lat: 11.315, lng: -12.285 }
                }
            ];
            await Resource.insertMany(seedData);
            resources = await Resource.find();
        }

        res.json(resources);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Erreur serveur" });
    }
});

module.exports = router;
