const mongoose = require('mongoose');

const PostSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    excerpt: { // Court résumé pour la carte
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    },
    category: {
        type: String,
        enum: ['Droit', 'Santé', 'Témoignage', 'Éducation'],
        required: true
    },
    format: {
        type: String,
        enum: ['article', 'video', 'audio', 'course'],
        default: 'article'
    },
    mediaUrl: String,
    duration: String,
    author: {
        type: String,
        default: 'Équipe SAFEE'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Post', PostSchema);
