/**
 * Incident Manager Service
 * Manages incident lifecycle, aggregation, and action tracking
 */

class IncidentManager {
    constructor() {
        this.incidents = [];
    }

    /**
     * Create incident from report and alert
     */
    createIncident(report, alert, analysis) {
        const incident = {
            id: `INC-${Date.now()}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
            reportId: report.reportId,
            alertId: alert.id,
            timestamp: new Date().toISOString(),

            // Core data
            severity: analysis.severity,
            type: analysis.incidentType,
            language: analysis.detectedLanguage || 'English',
            isMultilingual: analysis.isMultilingual || false,

            // Evidence
            evidence: {
                messages: report.evidence.messages || [],
                images: report.evidence.images || []
            },

            // Detection details
            detectedPatterns: analysis.detectedPatterns || [],
            culturalContext: analysis.culturalContext || null,
            confidence: analysis.confidence,

            // Participants
            aggressor: report.aggressor,
            victim: report.victim,

            // Status tracking
            status: 'new', // new, reviewed, escalated, resolved
            actionHistory: [],

            // Metadata
            platform: report.platform,
            channel: report.evidence.messages[0]?.channel || 'unknown'
        };

        this.incidents.push(incident);
        return incident;
    }

    /**
     * Get all incidents with optional filtering
     */
    getIncidents(filters = {}) {
        let filtered = [...this.incidents];

        // Filter by severity
        if (filters.severity) {
            const severityRanges = {
                'critical': [8, 10],
                'high': [5, 7],
                'medium': [3, 4],
                'low': [1, 2]
            };
            const [min, max] = severityRanges[filters.severity.toLowerCase()] || [0, 10];
            filtered = filtered.filter(i => i.severity >= min && i.severity <= max);
        }

        // Filter by type
        if (filters.type) {
            filtered = filtered.filter(i =>
                i.type.toLowerCase() === filters.type.toLowerCase()
            );
        }

        // Filter by status
        if (filters.status) {
            filtered = filtered.filter(i => i.status === filters.status.toLowerCase());
        }

        // Filter by language
        if (filters.language) {
            filtered = filtered.filter(i => i.language === filters.language);
        }

        // Filter by date range
        if (filters.startDate) {
            filtered = filtered.filter(i =>
                new Date(i.timestamp) >= new Date(filters.startDate)
            );
        }
        if (filters.endDate) {
            filtered = filtered.filter(i =>
                new Date(i.timestamp) <= new Date(filters.endDate)
            );
        }

        // Sort by timestamp (newest first)
        filtered.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

        return filtered;
    }

    /**
     * Get incident by ID
     */
    getIncidentById(incidentId) {
        return this.incidents.find(i => i.id === incidentId);
    }

    /**
     * Update incident status and add action
     */
    updateIncidentStatus(incidentId, action, userId = 'counselor-1', notes = '') {
        const incident = this.getIncidentById(incidentId);
        if (!incident) return null;

        const actionEntry = {
            action, // 'reviewed', 'escalated', 'resolved'
            userId,
            timestamp: new Date().toISOString(),
            notes
        };

        incident.actionHistory.push(actionEntry);
        incident.status = action;
        incident.lastUpdated = new Date().toISOString();

        return incident;
    }

    /**
     * Get dashboard statistics
     */
    getDashboardStats() {
        const now = new Date();
        const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());

        return {
            totalIncidents: this.incidents.length,
            criticalAlerts: this.incidents.filter(i =>
                i.severity >= 8 && i.status !== 'resolved'
            ).length,
            todaysFlagged: this.incidents.filter(i =>
                new Date(i.timestamp) >= todayStart
            ).length,
            severityDistribution: {
                critical: this.incidents.filter(i => i.severity >= 8).length,
                high: this.incidents.filter(i => i.severity >= 5 && i.severity < 8).length,
                medium: this.incidents.filter(i => i.severity >= 3 && i.severity < 5).length,
                low: this.incidents.filter(i => i.severity < 3).length
            },
            statusDistribution: {
                new: this.incidents.filter(i => i.status === 'new').length,
                reviewed: this.incidents.filter(i => i.status === 'reviewed').length,
                escalated: this.incidents.filter(i => i.status === 'escalated').length,
                resolved: this.incidents.filter(i => i.status === 'resolved').length
            },
            typeDistribution: this.getTypeDistribution(),
            languageDistribution: this.getLanguageDistribution()
        };
    }

    /**
     * Get type distribution
     */
    getTypeDistribution() {
        const types = {};
        this.incidents.forEach(i => {
            types[i.type] = (types[i.type] || 0) + 1;
        });
        return types;
    }

    /**
     * Get language distribution
     */
    getLanguageDistribution() {
        const languages = {};
        this.incidents.forEach(i => {
            languages[i.language] = (languages[i.language] || 0) + 1;
        });
        return languages;
    }

    /**
     * Get recommended action based on severity
     */
    getRecommendedAction(severity) {
        if (severity >= 9) {
            return {
                priority: 'URGENT',
                action: 'Immediate intervention required. Contact student, parents, and school administration immediately.',
                timeline: 'Within 1 hour'
            };
        } else if (severity >= 7) {
            return {
                priority: 'HIGH',
                action: 'Schedule counseling session and notify parents within 24 hours.',
                timeline: 'Within 24 hours'
            };
        } else if (severity >= 5) {
            return {
                priority: 'MEDIUM',
                action: 'Monitor for escalation. Schedule follow-up conversation with student.',
                timeline: 'Within 3 days'
            };
        } else {
            return {
                priority: 'LOW',
                action: 'Document incident. Continue monitoring student interactions.',
                timeline: 'Within 1 week'
            };
        }
    }

    /**
     * Get recent critical incidents
     */
    getRecentCritical(limit = 5) {
        return this.incidents
            .filter(i => i.severity >= 8 && i.status !== 'resolved')
            .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
            .slice(0, limit);
    }

    /**
     * Clear all incidents (for testing)
     */
    clearIncidents() {
        this.incidents = [];
    }
}

module.exports = new IncidentManager();
