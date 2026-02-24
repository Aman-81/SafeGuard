const { v4: uuidv4 } = require('uuid');

class AlertSystem {
    constructor() {
        this.subscribers = new Set(); // WebSocket connections
        this.alertHistory = [];
    }

    /**
     * Register a WebSocket connection for real-time alerts
     * @param {WebSocket} ws - WebSocket connection
     */
    subscribe(ws) {
        this.subscribers.add(ws);
        console.log(`New subscriber added. Total subscribers: ${this.subscribers.size}`);
    }

    /**
     * Unregister a WebSocket connection
     * @param {WebSocket} ws - WebSocket connection
     */
    unsubscribe(ws) {
        this.subscribers.delete(ws);
        console.log(`Subscriber removed. Total subscribers: ${this.subscribers.size}`);
    }

    /**
     * Create and broadcast an alert
     * @param {Object} alertData - Alert information
     * @returns {Object} Created alert
     */
    createAlert(alertData) {
        const alert = {
            id: `ALT-${Date.now()}-${uuidv4().substring(0, 8)}`,
            timestamp: new Date().toISOString(),
            severity: alertData.severity || 0,
            type: alertData.type || 'general',
            title: this.generateAlertTitle(alertData),
            message: alertData.message || 'Incident detected',
            reportId: alertData.reportId || null,
            incidentData: alertData.incidentData || {},
            acknowledged: false,
            acknowledgedAt: null,
            acknowledgedBy: null
        };

        this.alertHistory.push(alert);
        this.broadcast(alert);

        // Send email notification for high-severity alerts
        if (alert.severity >= 7) {
            this.sendEmailNotification(alert);
        }

        return alert;
    }

    /**
     * Generate alert title based on severity and type
     * @param {Object} alertData - Alert data
     * @returns {string} Alert title
     */
    generateAlertTitle(alertData) {
        const severity = alertData.severity || 0;
        const type = alertData.type || 'incident';

        if (severity >= 9) {
            return `🚨 CRITICAL: ${this.formatType(type)} Detected`;
        } else if (severity >= 7) {
            return `⚠️ HIGH PRIORITY: ${this.formatType(type)} Alert`;
        } else if (severity >= 5) {
            return `⚡ ATTENTION: ${this.formatType(type)} Detected`;
        } else {
            return `ℹ️ Notice: ${this.formatType(type)}`;
        }
    }

    /**
     * Format incident type for display
     * @param {string} type - Incident type
     * @returns {string} Formatted type
     */
    formatType(type) {
        const typeMap = {
            'threat': 'Threat',
            'harassment': 'Harassment',
            'cyberbullying': 'Cyberbullying',
            'profanity': 'Inappropriate Language',
            'exclusion': 'Social Exclusion',
            'violence': 'Violent Content',
            'inappropriate': 'Inappropriate Content'
        };
        return typeMap[type] || 'Incident';
    }

    /**
     * Broadcast alert to all connected clients
     * @param {Object} alert - Alert object
     */
    broadcast(alert) {
        const message = JSON.stringify({
            type: 'alert',
            data: alert
        });

        this.subscribers.forEach(ws => {
            if (ws.readyState === 1) { // WebSocket.OPEN
                try {
                    ws.send(message);
                } catch (error) {
                    console.error('Error sending alert to subscriber:', error);
                    this.subscribers.delete(ws);
                }
            }
        });

        console.log(`Alert broadcast to ${this.subscribers.size} subscribers:`, alert.title);
    }

    /**
     * Send email notification (mock implementation)
     * @param {Object} alert - Alert object
     */
    async sendEmailNotification(alert) {
        // Mock email notification
        // In production, integrate with SendGrid, AWS SES, or similar service

        console.log('📧 EMAIL NOTIFICATION SENT');
        console.log('To: School Counsellors');
        console.log('Subject:', alert.title);
        console.log('Body:', alert.message);
        console.log('Report ID:', alert.reportId);
        console.log('---');

        // Production implementation would look like:
        /*
        const sgMail = require('@sendgrid/mail');
        sgMail.setApiKey(process.env.SENDGRID_API_KEY);
        
        const msg = {
          to: 'counsellors@school.edu',
          from: 'alerts@harassmentmonitor.edu',
          subject: alert.title,
          html: this.generateEmailTemplate(alert)
        };
        
        await sgMail.send(msg);
        */
    }

    /**
     * Generate email template for alert
     * @param {Object} alert - Alert object
     * @returns {string} HTML email template
     */
    generateEmailTemplate(alert) {
        return `
      <h2>${alert.title}</h2>
      <p><strong>Severity:</strong> ${alert.severity}/10</p>
      <p><strong>Time:</strong> ${new Date(alert.timestamp).toLocaleString()}</p>
      <p><strong>Message:</strong> ${alert.message}</p>
      <p><strong>Report ID:</strong> ${alert.reportId}</p>
      <p>Please log in to the dashboard to review this incident immediately.</p>
      <a href="http://localhost:5173/reports/${alert.reportId}">View Report</a>
    `;
    }

    /**
     * Acknowledge an alert
     * @param {string} alertId - Alert ID
     * @param {string} userId - User who acknowledged
     * @returns {Object|null} Updated alert or null
     */
    acknowledgeAlert(alertId, userId = 'counsellor-1') {
        const alert = this.alertHistory.find(a => a.id === alertId);

        if (alert && !alert.acknowledged) {
            alert.acknowledged = true;
            alert.acknowledgedAt = new Date().toISOString();
            alert.acknowledgedBy = userId;

            // Broadcast update to all clients
            this.broadcast({
                type: 'alert_acknowledged',
                alertId: alertId,
                acknowledgedBy: userId
            });

            return alert;
        }

        return null;
    }

    /**
     * Get all unacknowledged alerts
     * @returns {Array} Unacknowledged alerts
     */
    getUnacknowledgedAlerts() {
        return this.alertHistory.filter(a => !a.acknowledged);
    }

    /**
     * Get alert statistics
     * @returns {Object} Alert statistics
     */
    getStatistics() {
        const total = this.alertHistory.length;
        const unacknowledged = this.getUnacknowledgedAlerts().length;

        const severityBreakdown = this.alertHistory.reduce((acc, alert) => {
            const level = alert.severity >= 8 ? 'critical' :
                alert.severity >= 5 ? 'high' : 'medium';
            acc[level] = (acc[level] || 0) + 1;
            return acc;
        }, {});

        return {
            total,
            unacknowledged,
            acknowledged: total - unacknowledged,
            severityBreakdown
        };
    }

    /**
     * Broadcast incident update to all clients
     * @param {Object} data - Update data
     */
    broadcastIncident(data) {
        const message = JSON.stringify({
            type: 'incident',
            data: data
        });

        this.subscribers.forEach(ws => {
            if (ws.readyState === 1) {
                try {
                    ws.send(message);
                } catch (error) {
                    console.error('Error broadcasting incident:', error);
                }
            }
        });
    }
}

module.exports = new AlertSystem();
