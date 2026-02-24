/**
 * Anonymous Submission Routes
 * API endpoints for anonymous student reports
 */

const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const anonymousHandler = require('../services/anonymousHandler');

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, path.join(__dirname, '../uploads/evidence'));
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, 'evidence-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB limit
    },
    fileFilter: function (req, file, cb) {
        // Accept images and PDFs only
        const allowedTypes = /jpeg|jpg|png|gif|pdf/;
        const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = allowedTypes.test(file.mimetype);

        if (mimetype && extname) {
            return cb(null, true);
        } else {
            cb(new Error('Only images and PDF files are allowed'));
        }
    }
});

/**
 * POST /api/anonymous/submit
 * Submit anonymous incident report
 */
router.post('/submit', upload.single('evidence'), async (req, res) => {
    try {
        const { language, category, severity, description } = req.body;

        // Validate required fields
        if (!category || !severity || !description) {
            return res.status(400).json({
                success: false,
                error: 'Missing required fields'
            });
        }

        // Validate description length
        if (description.length < 20) {
            return res.status(400).json({
                success: false,
                error: 'Description must be at least 20 characters'
            });
        }

        // Prepare report data
        const reportData = {
            language: language || 'auto',
            category,
            severity,
            description,
            evidence: req.file ? {
                filename: req.file.filename,
                originalname: req.file.originalname,
                size: req.file.size,
                type: req.file.mimetype,
                path: req.file.path
            } : null
        };

        // Submit report
        const result = await anonymousHandler.submitReport(reportData);

        if (result.success) {
            res.json({
                success: true,
                incidentId: result.incidentId,
                severity: result.severity,
                priority: result.priority,
                message: 'Report submitted successfully'
            });
        } else {
            res.status(500).json({
                success: false,
                error: result.error || 'Failed to submit report'
            });
        }

    } catch (error) {
        console.error('Error in /submit:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error'
        });
    }
});

/**
 * GET /api/anonymous/status/:incidentId
 * Get status of incident report (for students to track)
 */
router.get('/status/:incidentId', (req, res) => {
    try {
        const { incidentId } = req.params;
        const report = anonymousHandler.getReport(incidentId);

        if (!report) {
            return res.status(404).json({
                success: false,
                error: 'Incident not found'
            });
        }

        // Return limited information (privacy-first)
        res.json({
            success: true,
            incidentId: report.incidentId,
            status: report.status,
            priority: report.priority,
            submittedAt: report.timestamp,
            resolvedAt: report.resolvedAt,
            message: report.status === 'pending'
                ? 'Your report is being reviewed by a counselor'
                : 'Your report has been resolved'
        });

    } catch (error) {
        console.error('Error in /status:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error'
        });
    }
});

/**
 * GET /api/anonymous/reports/pending
 * Get all pending reports (for counselors)
 * NOTE: This should be protected with authentication in production
 */
router.get('/reports/pending', (req, res) => {
    try {
        const reports = anonymousHandler.getPendingReports();
        res.json({
            success: true,
            count: reports.length,
            reports: reports
        });
    } catch (error) {
        console.error('Error in /reports/pending:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error'
        });
    }
});

/**
 * GET /api/anonymous/statistics
 * Get statistics about anonymous reports
 */
router.get('/statistics', (req, res) => {
    try {
        const stats = anonymousHandler.getStatistics();
        res.json({
            success: true,
            statistics: stats
        });
    } catch (error) {
        console.error('Error in /statistics:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error'
        });
    }
});

/**
 * PUT /api/anonymous/reports/:incidentId/status
 * Update report status (for counselors)
 * NOTE: This should be protected with authentication in production
 */
router.put('/reports/:incidentId/status', (req, res) => {
    try {
        const { incidentId } = req.params;
        const { status, notes } = req.body;

        if (!status) {
            return res.status(400).json({
                success: false,
                error: 'Status is required'
            });
        }

        const success = anonymousHandler.updateReportStatus(incidentId, status, notes);

        if (success) {
            res.json({
                success: true,
                message: 'Report status updated'
            });
        } else {
            res.status(404).json({
                success: false,
                error: 'Report not found'
            });
        }

    } catch (error) {
        console.error('Error in /reports/:incidentId/status:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error'
        });
    }
});

module.exports = router;
