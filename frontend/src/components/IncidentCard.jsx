function IncidentCard({ incident }) {
    const getSeverityBadge = (severity) => {
        if (severity >= 8) return 'critical'
        if (severity >= 5) return 'high'
        if (severity >= 3) return 'medium'
        return 'low'
    }

    const formatTime = (timestamp) => {
        if (!timestamp) return 'Just now'
        const date = new Date(timestamp)
        return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    }

    const severity = incident.severity || incident.analysis?.severity || 0
    const message = incident.evidence?.messages?.[0] || incident.message || {}
    const patterns = incident.analysis?.detectedPatterns || incident.detectedPatterns || []

    return (
        <div className="incident-card">
            <div className="incident-header">
                <div className="incident-meta">
                    <span className={`badge badge-${getSeverityBadge(severity)}`}>
                        {getSeverityBadge(severity)} - {severity}/10
                    </span>
                    <span className="incident-time">{formatTime(incident.timestamp || message.timestamp)}</span>
                </div>
                {incident.status && (
                    <span className="badge badge-new">{incident.status}</span>
                )}
            </div>

            <div className="incident-body">
                <div className="incident-info">
                    <p className="incident-type">
                        <strong>{incident.incidentType || incident.analysis?.incidentType || 'Incident'}</strong>
                    </p>
                    {message.text && (
                        <p className="incident-message">"{message.text}"</p>
                    )}
                    {message.sender && (
                        <p className="incident-sender">
                            From: <strong>{message.sender.name || message.sender.id}</strong>
                        </p>
                    )}
                </div>

                {patterns.length > 0 && (
                    <div className="incident-patterns">
                        <p className="patterns-label">Detected patterns:</p>
                        <div className="patterns-list">
                            {patterns.slice(0, 3).map((pattern, index) => (
                                <span key={index} className="pattern-tag">
                                    {pattern.type}: "{pattern.match}"
                                </span>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {incident.reportId && (
                <div className="incident-footer">
                    <button className="btn btn-sm btn-secondary">
                        View Full Report
                    </button>
                </div>
            )}

            <style jsx>{`
        .incident-card {
          background: var(--color-bg-card);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          padding: var(--spacing-md);
          transition: all var(--transition-base);
          animation: fadeIn 0.3s ease-out;
        }

        .incident-card:hover {
          border-color: var(--color-border-light);
          box-shadow: var(--shadow-md);
        }

        .incident-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: var(--spacing-md);
        }

        .incident-meta {
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
        }

        .incident-time {
          font-size: var(--font-size-xs);
          color: var(--color-text-muted);
        }

        .incident-body {
          margin-bottom: var(--spacing-md);
        }

        .incident-type {
          font-size: var(--font-size-sm);
          color: var(--color-text-primary);
          margin-bottom: var(--spacing-sm);
          text-transform: capitalize;
        }

        .incident-message {
          font-size: var(--font-size-sm);
          color: var(--color-text-secondary);
          font-style: italic;
          padding: var(--spacing-sm);
          background: var(--color-bg-tertiary);
          border-left: 3px solid var(--color-danger);
          border-radius: var(--radius-sm);
          margin-bottom: var(--spacing-sm);
        }

        .incident-sender {
          font-size: var(--font-size-xs);
          color: var(--color-text-muted);
          margin: 0;
        }

        .incident-patterns {
          margin-top: var(--spacing-md);
        }

        .patterns-label {
          font-size: var(--font-size-xs);
          color: var(--color-text-muted);
          margin-bottom: var(--spacing-xs);
        }

        .patterns-list {
          display: flex;
          flex-wrap: wrap;
          gap: var(--spacing-xs);
        }

        .pattern-tag {
          font-size: var(--font-size-xs);
          padding: var(--spacing-xs) var(--spacing-sm);
          background: rgba(239, 68, 68, 0.1);
          color: var(--color-danger);
          border-radius: var(--radius-sm);
          border: 1px solid rgba(239, 68, 68, 0.3);
        }

        .incident-footer {
          display: flex;
          justify-content: flex-end;
          padding-top: var(--spacing-md);
          border-top: 1px solid var(--color-border);
        }
      `}</style>
        </div>
    )
}

export default IncidentCard
