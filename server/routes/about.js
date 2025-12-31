const express = require('express');
const router = express.Router();

// @route   GET /api/about
// @desc    Get about page content
// @access  Public
router.get('/', (req, res) => {
    res.json({
        context: {
            title: "Contexte & Mission",
            description: "Dans la région de Labé, les Violences Basées sur le Genre (VBG) constituent une problématique majeure. Le projet SAFEE vise à créer une plateforme sécurisée pour connecter les survivantes, les structures d'aide et les acteurs communautaires.",
            mission: "Notre mission est de briser le silence, d'offrir une écoute bienveillante et de faciliter l'accès rapide aux services d'aide compétents."
        },
        leader: {
            name: "Safiatou Diallo",
            role: "Porteuse du Projet & Développeuse Full Stack",
            education: "Licence 3 Mathématiques, Université de Labé",
            bio: "Passionnée par le numérique et le développement web, je porte le projet SAFEE pour mettre la technologie au service des femmes et lutter concrètement contre les violences.",
            github: "https://github.com/diallosafiatoudiallo2003"
        }
    });
});

module.exports = router;
