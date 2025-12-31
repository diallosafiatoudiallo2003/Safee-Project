const express = require('express');
const router = express.Router();

// @route   GET /api/home
// @desc    Get homepage content
// @access  Public
router.get('/', (req, res) => {
    // Dans une version future, ces données viendront de la BDD (Admin edit)
    res.json({
        hero: {
            title: "Vous n'êtes jamais seule",
            subtitle: "SAFEE est votre espace sécurisé d'écoute, d'orientation et d'accompagnement contre les violences.",
            ctaPrimary: "Demander de l'aide",
            ctaSecondary: "En savoir plus"
        },
        actions: [
            { id: 1, title: "Signaler un cas", icon: "alert", link: "/report", color: "red" },
            { id: 2, title: "Parler à quelqu'un", icon: "chat", link: "/contact", color: "blue" },
            { id: 3, title: "Trouver de l'aide", icon: "map", link: "/map", color: "green" }
        ],
        emergency: {
            number: "116",
            text: "En cas de danger immédiat, appelez le 116"
        },
        features: [
            { id: 1, title: "Anonymat Garanti", description: "Votre sécurité est notre priorité. Aucun traçage, confidentialité totale.", icon: "lock" },
            { id: 2, title: "Écoute Bienveillante", description: "Des professionnels formés pour vous écouter sans jugement.", icon: "heart" },
            { id: 3, title: "Action Rapide", description: "Connexion directe avec les services d'urgence et juridiques.", icon: "zap" }
        ]
    });
});

module.exports = router;
