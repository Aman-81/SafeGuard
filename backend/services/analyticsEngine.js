/**
 * Analytics Engine
 * Generates insights and statistics from harassment detection data
 */

const fs = require('fs');
const path = require('path');

class AnalyticsEngine {
    constructor() {
        this.reportsPath = path.join(__dirname, '../data/reports.json');
        this.anonymousReportsPath = path.join(__dirname, '../data/anonymous_reports.json');
        this.messagesPath = path.join(__dirname, '../data/messages.json');
    }

    /**
     * Load all data sources
     * @returns {Object} Combined data
     */
    loadAllData() {
        const reports = this.loadJSON(this.reportsPath) || [];
        const anonymousReports = this.loadJSON(this.anonymousReportsPath) || [];
        const messages = this.loadJSON(this.messagesPath) || [];

        return {
            reports,
            anonymousReports,
            messages
        };
    }

    /**
     * Load JSON file
     * @param {string} filePath - File path
     * @returns {any} Parsed JSON or null
     */
    loadJSON(filePath) {
        try {
            if (fs.existsSync(filePath)) {
                const data = fs.readFileSync(filePath, 'utf8');
                return JSON.parse(data);
            }
        } catch (error) {
            console.error(`Error loading ${filePath}:`, error);
        }
        return null;
    }

    /**
     * Get time series data for trends
     * @param {string} period - 'day', 'week', or 'month'
     * @param {number} count - Number of periods to include
     * @returns {Array} Time series data
     */
    getTimeSeries(period = 'day', count = 30) {
        const data = this.loadAllData();
        const allIncidents = [
            ...data.reports.map(r => ({ ...r, source: 'monitored' })),
            ...data.anonymousReports.map(r => ({ ...r, source: 'anonymous' }))
        ];

        // Generate time buckets
        const now = new Date();
        const buckets = [];

        for (let i = count - 1; i >= 0; i--) {
            const date = new Date(now);
            if (period === 'day') {
                date.setDate(date.getDate() - i);
            } else if (period === 'week') {
                date.setDate(date.getDate() - (i * 7));
            } else if (period === 'month') {
                date.setMonth(date.getMonth() - i);
            }

            buckets.push({
                date: date.toISOString().split('T')[0],
                count: 0,
                severity: 0,
                critical: 0,
                high: 0,
                medium: 0,
                low: 0
            });
        }

        // Fill buckets with data
        allIncidents.forEach(incident => {
            const incidentDate = new Date(incident.timestamp || incident.createdAt);
            const dateStr = incidentDate.toISOString().split('T')[0];

            const bucket = buckets.find(b => b.date === dateStr);
            if (bucket) {
                bucket.count++;
                bucket.severity += incident.severity || incident.finalSeverity || 0;

                const priority = incident.priority || this.calculatePriority(incident.severity || incident.finalSeverity || 0);
                bucket[priority]++;
            }
        });

        // Calculate average severity
        buckets.forEach(bucket => {
            if (bucket.count > 0) {
                bucket.averageSeverity = (bucket.severity / bucket.count).toFixed(2);
            } else {
                bucket.averageSeverity = 0;
            }
        });

        return buckets;
    }

    /**
     * Get language distribution
     * @returns {Object} Language statistics
     */
    getLanguageDistribution() {
        const data = this.loadAllData();
        const distribution = {};

        // Process messages
        data.messages.forEach(msg => {
            if (msg.analysis && msg.analysis.detectedLanguage) {
                const lang = msg.analysis.detectedLanguage.code || 'eng';
                const langName = msg.analysis.detectedLanguage.name || 'English';

                if (!distribution[lang]) {
                    distribution[lang] = {
                        code: lang,
                        name: langName,
                        count: 0,
                        flaggedCount: 0,
                        totalSeverity: 0
                    };
                }

                distribution[lang].count++;
                if (msg.analysis.isFlagged) {
                    distribution[lang].flaggedCount++;
                    distribution[lang].totalSeverity += msg.analysis.severity || 0;
                }
            }
        });

        // Process anonymous reports
        data.anonymousReports.forEach(report => {
            if (report.language) {
                const lang = report.language.code || 'eng';
                const langName = report.language.name || 'English';

                if (!distribution[lang]) {
                    distribution[lang] = {
                        code: lang,
                        name: langName,
                        count: 0,
                        flaggedCount: 0,
                        totalSeverity: 0
                    };
                }

                distribution[lang].count++;
                distribution[lang].flaggedCount++;
                distribution[lang].totalSeverity += report.finalSeverity || 0;
            }
        });

        // Calculate averages
        Object.values(distribution).forEach(lang => {
            lang.averageSeverity = lang.flaggedCount > 0
                ? (lang.totalSeverity / lang.flaggedCount).toFixed(2)
                : 0;
            lang.flagRate = lang.count > 0
                ? ((lang.flaggedCount / lang.count) * 100).toFixed(1)
                : 0;
        });

        return distribution;
    }

    /**
     * Get category breakdown
     * @returns {Object} Category statistics
     */
    getCategoryBreakdown() {
        const data = this.loadAllData();
        const categories = {
            profanity: { count: 0, totalSeverity: 0 },
            threats: { count: 0, totalSeverity: 0 },
            harassment: { count: 0, totalSeverity: 0 },
            cyberbullying: { count: 0, totalSeverity: 0 },
            exclusion: { count: 0, totalSeverity: 0 },
            discrimination: { count: 0, totalSeverity: 0 },
            other: { count: 0, totalSeverity: 0 }
        };

        // Process messages
        data.messages.forEach(msg => {
            if (msg.analysis && msg.analysis.detectedPatterns) {
                msg.analysis.detectedPatterns.forEach(pattern => {
                    const type = pattern.type || 'other';
                    if (categories[type]) {
                        categories[type].count++;
                        categories[type].totalSeverity += pattern.severity || 0;
                    }
                });
            }
        });

        // Process anonymous reports
        data.anonymousReports.forEach(report => {
            const category = report.category || 'other';
            if (categories[category]) {
                categories[category].count++;
                categories[category].totalSeverity += report.finalSeverity || 0;
            }
        });

        // Calculate averages
        Object.keys(categories).forEach(key => {
            const cat = categories[key];
            cat.averageSeverity = cat.count > 0
                ? (cat.totalSeverity / cat.count).toFixed(2)
                : 0;
        });

        return categories;
    }

    /**
     * Get cultural pattern frequency
     * @returns {Array} Cultural patterns with counts
     */
    getCulturalPatterns() {
        const data = this.loadAllData();
        const patterns = {};

        // Process all incidents
        const allIncidents = [
            ...data.messages.filter(m => m.analysis && m.analysis.culturalContext),
            ...data.anonymousReports.filter(r => r.analysis && r.analysis.culturalContext)
        ];

        allIncidents.forEach(incident => {
            const contexts = incident.analysis.culturalContext || [];
            contexts.forEach(ctx => {
                const type = ctx.type;
                if (!patterns[type]) {
                    patterns[type] = {
                        type: type,
                        description: ctx.description,
                        count: 0,
                        severity: ctx.severity || 9
                    };
                }
                patterns[type].count++;
            });
        });

        // Convert to array and sort by count
        return Object.values(patterns).sort((a, b) => b.count - a.count);
    }

    /**
     * Get top keywords (anonymized)
     * @param {number} limit - Number of keywords to return
     * @returns {Array} Top keywords
     */
    getTopKeywords(limit = 10) {
        const data = this.loadAllData();
        const keywords = {};

        // Process messages
        data.messages.forEach(msg => {
            if (msg.analysis && msg.analysis.detectedPatterns) {
                msg.analysis.detectedPatterns.forEach(pattern => {
                    const match = pattern.match || pattern.romanization || 'unknown';
                    if (!keywords[match]) {
                        keywords[match] = {
                            keyword: match,
                            translation: pattern.translation || '',
                            count: 0,
                            totalSeverity: 0,
                            type: pattern.type
                        };
                    }
                    keywords[match].count++;
                    keywords[match].totalSeverity += pattern.severity || 0;
                });
            }
        });

        // Convert to array and sort
        const sorted = Object.values(keywords)
            .sort((a, b) => b.count - a.count)
            .slice(0, limit);

        // Calculate average severity
        sorted.forEach(kw => {
            kw.averageSeverity = (kw.totalSeverity / kw.count).toFixed(2);
        });

        return sorted;
    }

    /**
     * Get comprehensive dashboard statistics
     * @returns {Object} Dashboard stats
     */
    getDashboardStats() {
        const data = this.loadAllData();

        const totalMessages = data.messages.length;
        const flaggedMessages = data.messages.filter(m => m.analysis && m.analysis.isFlagged).length;
        const anonymousReports = data.anonymousReports.length;
        const totalIncidents = flaggedMessages + anonymousReports;

        const pendingReports = data.anonymousReports.filter(r => r.status === 'pending').length;
        const criticalIncidents = [
            ...data.messages.filter(m => m.analysis && m.analysis.severity >= 9),
            ...data.anonymousReports.filter(r => r.finalSeverity >= 9)
        ].length;

        // Calculate average severity
        const allSeverities = [
            ...data.messages.filter(m => m.analysis && m.analysis.isFlagged).map(m => m.analysis.severity),
            ...data.anonymousReports.map(r => r.finalSeverity)
        ];
        const averageSeverity = allSeverities.length > 0
            ? (allSeverities.reduce((sum, s) => sum + s, 0) / allSeverities.length).toFixed(2)
            : 0;

        return {
            totalMessages,
            flaggedMessages,
            anonymousReports,
            totalIncidents,
            pendingReports,
            criticalIncidents,
            averageSeverity,
            flagRate: totalMessages > 0 ? ((flaggedMessages / totalMessages) * 100).toFixed(1) : 0
        };
    }

    /**
     * Calculate priority from severity
     * @param {number} severity - Severity score
     * @returns {string} Priority level
     */
    calculatePriority(severity) {
        if (severity >= 9) return 'critical';
        if (severity >= 7) return 'high';
        if (severity >= 5) return 'medium';
        return 'low';
    }

    /**
     * Export report as JSON
     * @param {string} type - Report type
     * @returns {Object} Report data
     */
    exportReport(type = 'full') {
        const report = {
            generatedAt: new Date().toISOString(),
            type: type,
            dashboardStats: this.getDashboardStats(),
            timeSeries: this.getTimeSeries('day', 30),
            languageDistribution: this.getLanguageDistribution(),
            categoryBreakdown: this.getCategoryBreakdown(),
            culturalPatterns: this.getCulturalPatterns(),
            topKeywords: this.getTopKeywords(20)
        };

        return report;
    }
}

module.exports = new AnalyticsEngine();
