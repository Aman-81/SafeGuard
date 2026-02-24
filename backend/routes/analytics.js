/**
 * Analytics API Routes
 * Endpoints for trend analytics and reporting
 */

const express = require('express');
const router = express.Router();
const analyticsEngine = require('../services/analyticsEngine');

/**
 * GET /api/analytics
 * Get comprehensive analytics data
 */
router.get('/', (req, res) => {
    try {
        const { period = 'day', count = 30 } = req.query;

        const dashboardStats = analyticsEngine.getDashboardStats();
        const timeSeries = analyticsEngine.getTimeSeries(period, parseInt(count));
        const languageDistribution = analyticsEngine.getLanguageDistribution();
        const categoryBreakdown = analyticsEngine.getCategoryBreakdown();
        const culturalPatterns = analyticsEngine.getCulturalPatterns();
        const topKeywords = analyticsEngine.getTopKeywords(10);

        res.json({
            success: true,
            dashboardStats,
            timeSeries,
            languageDistribution,
            categoryBreakdown,
            culturalPatterns,
            topKeywords
        });

    } catch (error) {
        console.error('Error in /analytics:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error'
        });
    }
});

/**
 * GET /api/analytics/dashboard
 * Get dashboard statistics only
 */
router.get('/dashboard', (req, res) => {
    try {
        const stats = analyticsEngine.getDashboardStats();
        res.json({
            success: true,
            statistics: stats
        });
    } catch (error) {
        console.error('Error in /analytics/dashboard:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error'
        });
    }
});

/**
 * GET /api/analytics/trends
 * Get time series trends
 */
router.get('/trends', (req, res) => {
    try {
        const { period = 'day', count = 30 } = req.query;
        const timeSeries = analyticsEngine.getTimeSeries(period, parseInt(count));

        res.json({
            success: true,
            period,
            count: parseInt(count),
            data: timeSeries
        });
    } catch (error) {
        console.error('Error in /analytics/trends:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error'
        });
    }
});

/**
 * GET /api/analytics/languages
 * Get language distribution
 */
router.get('/languages', (req, res) => {
    try {
        const distribution = analyticsEngine.getLanguageDistribution();
        res.json({
            success: true,
            languages: distribution
        });
    } catch (error) {
        console.error('Error in /analytics/languages:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error'
        });
    }
});

/**
 * GET /api/analytics/categories
 * Get category breakdown
 */
router.get('/categories', (req, res) => {
    try {
        const breakdown = analyticsEngine.getCategoryBreakdown();
        res.json({
            success: true,
            categories: breakdown
        });
    } catch (error) {
        console.error('Error in /analytics/categories:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error'
        });
    }
});

/**
 * GET /api/analytics/cultural-patterns
 * Get cultural pattern frequency
 */
router.get('/cultural-patterns', (req, res) => {
    try {
        const patterns = analyticsEngine.getCulturalPatterns();
        res.json({
            success: true,
            patterns: patterns
        });
    } catch (error) {
        console.error('Error in /analytics/cultural-patterns:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error'
        });
    }
});

/**
 * GET /api/analytics/keywords
 * Get top keywords
 */
router.get('/keywords', (req, res) => {
    try {
        const { limit = 10 } = req.query;
        const keywords = analyticsEngine.getTopKeywords(parseInt(limit));

        res.json({
            success: true,
            keywords: keywords
        });
    } catch (error) {
        console.error('Error in /analytics/keywords:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error'
        });
    }
});

/**
 * GET /api/analytics/export
 * Export full analytics report
 */
router.get('/export', (req, res) => {
    try {
        const { type = 'full' } = req.query;
        const report = analyticsEngine.exportReport(type);

        // Set headers for download
        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Content-Disposition', `attachment; filename=analytics-report-${Date.now()}.json`);

        res.json(report);

    } catch (error) {
        console.error('Error in /analytics/export:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error'
        });
    }
});

module.exports = router;
