const mongoose = require('mongoose');

const ReportSchema = new mongoose.Schema({
    type: {
        type: String,
        required: true,
        enum: ['Violences Physiques', 'Violences Sexuelles', 'Violences Psychologiques', 'Mariage Forcé', 'Harcèlement', 'Autre']
    },
    description: {
        type: String,
        required: true
    },
    isAnonymous: {
        type: Boolean,
        default: true
    },
    contactInfo: { // Optional, only if not anonymous
        name: String,
        phone: String
    },
    location: {
        type: String, // Pour l'instant texte simple, plus tard coordonnées GPS
        default: 'Non spécifié'
    },
    status: {
        type: String,
        enum: ['Nouveau', 'En cours', 'Traité'],
        default: 'Nouveau'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Report', ReportSchema);
