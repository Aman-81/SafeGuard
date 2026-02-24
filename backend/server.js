const express = require('express');
const cors = require('cors');
const WebSocket = require('ws');
const http = require('http');

// Import services
const textAnalyzer = require('./services/textAnalyzer');
const imageAnalyzer = require('./services/imageAnalyzer');
const reportGenerator = require('./services/reportGenerator');
const alertSystem = require('./services/alertSystem');
const mockChat = require('./services/mockChatSimulator');
const { connectDB } = require('./database/database');
const incidentManager = require('./services/incidentManager');
const studentManager = require('./services/studentManager');

// Connect to MongoDB
connectDB();

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

// Middleware
app.use(cors());
app.use(express.json());

// WebSocket connection handling
wss.on('connection', (ws) => {
    console.log('New WebSocket connection established');
    alertSystem.subscribe(ws);

    ws.on('close', () => {
        console.log('WebSocket connection closed');
        alertSystem.unsubscribe(ws);
    });

    ws.on('error', (error) => {
        console.error('WebSocket error:', error);
        alertSystem.unsubscribe(ws);
    });

    // Send initial connection confirmation
    ws.send(JSON.stringify({
        type: 'connected',
        message: 'Connected to alert system'
    }));
});

// ============ API ROUTES ============

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ============ MONITORING ROUTES ============

// Analyze a single message
app.post('/api/analyze/text', (req, res) => {
    try {
        const { text, sender, messageId } = req.body;

        if (!text) {
            return res.status(400).json({ error: 'Text is required' });
        }

        const analysis = textAnalyzer.analyzeText(text);

        res.json({
            messageId,
            sender,
            analysis,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        console.error('Error analyzing text:', error);
        res.status(500).json({ error: 'Analysis failed' });
    }
});

// Analyze an image
app.post('/api/analyze/image', async (req, res) => {
    try {
        const { imageUrl, imageId } = req.body;

        if (!imageUrl) {
            return res.status(400).json({ error: 'Image URL is required' });
        }

        const analysis = await imageAnalyzer.analyzeImage(imageUrl);

        res.json({
            imageId,
            imageUrl,
            analysis,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        console.error('Error analyzing image:', error);
        res.status(500).json({ error: 'Image analysis failed' });
    }
});

// Process a chat message (full pipeline)
app.post('/api/monitor/message', async (req, res) => {
    try {
        const { message } = req.body;

        // Analyze text
        const textAnalysis = textAnalyzer.analyzeText(message.text);

        // If flagged and severe enough, create report and alert
        if (textAnalysis.isFlagged && textAnalysis.shouldAlert) {
            const incidentData = {
                incidentType: textAnalysis.incidentType,
                severity: textAnalysis.severity,
                platform: message.platform || 'Mock Chat Platform',
                aggressor: message.sender,
                victim: { id: 'unknown', name: 'Unknown' }, // Would be determined from context
                messages: [message],
                images: [],
                detectedPatterns: textAnalysis.detectedPatterns,
                sentimentScore: textAnalysis.sentiment.score,
                confidence: textAnalysis.confidence,
                context: `Message flagged with ${textAnalysis.detectedPatterns.length} pattern(s)`
            };

            // Generate report
            const report = reportGenerator.generateReport(incidentData);
            database.saveReport(report);

            // Create alert
            const alert = alertSystem.createAlert({
                severity: textAnalysis.severity,
                type: textAnalysis.incidentType,
                message: `Harmful content detected: "${message.text.substring(0, 50)}..."`,
                reportId: report.reportId,
                incidentData: incidentData
            });
            database.saveAlert(alert);

            // Broadcast incident to connected clients
            alertSystem.broadcastIncident({
                message: message,
                analysis: textAnalysis,
                report: report,
                alert: alert
            });

            res.json({
                flagged: true,
                analysis: textAnalysis,
                report: report,
                alert: alert
            });
        } else {
            res.json({
                flagged: textAnalysis.isFlagged,
                analysis: textAnalysis,
                report: null,
                alert: null
            });
        }
    } catch (error) {
        console.error('Error processing message:', error);
        res.status(500).json({ error: 'Message processing failed' });
    }
});

// ============ REPORT ROUTES ============

// Get all reports
app.get('/api/reports', (req, res) => {
    try {
        const reports = database.getAllReports();
        res.json(reports);
    } catch (error) {
        console.error('Error fetching reports:', error);
        res.status(500).json({ error: 'Failed to fetch reports' });
    }
});

// Get report by ID
app.get('/api/reports/:reportId', (req, res) => {
    try {
        const report = database.getReportById(req.params.reportId);

        if (!report) {
            return res.status(404).json({ error: 'Report not found' });
        }

        res.json(report);
    } catch (error) {
        console.error('Error fetching report:', error);
        res.status(500).json({ error: 'Failed to fetch report' });
    }
});

// Update report status
app.patch('/api/reports/:reportId/status', (req, res) => {
    try {
        const { status, notes } = req.body;
        const report = database.updateReportStatus(req.params.reportId, status, notes);

        if (!report) {
            return res.status(404).json({ error: 'Report not found' });
        }

        res.json(report);
    } catch (error) {
        console.error('Error updating report:', error);
        res.status(500).json({ error: 'Failed to update report' });
    }
});

// ============ ALERT ROUTES ============

// Get all alerts
app.get('/api/alerts', (req, res) => {
    try {
        const alerts = database.getAllAlerts();
        res.json(alerts);
    } catch (error) {
        console.error('Error fetching alerts:', error);
        res.status(500).json({ error: 'Failed to fetch alerts' });
    }
});

// Acknowledge alert
app.post('/api/alerts/:alertId/acknowledge', (req, res) => {
    try {
        const { userId } = req.body;
        const alert = alertSystem.acknowledgeAlert(req.params.alertId, userId);

        if (alert) {
            database.acknowledgeAlert(req.params.alertId);
        }

        if (!alert) {
            return res.status(404).json({ error: 'Alert not found' });
        }

        res.json(alert);
    } catch (error) {
        console.error('Error acknowledging alert:', error);
        res.status(500).json({ error: 'Failed to acknowledge alert' });
    }
});

// ============ STATISTICS ROUTES ============

// Get dashboard statistics
app.get('/api/statistics', (req, res) => {
    try {
        const stats = database.getStatistics();
        res.json(stats);
    } catch (error) {
        console.error('Error fetching statistics:', error);
        res.status(500).json({ error: 'Failed to fetch statistics' });
    }
});

// ============ INCIDENT MANAGEMENT ROUTES ============

// Get all incidents with filtering
app.get('/api/incidents', (req, res) => {
    try {
        const filters = {
            severity: req.query.severity,
            type: req.query.type,
            status: req.query.status,
            language: req.query.language,
            startDate: req.query.startDate,
            endDate: req.query.endDate
        };
        const incidents = incidentManager.getIncidents(filters);
        res.json(incidents);
    } catch (error) {
        console.error('Error fetching incidents:', error);
        res.status(500).json({ error: 'Failed to fetch incidents' });
    }
});

// Get incident by ID
app.get('/api/incidents/:id', (req, res) => {
    try {
        const incident = incidentManager.getIncidentById(req.params.id);
        if (!incident) {
            return res.status(404).json({ error: 'Incident not found' });
        }

        // Add recommended action
        incident.recommendedAction = incidentManager.getRecommendedAction(incident.severity);

        res.json(incident);
    } catch (error) {
        console.error('Error fetching incident:', error);
        res.status(500).json({ error: 'Failed to fetch incident' });
    }
});

// Update incident status (review, escalate, resolve)
app.patch('/api/incidents/:id/action', (req, res) => {
    try {
        const { action, userId, notes } = req.body;

        if (!action || !['reviewed', 'escalated', 'resolved'].includes(action)) {
            return res.status(400).json({ error: 'Invalid action. Must be reviewed, escalated, or resolved' });
        }

        const incident = incidentManager.updateIncidentStatus(
            req.params.id,
            action,
            userId || 'counselor-1',
            notes || ''
        );

        if (!incident) {
            return res.status(404).json({ error: 'Incident not found' });
        }

        res.json(incident);
    } catch (error) {
        console.error('Error updating incident:', error);
        res.status(500).json({ error: 'Failed to update incident' });
    }
});

// Get dashboard summary statistics
app.get('/api/incidents/summary/stats', (req, res) => {
    try {
        const stats = incidentManager.getDashboardStats();
        res.json(stats);
    } catch (error) {
        console.error('Error fetching dashboard stats:', error);
        res.status(500).json({ error: 'Failed to fetch dashboard stats' });
    }
});

// Get recent critical incidents
app.get('/api/incidents/critical/recent', (req, res) => {
    try {
        const limit = parseInt(req.query.limit) || 5;
        const incidents = incidentManager.getRecentCritical(limit);
        res.json(incidents);
    } catch (error) {
        console.error('Error fetching critical incidents:', error);
        res.status(500).json({ error: 'Failed to fetch critical incidents' });
    }
});

// ============ STUDENT MANAGEMENT ROUTES ============

// Get all students
app.get('/api/students', async (req, res) => {
    try {
        const filters = {
            riskLevel: req.query.riskLevel,
            grade: req.query.grade,
            status: req.query.status,
            search: req.query.search
        };
        const students = await studentManager.getAllStudents(filters);
        res.json(students);
    } catch (error) {
        console.error('Error fetching students:', error);
        res.status(500).json({ error: 'Failed to fetch students' });
    }
});

// Get student by ID
app.get('/api/students/:id', async (req, res) => {
    try {
        const student = await studentManager.getStudentById(req.params.id);
        if (!student) {
            return res.status(404).json({ error: 'Student not found' });
        }
        res.json(student);
    } catch (error) {
        console.error('Error fetching student:', error);
        res.status(500).json({ error: 'Failed to fetch student' });
    }
});

// Get student's contact history
app.get('/api/students/:id/contacts', async (req, res) => {
    try {
        const contacts = await studentManager.getContactHistory(req.params.id);
        res.json(contacts);
    } catch (error) {
        console.error('Error fetching contact history:', error);
        res.status(500).json({ error: 'Failed to fetch contact history' });
    }
});

// Log a contact
app.post('/api/students/:id/contacts', async (req, res) => {
    try {
        const contact = await studentManager.logContact(req.params.id, req.body);
        res.json(contact);
    } catch (error) {
        console.error('Error logging contact:', error);
        res.status(500).json({ error: 'Failed to log contact' });
    }
});

// Get student timeline
app.get('/api/students/:id/timeline', async (req, res) => {
    try {
        const timeline = await studentManager.getStudentTimeline(req.params.id);
        res.json(timeline);
    } catch (error) {
        console.error('Error fetching timeline:', error);
        res.status(500).json({ error: 'Failed to fetch timeline' });
    }
});

// Add note to student
app.post('/api/students/:id/notes', async (req, res) => {
    try {
        const note = await studentManager.addNote(req.params.id, req.body);
        res.json(note);
    } catch (error) {
        console.error('Error adding note:', error);
        res.status(500).json({ error: 'Failed to add note' });
    }
});

// Get student statistics
app.get('/api/students/stats/summary', async (req, res) => {
    try {
        const stats = await studentManager.getStatistics();
        res.json(stats);
    } catch (error) {
        console.error('Error fetching student stats:', error);
        res.status(500).json({ error: 'Failed to fetch student stats' });
    }
});

// ============ MOCK CHAT ROUTES ============

// Get chat messages
app.get('/api/chat/messages', (req, res) => {
    try {
        const count = parseInt(req.query.count) || 20;
        const messages = mockChat.getRecentMessages(count);
        res.json(messages);
    } catch (error) {
        console.error('Error fetching messages:', error);
        res.status(500).json({ error: 'Failed to fetch messages' });
    }
});

// Send a chat message
app.post('/api/chat/messages', async (req, res) => {
    try {
        const { senderId, text } = req.body;

        if (!senderId || !text) {
            return res.status(400).json({ error: 'senderId and text are required' });
        }

        const message = mockChat.sendMessage(senderId, text);

        // Automatically analyze the message
        const textAnalysis = textAnalyzer.analyzeText(text);

        // Broadcast to WebSocket clients
        alertSystem.broadcastIncident({
            message: message,
            analysis: textAnalysis
        });

        // If flagged, process through full pipeline
        if (textAnalysis.isFlagged && textAnalysis.shouldAlert) {
            await fetch('http://localhost:3000/api/monitor/message', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message })
            }).catch(err => console.error('Error processing message:', err));
        }

        res.json({ message, analysis: textAnalysis });
    } catch (error) {
        console.error('Error sending message:', error);
        res.status(500).json({ error: 'Failed to send message' });
    }
});

// Start/stop chat simulation
app.post('/api/chat/simulation/:action', (req, res) => {
    try {
        const { action } = req.params;

        if (action === 'start') {
            mockChat.startSimulation((message) => {
                // Process each simulated message
                const textAnalysis = textAnalyzer.analyzeText(message.text);

                // REMOVED: Duplicate broadcast - now only broadcasts when alert is created below
                // This fixes the duplicate message bug

                // If severe, create report
                if (textAnalysis.shouldAlert) {
                    const incidentData = {
                        incidentType: textAnalysis.incidentType,
                        severity: textAnalysis.severity,
                        platform: message.platform,
                        aggressor: message.sender,
                        messages: [message],
                        detectedPatterns: textAnalysis.detectedPatterns,
                        sentimentScore: textAnalysis.sentiment.score,
                        confidence: textAnalysis.confidence
                    };

                    const report = reportGenerator.generateReport(incidentData);
                    database.saveReport(report);

                    const alert = alertSystem.createAlert({
                        severity: textAnalysis.severity,
                        type: textAnalysis.incidentType,
                        message: `Simulated incident: "${message.text.substring(0, 50)}..."`,
                        reportId: report.reportId,
                        incidentData: incidentData
                    });
                    database.saveAlert(alert);

                    // Create incident for counselor dashboard
                    const incident = incidentManager.createIncident(report, alert, textAnalysis);

                    // Broadcast incident to counselor dashboard
                    alertSystem.broadcastIncident({
                        type: 'new_incident',
                        incident: incident
                    });
                }
            }, 3000); // Send message every 3 seconds

            res.json({ status: 'Simulation started' });
        } else if (action === 'stop') {
            mockChat.stopSimulation();
            res.json({ status: 'Simulation stopped' });
        } else {
            res.status(400).json({ error: 'Invalid action. Use start or stop' });
        }
    } catch (error) {
        console.error('Error controlling simulation:', error);
        res.status(500).json({ error: 'Failed to control simulation' });
    }
});

// Get chat users
app.get('/api/chat/users', (req, res) => {
    try {
        const users = mockChat.getAllUsers();
        res.json(users);
    } catch (error) {
        console.error('Error fetching users:', error);
        res.status(500).json({ error: 'Failed to fetch users' });
    }
});

// ============ START SERVER ============

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════════════════════════╗
║  Online Harassment Auto-Report Tool - Server Running      ║
╠════════════════════════════════════════════════════════════╣
║  HTTP Server: http://localhost:${PORT}                       ║
║  WebSocket:   ws://localhost:${PORT}                         ║
║                                                            ║
║  API Endpoints:                                            ║
║  - GET  /api/health                                        ║
║  - POST /api/analyze/text                                  ║
║  - POST /api/analyze/image                                 ║
║  - GET  /api/reports                                       ║
║  - GET  /api/alerts                                        ║
║  - GET  /api/statistics                                    ║
║  - GET  /api/chat/messages                                 ║
║  - POST /api/chat/messages                                 ║
║  - POST /api/chat/simulation/start                         ║
║  - POST /api/chat/simulation/stop                          ║
╚════════════════════════════════════════════════════════════╝
  `);
});

module.exports = { app, server };
