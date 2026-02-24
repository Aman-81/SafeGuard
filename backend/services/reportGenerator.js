const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

class ReportGenerator {
    constructor() {
        // Load report template
        const templatePath = path.join(__dirname, '../data/reportTemplate.json');
        this.template = JSON.parse(fs.readFileSync(templatePath, 'utf8'));
    }

    /**
     * Generate a standardized report from incident data
     * @param {Object} incidentData - Data about the incident
     * @returns {Object} Generated report
     */
    generateReport(incidentData) {
        const report = JSON.parse(JSON.stringify(this.template)); // Deep copy

        // Generate unique report ID
        report.reportId = `RPT-${Date.now()}-${uuidv4().substring(0, 8)}`;
        report.timestamp = new Date().toISOString();

        // Set incident details
        report.incidentType = incidentData.incidentType || 'unknown';
        report.severity = incidentData.severity || 0;
        report.platform = incidentData.platform || 'unknown';

        // Set participants
        if (incidentData.aggressor) {
            report.participants.aggressor = {
                id: incidentData.aggressor.id || 'unknown',
                name: incidentData.aggressor.name || 'Unknown User',
                role: incidentData.aggressor.role || 'student'
            };
        }

        if (incidentData.victim) {
            report.participants.victim = {
                id: incidentData.victim.id || 'unknown',
                name: incidentData.victim.name || 'Unknown User',
                role: incidentData.victim.role || 'student'
            };
        }

        // Collect evidence
        report.evidence.messages = incidentData.messages || [];
        report.evidence.images = incidentData.images || [];
        report.evidence.context = incidentData.context || this.generateContext(incidentData);

        // Set analysis results
        report.analysis.detectedPatterns = incidentData.detectedPatterns || [];
        report.analysis.sentimentScore = incidentData.sentimentScore || 0;
        report.analysis.confidenceLevel = incidentData.confidence || 0;

        // Generate recommendations
        report.recommendations = this.generateRecommendations(report);

        // Set follow-up requirements
        report.followUp = this.determineFollowUp(report);

        return report;
    }

    /**
     * Generate contextual information about the incident
     * @param {Object} incidentData - Incident data
     * @returns {string} Context description
     */
    generateContext(incidentData) {
        const parts = [];

        if (incidentData.messages && incidentData.messages.length > 0) {
            parts.push(`Incident involves ${incidentData.messages.length} message(s)`);
        }

        if (incidentData.images && incidentData.images.length > 0) {
            parts.push(`${incidentData.images.length} image(s) flagged`);
        }

        if (incidentData.detectedPatterns && incidentData.detectedPatterns.length > 0) {
            const types = [...new Set(incidentData.detectedPatterns.map(p => p.type))];
            parts.push(`Detected: ${types.join(', ')}`);
        }

        return parts.join('. ') || 'Automated detection triggered';
    }

    /**
     * Generate recommendations based on severity and incident type
     * @param {Object} report - The report object
     * @returns {Array} Array of recommendations
     */
    generateRecommendations(report) {
        const recommendations = [];
        const severity = report.severity;
        const type = report.incidentType;

        // Critical severity (8-10)
        if (severity >= 8) {
            recommendations.push('IMMEDIATE ACTION REQUIRED: Contact school administration and parents immediately');
            recommendations.push('Consider involving school resource officer or local authorities');
            recommendations.push('Implement safety plan for victim');
            recommendations.push('Separate students if necessary');
        }
        // High severity (5-7)
        else if (severity >= 5) {
            recommendations.push('Schedule immediate meeting with both students separately');
            recommendations.push('Contact parents/guardians of both students');
            recommendations.push('Document all interactions and follow-up actions');
            recommendations.push('Monitor situation closely for escalation');
        }
        // Medium severity (3-4)
        else if (severity >= 3) {
            recommendations.push('Schedule counseling session with involved students');
            recommendations.push('Consider restorative justice approach');
            recommendations.push('Educate on digital citizenship and online behavior');
        }
        // Low severity (1-2)
        else {
            recommendations.push('Monitor situation for patterns or escalation');
            recommendations.push('Consider classroom discussion on respectful communication');
        }

        // Type-specific recommendations
        if (type === 'threat') {
            recommendations.push('Assess credibility and immediacy of threat');
            recommendations.push('Ensure victim safety is prioritized');
        } else if (type === 'cyberbullying') {
            recommendations.push('Review school cyberbullying policy with students');
            recommendations.push('Consider peer mediation if appropriate');
        } else if (type === 'exclusion') {
            recommendations.push('Facilitate inclusive activities and discussions');
            recommendations.push('Work on building empathy and social skills');
        }

        return recommendations;
    }

    /**
     * Determine follow-up requirements
     * @param {Object} report - The report object
     * @returns {Object} Follow-up object
     */
    determineFollowUp(report) {
        const severity = report.severity;
        const followUp = {
            required: severity >= 3,
            dueDate: '',
            actions: []
        };

        if (severity >= 8) {
            // Critical - follow up within 24 hours
            const dueDate = new Date();
            dueDate.setHours(dueDate.getHours() + 24);
            followUp.dueDate = dueDate.toISOString();
            followUp.actions = [
                'Verify safety measures implemented',
                'Confirm parent/guardian contact',
                'Document administrative actions taken'
            ];
        } else if (severity >= 5) {
            // High - follow up within 3 days
            const dueDate = new Date();
            dueDate.setDate(dueDate.getDate() + 3);
            followUp.dueDate = dueDate.toISOString();
            followUp.actions = [
                'Check in with victim',
                'Monitor for additional incidents',
                'Confirm counseling sessions scheduled'
            ];
        } else if (severity >= 3) {
            // Medium - follow up within 1 week
            const dueDate = new Date();
            dueDate.setDate(dueDate.getDate() + 7);
            followUp.dueDate = dueDate.toISOString();
            followUp.actions = [
                'Review progress with students',
                'Assess if additional intervention needed'
            ];
        }

        return followUp;
    }

    /**
     * Generate a summary report for multiple incidents
     * @param {Array} reports - Array of report objects
     * @returns {Object} Summary report
     */
    generateSummaryReport(reports) {
        return {
            generatedAt: new Date().toISOString(),
            totalIncidents: reports.length,
            severityDistribution: this.calculateSeverityDistribution(reports),
            typeDistribution: this.calculateTypeDistribution(reports),
            topAggressors: this.identifyTopAggressors(reports),
            trends: this.analyzeTrends(reports)
        };
    }

    calculateSeverityDistribution(reports) {
        return reports.reduce((acc, report) => {
            const level = report.severity >= 8 ? 'critical' :
                report.severity >= 5 ? 'high' :
                    report.severity >= 3 ? 'medium' : 'low';
            acc[level] = (acc[level] || 0) + 1;
            return acc;
        }, {});
    }

    calculateTypeDistribution(reports) {
        return reports.reduce((acc, report) => {
            acc[report.incidentType] = (acc[report.incidentType] || 0) + 1;
            return acc;
        }, {});
    }

    identifyTopAggressors(reports, limit = 5) {
        const aggressorCounts = reports.reduce((acc, report) => {
            const id = report.participants.aggressor.id;
            if (id && id !== 'unknown') {
                acc[id] = (acc[id] || 0) + 1;
            }
            return acc;
        }, {});

        return Object.entries(aggressorCounts)
            .sort((a, b) => b[1] - a[1])
            .slice(0, limit)
            .map(([id, count]) => ({ id, incidentCount: count }));
    }

    analyzeTrends(reports) {
        // Simple trend analysis - could be expanded
        const last7Days = reports.filter(r => {
            const reportDate = new Date(r.timestamp);
            const weekAgo = new Date();
            weekAgo.setDate(weekAgo.getDate() - 7);
            return reportDate >= weekAgo;
        });

        return {
            last7Days: last7Days.length,
            averageSeverity: reports.reduce((sum, r) => sum + r.severity, 0) / reports.length || 0
        };
    }
}

// Need to install uuid package
const { execSync } = require('child_process');
try {
    require.resolve('uuid');
} catch (e) {
    console.log('Installing uuid package...');
    execSync('npm install uuid', { cwd: path.join(__dirname, '..'), stdio: 'inherit' });
}

module.exports = new ReportGenerator();
