const express = require('express');
const router = express.Router();
const Report = require('../models/Report');

// @route   GET api/stats/public
// @desc    Get anonymized impact statistics
// @access  Public
router.get('/public', async (req, res) => {
    try {
        const reports = await Report.find();

        // Total Reports
        const totalReports = reports.length;

        // Count by Type
        const byType = reports.reduce((acc, report) => {
            acc[report.type] = (acc[report.type] || 0) + 1;
            return acc;
        }, {});

        // Count by Status
        const byStatus = reports.reduce((acc, report) => {
            acc[report.status] = (acc[report.status] || 0) + 1;
            return acc;
        }, {});

        // Treated Cases (Performance Indicator)
        const treatedCount = reports.filter(r => r.status === 'Traité').length;
        const performanceRate = totalReports > 0 ? Math.round((treatedCount / totalReports) * 100) : 0;

        res.json({
            totalReports,
            byType,
            byStatus,
            performanceRate,
            lastUpdate: new Date().toISOString()
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
