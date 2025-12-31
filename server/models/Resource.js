const mongoose = require('mongoose');

const ResourceSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    type: {
        type: String,
        enum: ['ONG', 'Médecin', 'Avocat', 'Police', 'Assistance Sociale'],
        required: true
    },
    description: String,
    address: String,
    phone: String,
    coordinates: {
        lat: Number,
        lng: Number
    },
    isVerified: {
        type: Boolean,
        default: true
    }
});

module.exports = mongoose.model('Resource', ResourceSchema);
