import { useState, useEffect } from 'react'
import { API } from '../services/api'

function ReportsView() {
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all') // all, new, reviewed, resolved
  const [selectedReport, setSelectedReport] = useState(null)

  useEffect(() => {
    loadReports()
  }, [])

  const loadReports = async () => {
    try {
      const data = await API.getReports()
      setReports(data)
    } catch (error) {
      console.error('Error loading reports:', error)
      // Use dummy data as fallback
      const dummyReports = [
        {
          reportId: 'RPT_001',
          incidentType: 'Cyberbullying',
          severity: 9,
          status: 'new',
          timestamp: new Date(Date.now() - 1000 * 60 * 30),
          platform: 'School Chat',
          participants: { aggressor: { name: 'User_4523' }, victim: { name: 'Alex Johnson' } },
          evidence: { messages: [{ text: 'You\'re so stupid, nobody likes you. Why don\'t you just leave?', sender: { name: 'User_4523' }, timestamp: new Date() }] },
          analysis: { detectedPatterns: [{ type: 'Personal Attack', match: 'stupid', severity: 8 }, { type: 'Exclusion', match: 'nobody likes you', severity: 9 }] },
          recommendations: ['Immediate counselor intervention required', 'Contact parents of both students', 'Document all evidence']
        },
        {
          reportId: 'RPT_002',
          incidentType: 'Hate Speech',
          severity: 8,
          status: 'reviewed',
          timestamp: new Date(Date.now() - 1000 * 60 * 60),
          platform: 'School Chat',
          participants: { aggressor: { name: 'ToxicUser99' }, victim: { name: 'Emma Davis' } },
          evidence: { messages: [{ text: 'People like you don\'t belong here. Go back where you came from.', sender: { name: 'ToxicUser99' }, timestamp: new Date() }] },
          analysis: { detectedPatterns: [{ type: 'Hate Speech', match: 'don\'t belong', severity: 8 }, { type: 'Discrimination', match: 'go back', severity: 9 }] },
          recommendations: ['Escalate to administration', 'Diversity and inclusion training', 'Monitor future interactions']
        },
        {
          reportId: 'RPT_003',
          incidentType: 'Threat',
          severity: 9,
          status: 'escalated',
          timestamp: new Date(Date.now() - 1000 * 60 * 90),
          platform: 'School Chat',
          participants: { aggressor: { name: 'AngryKid' }, victim: { name: 'Michael Brown' } },
          evidence: { messages: [{ text: 'I\'m going to make your life miserable. Watch your back.', sender: { name: 'AngryKid' }, timestamp: new Date() }] },
          analysis: { detectedPatterns: [{ type: 'Threat', match: 'make your life miserable', severity: 9 }, { type: 'Intimidation', match: 'watch your back', severity: 8 }] },
          recommendations: ['Immediate administrative action', 'Possible suspension', 'Safety plan for victim']
        },
        {
          reportId: 'RPT_004',
          incidentType: 'Bullying',
          severity: 6,
          status: 'new',
          timestamp: new Date(Date.now() - 1000 * 60 * 120),
          platform: 'School Chat',
          participants: { aggressor: { name: 'PopularKid' }, victim: { name: 'Sophia Martinez' } },
          evidence: { messages: [{ text: 'Haha look at this loser, can\'t even get a simple question right', sender: { name: 'PopularKid' }, timestamp: new Date() }] },
          analysis: { detectedPatterns: [{ type: 'Mockery', match: 'loser', severity: 6 }, { type: 'Public Humiliation', match: 'can\'t even', severity: 5 }] },
          recommendations: ['Counselor mediation', 'Anti-bullying workshop', 'Monitor classroom dynamics']
        },
        {
          reportId: 'RPT_005',
          incidentType: 'Exclusion',
          severity: 5,
          status: 'reviewed',
          timestamp: new Date(Date.now() - 1000 * 60 * 150),
          platform: 'School Chat',
          participants: { aggressor: { name: 'GroupLeader' }, victim: { name: 'James Wilson' } },
          evidence: { messages: [{ text: 'Don\'t invite them to the party, nobody wants them there anyway', sender: { name: 'GroupLeader' }, timestamp: new Date() }] },
          analysis: { detectedPatterns: [{ type: 'Social Exclusion', match: 'don\'t invite', severity: 5 }, { type: 'Group Bullying', match: 'nobody wants', severity: 6 }] },
          recommendations: ['Group counseling session', 'Social skills workshop', 'Parent notification']
        },
        {
          reportId: 'RPT_006',
          incidentType: 'Harassment',
          severity: 7,
          status: 'new',
          timestamp: new Date(Date.now() - 1000 * 60 * 180),
          platform: 'School Chat',
          participants: { aggressor: { name: 'Bully123' }, victim: { name: 'Student_001' } },
          evidence: { messages: [{ text: 'You\'re such a freak. Everyone talks about how weird you are.', sender: { name: 'Bully123' }, timestamp: new Date() }] },
          analysis: { detectedPatterns: [{ type: 'Name Calling', match: 'freak', severity: 7 }, { type: 'Social Damage', match: 'everyone talks', severity: 6 }] },
          recommendations: ['Individual counseling for victim', 'Restorative justice meeting', 'Classroom climate assessment']
        },
        {
          reportId: 'RPT_007',
          incidentType: 'Cyberbullying',
          severity: 8,
          status: 'resolved',
          timestamp: new Date(Date.now() - 1000 * 60 * 240),
          platform: 'School Chat',
          participants: { aggressor: { name: 'MeanUser' }, victim: { name: 'Student_002' } },
          evidence: { messages: [{ text: 'Why do you even try? You always fail at everything', sender: { name: 'MeanUser' }, timestamp: new Date() }] },
          analysis: { detectedPatterns: [{ type: 'Discouragement', match: 'why do you even try', severity: 7 }, { type: 'Mockery', match: 'always fail', severity: 8 }] },
          recommendations: ['Follow-up counseling completed', 'Aggressor completed anti-bullying program', 'Continue monitoring']
        },
        {
          reportId: 'RPT_008',
          incidentType: 'Harassment',
          severity: 4,
          status: 'resolved',
          timestamp: new Date(Date.now() - 1000 * 60 * 300),
          platform: 'School Chat',
          participants: { aggressor: { name: 'Student_003' }, victim: { name: 'Student_004' } },
          evidence: { messages: [{ text: 'You\'re not good enough to be on our team', sender: { name: 'Student_003' }, timestamp: new Date() }] },
          analysis: { detectedPatterns: [{ type: 'Rejection', match: 'not good enough', severity: 4 }] },
          recommendations: ['Mediation completed successfully', 'Both students reconciled', 'Case closed']
        }
      ]
      setReports(dummyReports)
    } finally {
      setLoading(false)
    }
  }

  const updateReportStatus = async (reportId, status) => {
    try {
      await API.updateReportStatus(reportId, status)
      await loadReports()
      if (selectedReport?.reportId === reportId) {
        setSelectedReport(null)
      }
    } catch (error) {
      console.error('Error updating report:', error)
    }
  }

  const getSeverityBadge = (severity) => {
    if (severity >= 8) return 'critical'
    if (severity >= 5) return 'high'
    if (severity >= 3) return 'medium'
    return 'low'
  }

  const filteredReports = reports.filter(report => {
    if (filter === 'all') return true
    return report.status === filter
  })

  if (loading) {
    return (
      <div className="container">
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading reports...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container reports-view">
      <div className="reports-header">
        <div>
          <h2 className="page-title">Incident Reports</h2>
          <p className="page-subtitle">{reports.length} total reports</p>
        </div>
        <button className="btn btn-primary" onClick={loadReports}>
          <span>🔄</span>
          Refresh
        </button>
      </div>

      {/* Filters */}
      <div className="filters">
        <button
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All Reports ({reports.length})
        </button>
        <button
          className={`filter-btn ${filter === 'new' ? 'active' : ''}`}
          onClick={() => setFilter('new')}
        >
          New ({reports.filter(r => r.status === 'new').length})
        </button>
        <button
          className={`filter-btn ${filter === 'reviewed' ? 'active' : ''}`}
          onClick={() => setFilter('reviewed')}
        >
          Reviewed ({reports.filter(r => r.status === 'reviewed').length})
        </button>
        <button
          className={`filter-btn ${filter === 'resolved' ? 'active' : ''}`}
          onClick={() => setFilter('resolved')}
        >
          Resolved ({reports.filter(r => r.status === 'resolved').length})
        </button>
      </div>

      {/* Reports List */}
      <div className="reports-grid">
        {filteredReports.length > 0 ? (
          filteredReports.map(report => (
            <div
              key={report.reportId}
              className="report-card"
              onClick={() => setSelectedReport(report)}
            >
              <div className="report-header">
                <span className={`badge badge-${getSeverityBadge(report.severity)}`}>
                  {getSeverityBadge(report.severity)} - {report.severity}/10
                </span>
                <span className="badge badge-new">{report.status}</span>
              </div>

              <div className="report-body">
                <h4 className="report-title">{report.incidentType}</h4>
                <p className="report-id">Report ID: {report.reportId}</p>
                <p className="report-time">
                  {new Date(report.timestamp).toLocaleString()}
                </p>

                {report.participants && (
                  <div className="participants">
                    <div className="participant">
                      <span className="participant-label">Aggressor:</span>
                      <span className="participant-name">
                        {report.participants.aggressor?.name || 'Unknown'}
                      </span>
                    </div>
                    {report.participants.victim && (
                      <div className="participant">
                        <span className="participant-label">Victim:</span>
                        <span className="participant-name">
                          {report.participants.victim?.name || 'Unknown'}
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {report.evidence?.messages && report.evidence.messages.length > 0 && (
                  <div className="evidence-preview">
                    <p className="evidence-label">Evidence:</p>
                    <p className="evidence-text">
                      "{report.evidence.messages[0].text?.substring(0, 100)}..."
                    </p>
                  </div>
                )}
              </div>

              <div className="report-footer">
                <button
                  className="btn btn-sm btn-secondary"
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelectedReport(report)
                  }}
                >
                  View Details
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="empty-state">
            <span className="empty-icon">📋</span>
            <h4>No Reports Found</h4>
            <p>No reports match the selected filter.</p>
          </div>
        )}
      </div>

      {/* Report Detail Modal */}
      {selectedReport && (
        <div className="modal-overlay" onClick={() => setSelectedReport(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Incident Report Details</h3>
              <button
                className="modal-close"
                onClick={() => setSelectedReport(null)}
              >
                ✕
              </button>
            </div>

            <div className="modal-body">
              <div className="detail-section">
                <h4>Report Information</h4>
                <div className="detail-grid">
                  <div className="detail-item">
                    <span className="detail-label">Report ID:</span>
                    <span className="detail-value">{selectedReport.reportId}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Timestamp:</span>
                    <span className="detail-value">
                      {new Date(selectedReport.timestamp).toLocaleString()}
                    </span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Incident Type:</span>
                    <span className="detail-value">{selectedReport.incidentType}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Severity:</span>
                    <span className={`badge badge-${getSeverityBadge(selectedReport.severity)}`}>
                      {selectedReport.severity}/10
                    </span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Status:</span>
                    <span className="badge badge-new">{selectedReport.status}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Platform:</span>
                    <span className="detail-value">{selectedReport.platform}</span>
                  </div>
                </div>
              </div>

              {selectedReport.evidence?.messages && selectedReport.evidence.messages.length > 0 && (
                <div className="detail-section">
                  <h4>Evidence - Messages</h4>
                  {selectedReport.evidence.messages.map((msg, index) => (
                    <div key={index} className="evidence-message">
                      <p className="evidence-sender">
                        From: <strong>{msg.sender?.name || 'Unknown'}</strong>
                      </p>
                      <p className="evidence-text">"{msg.text}"</p>
                      <p className="evidence-time">
                        {new Date(msg.timestamp).toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {selectedReport.analysis?.detectedPatterns && selectedReport.analysis.detectedPatterns.length > 0 && (
                <div className="detail-section">
                  <h4>Detected Patterns</h4>
                  <div className="patterns-grid">
                    {selectedReport.analysis.detectedPatterns.map((pattern, index) => (
                      <div key={index} className="pattern-item">
                        <span className="pattern-type">{pattern.type}</span>
                        <span className="pattern-match">"{pattern.match}"</span>
                        <span className="pattern-severity">Severity: {pattern.severity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedReport.recommendations && selectedReport.recommendations.length > 0 && (
                <div className="detail-section">
                  <h4>Recommendations</h4>
                  <ul className="recommendations-list">
                    {selectedReport.recommendations.map((rec, index) => (
                      <li key={index}>{rec}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="modal-footer">
              <button
                className="btn btn-secondary"
                onClick={() => setSelectedReport(null)}
              >
                Close
              </button>
              {selectedReport.status === 'new' && (
                <button
                  className="btn btn-primary"
                  onClick={() => updateReportStatus(selectedReport.reportId, 'reviewed')}
                >
                  Mark as Reviewed
                </button>
              )}
              {selectedReport.status === 'reviewed' && (
                <button
                  className="btn btn-success"
                  onClick={() => updateReportStatus(selectedReport.reportId, 'resolved')}
                >
                  Mark as Resolved
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .reports-view {
          max-width: 1400px;
        }

        .reports-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: var(--spacing-xl);
        }

        .filters {
          display: flex;
          gap: var(--spacing-sm);
          margin-bottom: var(--spacing-xl);
          flex-wrap: wrap;
        }

        .filter-btn {
          padding: var(--spacing-sm) var(--spacing-lg);
          border: 1px solid var(--color-border);
          background: var(--color-bg-secondary);
          color: var(--color-text-secondary);
          border-radius: var(--radius-md);
          font-weight: 600;
          font-size: var(--font-size-sm);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .filter-btn:hover {
          background: var(--color-bg-hover);
          border-color: var(--color-border-light);
        }

        .filter-btn.active {
          background: var(--gradient-primary);
          color: white;
          border-color: var(--color-primary);
        }

        .reports-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: var(--spacing-lg);
        }

        .report-card {
          background: var(--color-bg-card);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          padding: var(--spacing-lg);
          cursor: pointer;
          transition: all var(--transition-base);
          animation: fadeIn 0.3s ease-out;
        }

        .report-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
          border-color: var(--color-border-light);
        }

        .report-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: var(--spacing-md);
        }

        .report-body {
          margin-bottom: var(--spacing-md);
        }

        .report-title {
          font-size: var(--font-size-lg);
          margin-bottom: var(--spacing-sm);
          text-transform: capitalize;
        }

        .report-id {
          font-size: var(--font-size-xs);
          color: var(--color-text-muted);
          font-family: monospace;
          margin-bottom: var(--spacing-xs);
        }

        .report-time {
          font-size: var(--font-size-sm);
          color: var(--color-text-muted);
          margin-bottom: var(--spacing-md);
        }

        .participants {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-xs);
          margin-bottom: var(--spacing-md);
        }

        .participant {
          display: flex;
          gap: var(--spacing-sm);
          font-size: var(--font-size-sm);
        }

        .participant-label {
          color: var(--color-text-muted);
        }

        .participant-name {
          color: var(--color-text-primary);
          font-weight: 600;
        }

        .evidence-preview {
          padding: var(--spacing-sm);
          background: var(--color-bg-tertiary);
          border-radius: var(--radius-sm);
          border-left: 3px solid var(--color-danger);
        }

        .evidence-label {
          font-size: var(--font-size-xs);
          color: var(--color-text-muted);
          margin-bottom: var(--spacing-xs);
        }

        .evidence-text {
          font-size: var(--font-size-sm);
          color: var(--color-text-secondary);
          font-style: italic;
          margin: 0;
        }

        .report-footer {
          display: flex;
          justify-content: flex-end;
          padding-top: var(--spacing-md);
          border-top: 1px solid var(--color-border);
        }

        .empty-state {
          grid-column: 1 / -1;
          text-align: center;
          padding: var(--spacing-2xl);
        }

        .empty-icon {
          font-size: 4rem;
          display: block;
          margin-bottom: var(--spacing-md);
        }

        /* Modal Styles */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.8);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: var(--spacing-lg);
          animation: fadeIn 0.2s ease-out;
        }

        .modal-content {
          background: var(--color-bg-card);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          max-width: 800px;
          width: 100%;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: var(--shadow-xl);
          animation: slideIn 0.3s ease-out;
        }

        .modal-header {
          padding: var(--spacing-lg);
          border-bottom: 1px solid var(--color-border);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .modal-header h3 {
          margin: 0;
        }

        .modal-close {
          background: none;
          border: none;
          font-size: var(--font-size-2xl);
          color: var(--color-text-muted);
          cursor: pointer;
          padding: 0;
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: var(--radius-sm);
          transition: all var(--transition-fast);
        }

        .modal-close:hover {
          background: var(--color-bg-hover);
          color: var(--color-text-primary);
        }

        .modal-body {
          padding: var(--spacing-lg);
        }

        .detail-section {
          margin-bottom: var(--spacing-xl);
        }

        .detail-section h4 {
          margin-bottom: var(--spacing-md);
          color: var(--color-primary-light);
        }

        .detail-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: var(--spacing-md);
        }

        .detail-item {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-xs);
        }

        .detail-label {
          font-size: var(--font-size-xs);
          color: var(--color-text-muted);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .detail-value {
          font-size: var(--font-size-sm);
          color: var(--color-text-primary);
          font-weight: 600;
        }

        .evidence-message {
          padding: var(--spacing-md);
          background: var(--color-bg-tertiary);
          border-radius: var(--radius-sm);
          border-left: 3px solid var(--color-danger);
          margin-bottom: var(--spacing-md);
        }

        .evidence-sender {
          font-size: var(--font-size-sm);
          color: var(--color-text-muted);
          margin-bottom: var(--spacing-xs);
        }

        .evidence-text {
          font-size: var(--font-size-sm);
          color: var(--color-text-secondary);
          font-style: italic;
          margin-bottom: var(--spacing-xs);
        }

        .evidence-time {
          font-size: var(--font-size-xs);
          color: var(--color-text-muted);
          margin: 0;
        }

        .patterns-grid {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-sm);
        }

        .pattern-item {
          padding: var(--spacing-sm);
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.3);
          border-radius: var(--radius-sm);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .pattern-type {
          font-weight: 600;
          color: var(--color-danger);
          text-transform: capitalize;
        }

        .pattern-match {
          font-style: italic;
          color: var(--color-text-secondary);
        }

        .pattern-severity {
          font-size: var(--font-size-xs);
          color: var(--color-text-muted);
        }

        .recommendations-list {
          list-style: none;
          padding: 0;
        }

        .recommendations-list li {
          padding: var(--spacing-sm);
          margin-bottom: var(--spacing-sm);
          background: var(--color-bg-tertiary);
          border-radius: var(--radius-sm);
          border-left: 3px solid var(--color-primary);
        }

        .modal-footer {
          padding: var(--spacing-lg);
          border-top: 1px solid var(--color-border);
          display: flex;
          justify-content: flex-end;
          gap: var(--spacing-md);
        }

        @media (max-width: 768px) {
          .reports-grid {
            grid-template-columns: 1fr;
          }

          .detail-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  )
}

export default ReportsView
