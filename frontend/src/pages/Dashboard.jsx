import { useState, useEffect } from 'react'
import { API } from '../services/api'
import { WebSocketService } from '../services/websocket'
import IncidentCard from '../components/IncidentCard'

function Dashboard() {
    const [stats, setStats] = useState(null)
    const [loading, setLoading] = useState(true)
    const [recentIncidents, setRecentIncidents] = useState([])

    useEffect(() => {
        loadStatistics()

        // Listen for new incidents
        WebSocketService.onIncident((data) => {
            if (data.analysis && data.analysis.isFlagged) {
                setRecentIncidents(prev => [data, ...prev].slice(0, 5))
            }
        })

        // Refresh stats every 30 seconds
        const interval = setInterval(loadStatistics, 30000)
        return () => clearInterval(interval)
    }, [])

    const loadStatistics = async () => {
        try {
            const data = await API.getStatistics()
            setStats(data)
            if (data.recentReports) {
                setRecentIncidents(data.recentReports.slice(0, 5))
            }
        } catch (error) {
            console.error('Error loading statistics:', error)
        } finally {
            setLoading(false)
        }
    }

    const getSeverityColor = (severity) => {
        if (severity >= 8) return 'var(--color-severity-critical)'
        if (severity >= 5) return 'var(--color-severity-high)'
        if (severity >= 3) return 'var(--color-severity-medium)'
        return 'var(--color-severity-low)'
    }

    if (loading) {
        return (
            <div className="container">
                <div className="loading-container">
                    <div className="spinner"></div>
                    <p>Loading dashboard...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="container dashboard">
            <div className="dashboard-header">
                <div>
                    <h2 className="page-title">Dashboard Overview</h2>
                    <p className="page-subtitle">Real-time monitoring and incident tracking</p>
                </div>
                <button className="btn btn-primary" onClick={loadStatistics}>
                    <span>🔄</span>
                    Refresh
                </button>
            </div>

            {/* Statistics Cards */}
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon" style={{ background: 'var(--gradient-primary)' }}>
                        📊
                    </div>
                    <div className="stat-content">
                        <p className="stat-label">Total Reports</p>
                        <h3 className="stat-value">{stats?.totalReports || 0}</h3>
                        <p className="stat-change positive">All time</p>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon" style={{ background: 'var(--gradient-danger)' }}>
                        ⚠️
                    </div>
                    <div className="stat-content">
                        <p className="stat-label">Today's Incidents</p>
                        <h3 className="stat-value">{stats?.todayReports || 0}</h3>
                        <p className="stat-change">Last 24 hours</p>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' }}>
                        🔔
                    </div>
                    <div className="stat-content">
                        <p className="stat-label">Active Alerts</p>
                        <h3 className="stat-value">{stats?.activeAlerts || 0}</h3>
                        <p className="stat-change">Requires attention</p>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon" style={{ background: 'var(--gradient-success)' }}>
                        ✅
                    </div>
                    <div className="stat-content">
                        <p className="stat-label">Resolution Rate</p>
                        <h3 className="stat-value">
                            {stats?.totalReports > 0
                                ? Math.round(((stats.totalReports - stats.activeAlerts) / stats.totalReports) * 100)
                                : 0}%
                        </h3>
                        <p className="stat-change positive">Overall performance</p>
                    </div>
                </div>
            </div>

            {/* Severity Breakdown */}
            {stats?.severityBreakdown && (
                <div className="card mt-xl">
                    <div className="card-header">
                        <h3 className="card-title">Severity Distribution</h3>
                    </div>
                    <div className="severity-chart">
                        {Object.entries(stats.severityBreakdown).map(([level, count]) => (
                            <div key={level} className="severity-bar-container">
                                <div className="severity-bar-label">
                                    <span className={`badge badge-${level}`}>{level}</span>
                                    <span className="severity-count">{count} incidents</span>
                                </div>
                                <div className="severity-bar-track">
                                    <div
                                        className="severity-bar-fill"
                                        style={{
                                            width: `${(count / stats.totalReports) * 100}%`,
                                            background: getSeverityColor(level === 'critical' ? 10 : level === 'high' ? 7 : level === 'medium' ? 4 : 1)
                                        }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Recent Incidents */}
            <div className="card mt-xl">
                <div className="card-header">
                    <h3 className="card-title">Recent Incidents</h3>
                    <span className="text-muted text-sm">Last 5 flagged incidents</span>
                </div>
                <div className="incidents-list">
                    {recentIncidents.length > 0 ? (
                        recentIncidents.map((incident, index) => (
                            <IncidentCard key={incident.reportId || index} incident={incident} />
                        ))
                    ) : (
                        <div className="empty-state">
                            <span className="empty-icon">✨</span>
                            <h4>No Recent Incidents</h4>
                            <p>All clear! No harassment detected recently.</p>
                        </div>
                    )}
                </div>
            </div>

            <style jsx>{`
        .dashboard {
          max-width: 1400px;
        }

        .dashboard-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: var(--spacing-xl);
        }

        .page-title {
          font-size: var(--font-size-3xl);
          margin-bottom: var(--spacing-xs);
        }

        .page-subtitle {
          color: var(--color-text-muted);
          margin: 0;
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
          gap: var(--spacing-lg);
          align-items: center;
          transition: all var(--transition-base);
          animation: fadeIn 0.5s ease-out;
        }

        .stat-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
          border-color: var(--color-border-light);
        }

        .stat-icon {
          width: 60px;
          height: 60px;
          border-radius: var(--radius-lg);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.75rem;
          flex-shrink: 0;
        }

        .stat-content {
          flex: 1;
        }

        .stat-label {
          font-size: var(--font-size-sm);
          color: var(--color-text-muted);
          margin: 0 0 var(--spacing-xs) 0;
        }

        .stat-value {
          font-size: var(--font-size-3xl);
          font-weight: 800;
          margin: 0 0 var(--spacing-xs) 0;
          color: var(--color-text-primary);
        }

        .stat-change {
          font-size: var(--font-size-xs);
          color: var(--color-text-muted);
          margin: 0;
        }

        .stat-change.positive {
          color: var(--color-success);
        }

        .severity-chart {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-lg);
        }

        .severity-bar-container {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-sm);
        }

        .severity-bar-label {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .severity-count {
          font-size: var(--font-size-sm);
          color: var(--color-text-muted);
        }

        .severity-bar-track {
          height: 12px;
          background: var(--color-bg-tertiary);
          border-radius: var(--radius-full);
          overflow: hidden;
        }

        .severity-bar-fill {
          height: 100%;
          border-radius: var(--radius-full);
          transition: width var(--transition-slow);
        }

        .incidents-list {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-md);
        }

        .empty-state {
          text-align: center;
          padding: var(--spacing-2xl);
        }

        .empty-icon {
          font-size: 4rem;
          display: block;
          margin-bottom: var(--spacing-md);
        }

        .empty-state h4 {
          margin-bottom: var(--spacing-sm);
        }

        .empty-state p {
          color: var(--color-text-muted);
          margin: 0;
        }

        .loading-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 400px;
          gap: var(--spacing-lg);
        }

        @media (max-width: 768px) {
          .stats-grid {
            grid-template-columns: 1fr;
          }

          .dashboard-header {
            flex-direction: column;
            gap: var(--spacing-md);
          }
        }
      `}</style>
        </div>
    )
}

export default Dashboard
