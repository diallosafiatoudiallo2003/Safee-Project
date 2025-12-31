const express = require('express');
const router = express.Router();
const Report = require('../models/Report');
const { protect, restrictTo } = require('../middleware/auth');

// @route   GET /api/reports
// @desc    Get all reports (Signalements)
// @access  Private (Admin only)
router.get('/', protect, restrictTo('admin', 'manager'), async (req, res) => {
    try {
        const reports = await Report.find().sort({ createdAt: -1 });
        res.status(200).json(reports);
    } catch (err) {
        res.status(500).json({ message: 'Erreur lors de la récupération des signalements.' });
    }
});

// @route   POST /api/reports
// @desc    Create a new report (Signalement)
// @access  Public
router.post('/', async (req, res) => {
    try {
        const { type, description, isAnonymous, contactInfo, location } = req.body;

        // Simple validation
        if (!type || !description) {
            return res.status(400).json({ message: 'Le type de violence et la description sont obligatoires.' });
        }

        const newReport = new Report({
            type,
            description,
            isAnonymous,
            contactInfo: isAnonymous ? {} : contactInfo,
            location
        });

        const savedReport = await newReport.save();

        // Simulate generation of a tracking code (could be improved)
        const trackingCode = savedReport._id.toString().slice(-6).toUpperCase();

        res.status(201).json({
            success: true,
            message: 'Signalement enregistré avec succès.',
            trackingCode: trackingCode,
            reportId: savedReport._id
        });

    } catch (err) {
        console.error('Error saving report:', err);
        res.status(500).json({ message: 'Erreur serveur lors de l\'enregistrement.' });
    }
});

module.exports = router;
