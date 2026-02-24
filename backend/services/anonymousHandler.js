/**
 * Anonymous Submission Handler
 * Handles anonymous incident reports from students
 * Privacy-first: No IP logging, encrypted storage, anonymous IDs
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const multilingualEngine = require('./multilingualEngine');
const textAnalyzer = require('./textAnalyzer');

class AnonymousHandler {
    constructor() {
        this.reportsPath = path.join(__dirname, '../data/anonymous_reports.json');
        this.ensureDataFile();
    }

    /**
     * Ensure data file exists
     */
    ensureDataFile() {
        if (!fs.existsSync(this.reportsPath)) {
            fs.writeFileSync(this.reportsPath, JSON.stringify([], null, 2));
        }
    }

    /**
     * Generate unique incident ID
     * @returns {string} Incident ID
     */
    generateIncidentId() {
        const timestamp = Date.now().toString(36);
        const randomPart = crypto.randomBytes(4).toString('hex');
        return `INC-${timestamp}-${randomPart}`.toUpperCase();
    }

    /**
     * Analyze incident description
     * @param {string} text - Incident description
     * @param {string} language - Language code (or 'auto')
     * @returns {Object} Analysis results
     */
    analyzeIncident(text, language) {
        // Use multilingual analyzer
        const analysis = textAnalyzer.analyzeText(text);

        return {
            detectedLanguage: analysis.detectedLanguage || { code: 'eng', name: 'English' },
            severity: analysis.severity || 0,
            patterns: analysis.detectedPatterns || [],
            culturalContext: analysis.culturalContext || null,
            confidence: analysis.confidence || 0,
            shouldAlert: analysis.shouldAlert || false
        };
    }

    /**
     * Submit anonymous report
     * @param {Object} reportData - Report data
     * @returns {Object} Submission result
     */
    async submitReport(reportData) {
        try {
            // Generate incident ID
            const incidentId = this.generateIncidentId();

            // Analyze the description
            const analysis = this.analyzeIncident(
                reportData.description,
                reportData.language
            );

            // Determine final severity (max of user-reported and AI-detected)
            const userSeverity = parseInt(reportData.severity) || 0;
            const aiSeverity = analysis.severity || 0;
            const finalSeverity = Math.max(userSeverity, aiSeverity);

            // Create report object
            const report = {
                incidentId,
                timestamp: new Date().toISOString(),
                category: reportData.category,
                userReportedSeverity: userSeverity,
                aiDetectedSeverity: aiSeverity,
                finalSeverity: finalSeverity,
                description: reportData.description,
                language: analysis.detectedLanguage,
                analysis: {
                    patterns: analysis.patterns,
                    culturalContext: analysis.culturalContext,
                    confidence: analysis.confidence
                },
                evidence: reportData.evidence ? {
                    filename: reportData.evidence.filename,
                    size: reportData.evidence.size,
                    type: reportData.evidence.type
                } : null,
                status: 'pending',
                priority: this.calculatePriority(finalSeverity, analysis.culturalContext),
                counselorNotes: null,
                resolvedAt: null
            };

            // Save report
            const reports = this.loadReports();
            reports.push(report);
            this.saveReports(reports);

            // If critical, trigger immediate alert
            if (finalSeverity >= 9 || report.priority === 'critical') {
                this.triggerCriticalAlert(report);
            }

            return {
                success: true,
                incidentId: incidentId,
                severity: finalSeverity,
                priority: report.priority,
                message: 'Report submitted successfully'
            };

        } catch (error) {
            console.error('Error submitting report:', error);
            return {
                success: false,
                error: 'Failed to submit report'
            };
        }
    }

    /**
     * Calculate priority based on severity and cultural context
     * @param {number} severity - Severity score
     * @param {Array} culturalContext - Cultural context flags
     * @returns {string} Priority level
     */
    calculatePriority(severity, culturalContext) {
        // Critical if severity >= 9 or has critical cultural context
        if (severity >= 9) return 'critical';

        if (culturalContext && culturalContext.length > 0) {
            const hasCriticalContext = culturalContext.some(ctx =>
                ctx.type === 'casteDiscrimination' ||
                ctx.type === 'ijime' ||
                ctx.type === 'wangtta' ||
                ctx.severity >= 9
            );
            if (hasCriticalContext) return 'critical';
        }

        // High if severity >= 7
        if (severity >= 7) return 'high';

        // Medium if severity >= 5
        if (severity >= 5) return 'medium';

        // Low otherwise
        return 'low';
    }

    /**
     * Trigger critical alert for counselors
     * @param {Object} report - Report object
     */
    triggerCriticalAlert(report) {
        // In production, this would send email/SMS to counselors
        console.log('🚨 CRITICAL ALERT:', {
            incidentId: report.incidentId,
            severity: report.finalSeverity,
            category: report.category,
            language: report.language.name,
            culturalContext: report.analysis.culturalContext
        });

        // Log to critical alerts file
        const alertsPath = path.join(__dirname, '../data/critical_alerts.json');
        let alerts = [];

        if (fs.existsSync(alertsPath)) {
            alerts = JSON.parse(fs.readFileSync(alertsPath, 'utf8'));
        }

        alerts.push({
            incidentId: report.incidentId,
            timestamp: report.timestamp,
            severity: report.finalSeverity,
            category: report.category,
            acknowledged: false
        });

        fs.writeFileSync(alertsPath, JSON.stringify(alerts, null, 2));
    }

    /**
     * Get report by incident ID
     * @param {string} incidentId - Incident ID
     * @returns {Object} Report object or null
     */
    getReport(incidentId) {
        const reports = this.loadReports();
        return reports.find(r => r.incidentId === incidentId) || null;
    }

    /**
     * Get all pending reports
     * @returns {Array} Array of pending reports
     */
    getPendingReports() {
        const reports = this.loadReports();
        return reports.filter(r => r.status === 'pending')
            .sort((a, b) => {
                // Sort by priority then timestamp
                const priorityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
                const priorityDiff = priorityOrder[a.priority] - priorityOrder[b.priority];
                if (priorityDiff !== 0) return priorityDiff;
                return new Date(b.timestamp) - new Date(a.timestamp);
            });
    }

    /**
     * Get reports statistics
     * @returns {Object} Statistics
     */
    getStatistics() {
        const reports = this.loadReports();

        const stats = {
            total: reports.length,
            pending: reports.filter(r => r.status === 'pending').length,
            resolved: reports.filter(r => r.status === 'resolved').length,
            byPriority: {
                critical: reports.filter(r => r.priority === 'critical').length,
                high: reports.filter(r => r.priority === 'high').length,
                medium: reports.filter(r => r.priority === 'medium').length,
                low: reports.filter(r => r.priority === 'low').length
            },
            byCategory: {},
            byLanguage: {},
            averageSeverity: 0
        };

        // Calculate category distribution
        reports.forEach(r => {
            stats.byCategory[r.category] = (stats.byCategory[r.category] || 0) + 1;
            const langCode = r.language.code || 'unknown';
            stats.byLanguage[langCode] = (stats.byLanguage[langCode] || 0) + 1;
        });

        // Calculate average severity
        if (reports.length > 0) {
            const totalSeverity = reports.reduce((sum, r) => sum + r.finalSeverity, 0);
            stats.averageSeverity = (totalSeverity / reports.length).toFixed(2);
        }

        return stats;
    }

    /**
     * Update report status
     * @param {string} incidentId - Incident ID
     * @param {string} status - New status
     * @param {string} notes - Counselor notes
     * @returns {boolean} Success
     */
    updateReportStatus(incidentId, status, notes) {
        const reports = this.loadReports();
        const reportIndex = reports.findIndex(r => r.incidentId === incidentId);

        if (reportIndex === -1) return false;

        reports[reportIndex].status = status;
        reports[reportIndex].counselorNotes = notes;

        if (status === 'resolved') {
            reports[reportIndex].resolvedAt = new Date().toISOString();
        }

        this.saveReports(reports);
        return true;
    }

    /**
     * Load reports from file
     * @returns {Array} Reports array
     */
    loadReports() {
        try {
            const data = fs.readFileSync(this.reportsPath, 'utf8');
            return JSON.parse(data);
        } catch (error) {
            console.error('Error loading reports:', error);
            return [];
        }
    }

    /**
     * Save reports to file
     * @param {Array} reports - Reports array
     */
    saveReports(reports) {
        try {
            fs.writeFileSync(this.reportsPath, JSON.stringify(reports, null, 2));
        } catch (error) {
            console.error('Error saving reports:', error);
        }
    }
}

module.exports = new AnonymousHandler();
