import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { API } from '../services/api'

function CounselorDashboard() {
    const [stats, setStats] = useState(null)
    const [criticalIncidents, setCriticalIncidents] = useState([])
    const [isSimulationRunning, setIsSimulationRunning] = useState(false)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        loadDashboardData()
        const interval = setInterval(loadDashboardData, 5000) // Refresh every 5 seconds
        return () => clearInterval(interval)
    }, [])

    const loadDashboardData = async () => {
        try {
            const [statsData, criticalData] = await Promise.all([
                fetch('http://localhost:3000/api/incidents/summary/stats').then(r => r.json()),
                fetch('http://localhost:3000/api/incidents/critical/recent?limit=5').then(r => r.json())
            ])
            setStats(statsData)
            setCriticalIncidents(criticalData)
            setLoading(false)
        } catch (error) {
            console.error('Error loading dashboard:', error)
            // Use dummy data as fallback
            setStats({
                totalIncidents: 23,
                criticalAlerts: 5,
                todaysFlagged: 8,
                severityDistribution: {
                    critical: 5,
                    high: 7,
                    medium: 6,
                    low: 5
                },
                statusDistribution: {
                    new: 8,
                    reviewed: 10,
                    escalated: 3,
                    resolved: 2
                }
            })
            setCriticalIncidents([
                {
                    id: 'INC_001',
                    severity: 9,
                    type: 'Cyberbullying',
                    language: 'English',
                    timestamp: new Date(Date.now() - 1000 * 60 * 15),
                    evidence: {
                        messages: [{
                            text: 'You\'re so stupid, nobody likes you. Why don\'t you just leave?'
                        }]
                    }
                },
                {
                    id: 'INC_002',
                    severity: 8,
                    type: 'Hate Speech',
                    language: 'Spanish',
                    timestamp: new Date(Date.now() - 1000 * 60 * 30),
                    evidence: {
                        messages: [{
                            text: 'Eres un perdedor, nadie te quiere aquí. Vete de una vez.'
                        }]
                    }
                },
                {
                    id: 'INC_003',
                    severity: 9,
                    type: 'Threats',
                    language: 'English',
                    timestamp: new Date(Date.now() - 1000 * 60 * 45),
                    evidence: {
                        messages: [{
                            text: 'I\'m going to make your life miserable. Watch your back.'
                        }]
                    }
                }
            ])
            setLoading(false)
        }
    }

    const toggleSimulation = async () => {
        try {
            const action = isSimulationRunning ? 'stop' : 'start'
            await fetch(`http://localhost:3000/api/chat/simulation/${action}`, { method: 'POST' })
            setIsSimulationRunning(!isSimulationRunning)
        } catch (error) {
            console.error('Error toggling simulation:', error)
        }
    }

    const getSeverityColor = (severity) => {
        if (severity >= 8) return '#dc2626'
        if (severity >= 5) return '#f97316'
        if (severity >= 3) return '#fbbf24'
        return '#10b981'
    }

    const getSeverityLabel = (severity) => {
        if (severity >= 8) return 'Critical'
        if (severity >= 5) return 'High'
        if (severity >= 3) return 'Medium'
        return 'Low'
    }

    if (loading) {
        return (
            <div className="container">
                <div className="loading-state">
                    <div className="spinner"></div>
                    <p>Loading dashboard...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="container counselor-dashboard">
            {/* Header */}
            <div className="dashboard-header">
                <div>
                    <h2 className="page-title">Counselor Dashboard</h2>
                    <p className="page-subtitle">Real-time harassment detection and incident management</p>
                </div>
                <button
                    className={`btn ${isSimulationRunning ? 'btn-danger' : 'btn-success'}`}
                    onClick={toggleSimulation}
                >
                    {isSimulationRunning ? '⏸️ Stop Simulation' : '▶️ Start Simulation'}
                </button>
            </div>

            {/* Statistics Cards */}
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon">📊</div>
                    <div className="stat-content">
                        <h3 className="stat-value">{stats?.totalIncidents || 0}</h3>
                        <p className="stat-label">Total Incidents</p>
                    </div>
                </div>

                <div className="stat-card critical">
                    <div className="stat-icon">🚨</div>
                    <div className="stat-content">
                        <h3 className="stat-value">{stats?.criticalAlerts || 0}</h3>
                        <p className="stat-label">Critical Alerts</p>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon">📅</div>
                    <div className="stat-content">
                        <h3 className="stat-value">{stats?.todaysFlagged || 0}</h3>
                        <p className="stat-label">Today's Flagged</p>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon">{isSimulationRunning ? '🟢' : '🔴'}</div>
                    <div className="stat-content">
                        <h3 className="stat-value">{isSimulationRunning ? 'Active' : 'Inactive'}</h3>
                        <p className="stat-label">System Status</p>
                    </div>
                </div>
            </div>

            {/* Severity Distribution */}
            <div className="dashboard-row">
                <div className="card severity-card">
                    <h3 className="card-title">Severity Distribution</h3>
                    <div className="severity-bars">
                        <div className="severity-bar-item">
                            <div className="severity-bar-label">
                                <span className="severity-dot critical"></span>
                                <span>Critical</span>
                            </div>
                            <div className="severity-bar-track">
                                <div
                                    className="severity-bar-fill critical"
                                    style={{ width: `${(stats?.severityDistribution.critical / stats?.totalIncidents * 100) || 0}%` }}
                                ></div>
                            </div>
                            <span className="severity-bar-count">{stats?.severityDistribution.critical || 0}</span>
                        </div>

                        <div className="severity-bar-item">
                            <div className="severity-bar-label">
                                <span className="severity-dot high"></span>
                                <span>High</span>
                            </div>
                            <div className="severity-bar-track">
                                <div
                                    className="severity-bar-fill high"
                                    style={{ width: `${(stats?.severityDistribution.high / stats?.totalIncidents * 100) || 0}%` }}
                                ></div>
                            </div>
                            <span className="severity-bar-count">{stats?.severityDistribution.high || 0}</span>
                        </div>

                        <div className="severity-bar-item">
                            <div className="severity-bar-label">
                                <span className="severity-dot medium"></span>
                                <span>Medium</span>
                            </div>
                            <div className="severity-bar-track">
                                <div
                                    className="severity-bar-fill medium"
                                    style={{ width: `${(stats?.severityDistribution.medium / stats?.totalIncidents * 100) || 0}%` }}
                                ></div>
                            </div>
                            <span className="severity-bar-count">{stats?.severityDistribution.medium || 0}</span>
                        </div>

                        <div className="severity-bar-item">
                            <div className="severity-bar-label">
                                <span className="severity-dot low"></span>
                                <span>Low</span>
                            </div>
                            <div className="severity-bar-track">
                                <div
                                    className="severity-bar-fill low"
                                    style={{ width: `${(stats?.severityDistribution.low / stats?.totalIncidents * 100) || 0}%` }}
                                ></div>
                            </div>
                            <span className="severity-bar-count">{stats?.severityDistribution.low || 0}</span>
                        </div>
                    </div>
                </div>

                {/* Status Distribution */}
                <div className="card status-card">
                    <h3 className="card-title">Incident Status</h3>
                    <div className="status-list">
                        <div className="status-item">
                            <span className="status-badge new">New</span>
                            <span className="status-count">{stats?.statusDistribution.new || 0}</span>
                        </div>
                        <div className="status-item">
                            <span className="status-badge reviewed">Reviewed</span>
                            <span className="status-count">{stats?.statusDistribution.reviewed || 0}</span>
                        </div>
                        <div className="status-item">
                            <span className="status-badge escalated">Escalated</span>
                            <span className="status-count">{stats?.statusDistribution.escalated || 0}</span>
                        </div>
                        <div className="status-item">
                            <span className="status-badge resolved">Resolved</span>
                            <span className="status-count">{stats?.statusDistribution.resolved || 0}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Critical Incidents */}
            <div className="card critical-incidents-card">
                <div className="card-header-row">
                    <h3 className="card-title">🚨 Recent Critical Incidents</h3>
                    <Link to="/incidents?severity=critical" className="btn btn-sm btn-outline">
                        View All
                    </Link>
                </div>

                {criticalIncidents.length === 0 ? (
                    <div className="empty-state">
                        <p>✅ No critical incidents at this time</p>
                    </div>
                ) : (
                    <div className="incident-list">
                        {criticalIncidents.map(incident => (
                            <Link
                                key={incident.id}
                                to={`/incidents/${incident.id}`}
                                className="incident-card-mini"
                            >
                                <div
                                    className="incident-border"
                                    style={{ backgroundColor: getSeverityColor(incident.severity) }}
                                ></div>
                                <div className="incident-content">
                                    <div className="incident-header-mini">
                                        <span className="incident-id">{incident.id}</span>
                                        <span className="incident-time">
                                            {new Date(incident.timestamp).toLocaleTimeString()}
                                        </span>
                                    </div>
                                    <div className="incident-body-mini">
                                        <span className={`severity-badge ${getSeverityLabel(incident.severity).toLowerCase()}`}>
                                            {getSeverityLabel(incident.severity)} ({incident.severity}/10)
                                        </span>
                                        <span className="type-badge">{incident.type}</span>
                                        <span className="language-badge">🌐 {incident.language}</span>
                                    </div>
                                    <p className="incident-preview">
                                        {incident.evidence.messages[0]?.text.substring(0, 80)}...
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>

            {/* Quick Actions */}
            <div className="quick-actions">
                <Link to="/incidents" className="action-btn">
                    <span className="action-icon">📋</span>
                    <span>View All Incidents</span>
                </Link>
                <Link to="/reports" className="action-btn">
                    <span className="action-icon">📄</span>
                    <span>Generate Report</span>
                </Link>
                <Link to="/analytics" className="action-btn">
                    <span className="action-icon">📈</span>
                    <span>View Analytics</span>
                </Link>
            </div>

            <style jsx>{`
                .counselor-dashboard {
                    max-width: 1400px;
                    padding: var(--spacing-xl) 0;
                }

                .dashboard-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                    margin-bottom: var(--spacing-xl);
                }

                .stats-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: var(--spacing-lg);
                    margin-bottom: var(--spacing-xl);
                }

                .stat-card {
                    background: var(--color-bg-card);
                    border: 1px solid var(--color-border);
                    border-radius: var(--radius-lg);
                    padding: var(--spacing-lg);
                    display: flex;
                    align-items: center;
                    gap: var(--spacing-lg);
                    transition: all var(--transition-fast);
                }

                .stat-card:hover {
                    transform: translateY(-2px);
                    box-shadow: var(--shadow-lg);
                }

                .stat-card.critical {
                    border-color: var(--color-severity-critical);
                    background: rgba(220, 38, 38, 0.05);
                }

                .stat-icon {
                    font-size: 2.5rem;
                    filter: drop-shadow(0 0 10px rgba(59, 130, 246, 0.3));
                }

                .stat-content {
                    flex: 1;
                }

                .stat-value {
                    font-size: 2rem;
                    font-weight: 800;
                    margin: 0;
                    background: var(--gradient-primary);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }

                .stat-label {
                    font-size: var(--font-size-sm);
                    color: var(--color-text-muted);
                    margin: 0;
                }

                .dashboard-row {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: var(--spacing-lg);
                    margin-bottom: var(--spacing-xl);
                }

                .card {
                    background: var(--color-bg-card);
                    border: 1px solid var(--color-border);
                    border-radius: var(--radius-lg);
                    padding: var(--spacing-lg);
                }

                .card-title {
                    font-size: var(--font-size-lg);
                    font-weight: 700;
                    margin: 0 0 var(--spacing-lg) 0;
                }

                .card-header-row {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: var(--spacing-lg);
                }

                .severity-bars {
                    display: flex;
                    flex-direction: column;
                    gap: var(--spacing-md);
                }

                .severity-bar-item {
                    display: grid;
                    grid-template-columns: 120px 1fr 50px;
                    align-items: center;
                    gap: var(--spacing-md);
                }

                .severity-bar-label {
                    display: flex;
                    align-items: center;
                    gap: var(--spacing-sm);
                    font-size: var(--font-size-sm);
                }

                .severity-dot {
                    width: 12px;
                    height: 12px;
                    border-radius: 50%;
                }

                .severity-dot.critical { background: var(--color-severity-critical); }
                .severity-dot.high { background: var(--color-severity-high); }
                .severity-dot.medium { background: var(--color-severity-medium); }
                .severity-dot.low { background: var(--color-severity-low); }

                .severity-bar-track {
                    height: 24px;
                    background: var(--color-bg-secondary);
                    border-radius: var(--radius-full);
                    overflow: hidden;
                }

                .severity-bar-fill {
                    height: 100%;
                    border-radius: var(--radius-full);
                    transition: width var(--transition-normal);
                }

                .severity-bar-fill.critical { background: var(--color-severity-critical); }
                .severity-bar-fill.high { background: var(--color-severity-high); }
                .severity-bar-fill.medium { background: var(--color-severity-medium); }
                .severity-bar-fill.low { background: var(--color-severity-low); }

                .severity-bar-count {
                    text-align: right;
                    font-weight: 600;
                    font-size: var(--font-size-sm);
                }

                .status-list {
                    display: flex;
                    flex-direction: column;
                    gap: var(--spacing-md);
                }

                .status-item {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: var(--spacing-md);
                    background: var(--color-bg-secondary);
                    border-radius: var(--radius-md);
                }

                .status-badge {
                    padding: var(--spacing-xs) var(--spacing-md);
                    border-radius: var(--radius-sm);
                    font-size: var(--font-size-xs);
                    font-weight: 600;
                    text-transform: uppercase;
                }

                .status-badge.new {
                    background: rgba(59, 130, 246, 0.2);
                    color: #3b82f6;
                }

                .status-badge.reviewed {
                    background: rgba(16, 185, 129, 0.2);
                    color: #10b981;
                }

                .status-badge.escalated {
                    background: rgba(249, 115, 22, 0.2);
                    color: #f97316;
                }

                .status-badge.resolved {
                    background: rgba(107, 114, 128, 0.2);
                    color: #6b7280;
                }

                .status-count {
                    font-weight: 700;
                    font-size: var(--font-size-lg);
                }

                .critical-incidents-card {
                    margin-bottom: var(--spacing-xl);
                }

                .incident-list {
                    display: flex;
                    flex-direction: column;
                    gap: var(--spacing-md);
                }

                .incident-card-mini {
                    display: flex;
                    background: var(--color-bg-secondary);
                    border-radius: var(--radius-md);
                    overflow: hidden;
                    transition: all var(--transition-fast);
                    text-decoration: none;
                    color: inherit;
                }

                .incident-card-mini:hover {
                    transform: translateX(4px);
                    box-shadow: var(--shadow-md);
                }

                .incident-border {
                    width: 4px;
                    flex-shrink: 0;
                }

                .incident-content {
                    flex: 1;
                    padding: var(--spacing-md);
                }

                .incident-header-mini {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: var(--spacing-sm);
                }

                .incident-id {
                    font-family: 'JetBrains Mono', monospace;
                    font-size: var(--font-size-xs);
                    color: var(--color-text-muted);
                }

                .incident-time {
                    font-size: var(--font-size-xs);
                    color: var(--color-text-muted);
                }

                .incident-body-mini {
                    display: flex;
                    gap: var(--spacing-sm);
                    margin-bottom: var(--spacing-sm);
                    flex-wrap: wrap;
                }

                .severity-badge {
                    padding: 2px 8px;
                    border-radius: var(--radius-sm);
                    font-size: var(--font-size-xs);
                    font-weight: 600;
                }

                .severity-badge.critical {
                    background: rgba(220, 38, 38, 0.2);
                    color: var(--color-severity-critical);
                }

                .severity-badge.high {
                    background: rgba(249, 115, 22, 0.2);
                    color: var(--color-severity-high);
                }

                .severity-badge.medium {
                    background: rgba(251, 191, 36, 0.2);
                    color: var(--color-severity-medium);
                }

                .severity-badge.low {
                    background: rgba(16, 185, 129, 0.2);
                    color: var(--color-severity-low);
                }

                .type-badge, .language-badge {
                    padding: 2px 8px;
                    border-radius: var(--radius-sm);
                    font-size: var(--font-size-xs);
                    background: var(--color-bg-hover);
                    color: var(--color-text-secondary);
                }

                .incident-preview {
                    font-size: var(--font-size-sm);
                    color: var(--color-text-secondary);
                    margin: 0;
                    line-height: 1.4;
                }

                .empty-state {
                    text-align: center;
                    padding: var(--spacing-xl);
                    color: var(--color-text-muted);
                }

                .quick-actions {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: var(--spacing-md);
                }

                .action-btn {
                    display: flex;
                    align-items: center;
                    gap: var(--spacing-md);
                    padding: var(--spacing-lg);
                    background: var(--color-bg-card);
                    border: 1px solid var(--color-border);
                    border-radius: var(--radius-md);
                    text-decoration: none;
                    color: var(--color-text-primary);
                    font-weight: 600;
                    transition: all var(--transition-fast);
                }

                .action-btn:hover {
                    background: var(--color-bg-hover);
                    transform: translateY(-2px);
                    box-shadow: var(--shadow-md);
                }

                .action-icon {
                    font-size: 1.5rem;
                }

                .loading-state {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    min-height: 400px;
                    gap: var(--spacing-lg);
                }

                .spinner {
                    width: 40px;
                    height: 40px;
                    border: 4px solid var(--color-border);
                    border-top-color: var(--color-primary);
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                }

                @keyframes spin {
                    to { transform: rotate(360deg); }
                }

                @media (max-width: 1024px) {
                    .dashboard-row {
                        grid-template-columns: 1fr;
                    }
                }

                @media (max-width: 768px) {
                    .stats-grid {
                        grid-template-columns: 1fr;
                    }
                }
            `}</style>
        </div>
    )
}

export default CounselorDashboard
