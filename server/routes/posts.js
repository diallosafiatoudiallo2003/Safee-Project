const express = require('express');
const router = express.Router();
const Post = require('../models/Post');

const { protect, restrictTo } = require('../middleware/auth');

// @route   POST /api/posts/reset
// @desc    Reset all posts (Dev tool)
router.post('/reset', protect, restrictTo('admin'), async (req, res) => {
    try {
        await Post.deleteMany({});
        // Call the seed logic indirectly by just returning success, the next GET will seed
        res.json({ message: "Posts reset successfully. Call GET /api/posts to re-seed." });
    } catch (err) {
        res.status(500).json({ message: "Error resetting posts" });
    }
});

// @route   GET /api/posts
// @desc    Get all blog posts
// @access  Public
router.get('/', async (req, res) => {
    try {
        let posts = await Post.find().sort({ createdAt: -1 });

        // Seed data if empty
        if (posts.length === 0) {
            const seedData = [
                {
                    title: "Comprendre la Loi sur les VBG en Guinée",
                    excerpt: "Quels sont vos droits ? Que dit la loi guinéenne sur les violences faites aux femmes ?",
                    content: "La loi guinéenne punit sévèrement les violences basées sur le genre. Le Code Pénal prévoit des peines de prison pour les auteurs de violences physiques, sexuelles et psychologiques...",
                    category: "Droit",
                    author: "Maître Diallo"
                },
                {
                    title: "Premiers Secours Psychologiques",
                    excerpt: "Comment réagir après un choc traumatique ? Les premiers gestes pour s'apaiser.",
                    content: "Après une agression, le choc peut être immense. Il est important de ne pas rester seule, de respirer calmement et de chercher un lieu sûr...",
                    category: "Santé",
                    author: "Dr. Bah"
                },
                {
                    title: "L'histoire de Aminata : De la peur à l'action",
                    excerpt: "Témoignage anonyme d'une survivante qui a osé briser le silence.",
                    content: "Pendant des années, j'ai cru que c'était de ma faute. Mais un jour, j'ai compris que je n'étais pas seule. En parlant, j'ai trouvé la force de...",
                    category: "Témoignage",
                    format: "article",
                    author: "Anonyme",
                    duration: "4 min lecture"
                },
                {
                    title: "Podcast : Comprendre le Consentement",
                    excerpt: "Épisode 1 : Qu'est-ce que le consentement ? Discussion libre avec nos expertes.",
                    content: "Dans cet épisode audio, nous abordons la notion de consentement dans le couple...",
                    category: "Éducation",
                    format: "audio",
                    author: "Safiatou Diallo",
                    duration: "15 min",
                    mediaUrl: "#"
                },
                {
                    title: "Vidéo : C'est quoi les violences faites aux femmes ?",
                    excerpt: "1 jour, 1 question : Une explication simple et claire pour tous.",
                    content: "Cette vidéo courte et animée explique les mécanismes des violences faites aux femmes. <br><br>Elle rappelle que la loi interdit ces actes et que le respect est la base de toute relation humaine. Une ressource indispensable pour comprendre et sensibiliser son entourage.",
                    category: "Éducation",
                    format: "video",
                    author: "1 jour, 1 question",
                    duration: "2 min",
                    mediaUrl: "https://www.youtube.com/embed/nKwVOTntlVc"
                },
                {
                    title: "Vidéo : Comprendre le Consentement",
                    excerpt: "Le consentement expliqué simplement.",
                    content: "Cette vidéo pédagogique aborde la notion de consentement avec des exemples clairs et accessibles. <br><br>Essentiel à voir et à partager pour mieux comprendre ses droits et respecter ceux des autres.",
                    category: "Éducation",
                    format: "video",
                    author: "SAFEE Éducation",
                    duration: "3 min",
                    mediaUrl: "https://www.youtube.com/embed/nKwVOTntlVc"
                },
                {
                    title: "Témoignage Vidéo : Sortir du silence",
                    excerpt: "Récit d'un parcours de sortie de violence.",
                    content: "Découvrez cette vidéo de sensibilisation qui illustre la mobilisation collective contre les violences et l'importance de l'orientation adaptée. <br><br>Ce contenu aide à identifier les signes de l'emprise et donne de l'espoir sur la possibilité de reconstruction. <br><br>Source : Gouvernement FR (#NeRienLaisserPasser).",
                    category: "Témoignage",
                    format: "video",
                    author: "Gouvernement FR",
                    duration: "2 min",
                    mediaUrl: "https://www.youtube.com/embed/R0_q8fJ_eQY"
                },
                {
                    title: "Mini-Cours : Mes Droits Fondamentaux",
                    excerpt: "Module 1 : Connaître la loi. Apprenez les bases juridiques pour vous défendre.",
                    content: "Ce cours est essentiel pour toutes les femmes. Il couvre : <br><strong>Module 1 : La Constitution</strong> <br>L'égalité homme-femme est inscrite dans la loi fondamentale. <br><br><strong>Module 2 : Le Code Pénal</strong> <br>Les sanctions prévues pour les violences physiques et morales. <br><br><strong>Module 3 : Les Recours</strong> <br>Comment porter plainte et se faire accompagner par une ONG.",
                    category: "Droit",
                    format: "course",
                    author: "Cabinet Diallo",
                    duration: "3 Modules"
                }
            ];
            await Post.insertMany(seedData);
            posts = await Post.find().sort({ createdAt: -1 });
        }

        res.json(posts);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Erreur serveur" });
    }
});

module.exports = router;
