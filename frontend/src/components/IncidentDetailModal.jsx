import { useState } from 'react'

function IncidentDetailModal({ incident, onClose, onUpdate }) {
    const [actionNotes, setActionNotes] = useState('')
    const [processing, setProcessing] = useState(false)

    const handleAction = async (action) => {
        if (processing) return

        setProcessing(true)
        try {
            await fetch(`http://localhost:3000/api/incidents/${incident.id}/action`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    action,
                    userId: 'counselor-1',
                    notes: actionNotes
                })
            })

            setActionNotes('')
            onUpdate()
            onClose()
        } catch (error) {
            console.error('Error updating incident:', error)
        } finally {
            setProcessing(false)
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

    const getRecommendedAction = (severity) => {
        if (severity >= 9) {
            return {
                priority: 'URGENT',
                action: 'Immediate intervention required. Contact student, parents, and school administration immediately.',
                timeline: 'Within 1 hour',
                color: '#dc2626'
            }
        } else if (severity >= 7) {
            return {
                priority: 'HIGH',
                action: 'Schedule counseling session and notify parents within 24 hours.',
                timeline: 'Within 24 hours',
                color: '#f97316'
            }
        } else if (severity >= 5) {
            return {
                priority: 'MEDIUM',
                action: 'Monitor for escalation. Schedule follow-up conversation with student.',
                timeline: 'Within 3 days',
                color: '#fbbf24'
            }
        } else {
            return {
                priority: 'LOW',
                action: 'Document incident. Continue monitoring student interactions.',
                timeline: 'Within 1 week',
                color: '#10b981'
            }
        }
    }

    const recommendation = getRecommendedAction(incident.severity)

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                {/* Header */}
                <div className="modal-header">
                    <div>
                        <h2 className="modal-title">Incident Details</h2>
                        <p className="incident-id">{incident.id}</p>
                    </div>
                    <div className="header-right">
                        <span className={`status-badge ${incident.status}`}>
                            {incident.status}
                        </span>
                        <button className="close-btn" onClick={onClose}>✕</button>
                    </div>
                </div>

                <div className="modal-body">
                    {/* Severity & Type */}
                    <div className="info-section">
                        <div className="info-grid">
                            <div className="info-item">
                                <label>Severity</label>
                                <div className="severity-display">
                                    <div
                                        className="severity-bar"
                                        style={{
                                            width: `${incident.severity * 10}%`,
                                            backgroundColor: getSeverityColor(incident.severity)
                                        }}
                                    ></div>
                                    <span className={`severity-label ${getSeverityLabel(incident.severity).toLowerCase()}`}>
                                        {getSeverityLabel(incident.severity)} ({incident.severity}/10)
                                    </span>
                                </div>
                            </div>
                            <div className="info-item">
                                <label>Type</label>
                                <span className="type-badge">{incident.type}</span>
                            </div>
                            <div className="info-item">
                                <label>Language</label>
                                <span className="language-badge">🌐 {incident.language}</span>
                            </div>
                            <div className="info-item">
                                <label>Timestamp</label>
                                <span>{new Date(incident.timestamp).toLocaleString()}</span>
                            </div>
                        </div>
                    </div>

                    {/* Evidence */}
                    <div className="section">
                        <h3 className="section-title">📝 Evidence</h3>
                        <div className="evidence-box">
                            <div className="message-header">
                                <span className="sender">
                                    👤 {incident.aggressor?.name || 'Unknown'}
                                </span>
                                <span className="platform">
                                    {incident.platform}
                                </span>
                            </div>
                            <p className="message-text">
                                "{incident.evidence.messages[0]?.text}"
                            </p>
                        </div>
                    </div>

                    {/* Detection Analysis */}
                    <div className="section">
                        <h3 className="section-title">🔍 Why This Was Flagged</h3>
                        {incident.detectedPatterns.length > 0 ? (
                            <div className="patterns-list">
                                {incident.detectedPatterns.map((pattern, idx) => (
                                    <div key={idx} className="pattern-item">
                                        <div className="pattern-header">
                                            <span className="pattern-type">{pattern.type}</span>
                                            <span className="pattern-severity">
                                                Severity: {pattern.severity}/10
                                            </span>
                                        </div>
                                        <p className="pattern-match">
                                            Matched: "<strong>{pattern.match}</strong>"
                                        </p>
                                        {pattern.context && (
                                            <p className="pattern-context">{pattern.context}</p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="no-patterns">No specific patterns detected</p>
                        )}
                    </div>

                    {/* Cultural Context */}
                    {incident.culturalContext && (
                        <div className="section">
                            <h3 className="section-title">🌍 Cultural Context</h3>
                            <div className="cultural-context-box">
                                <p><strong>Pattern:</strong> {incident.culturalContext.pattern}</p>
                                <p><strong>Explanation:</strong> {incident.culturalContext.explanation}</p>
                                <p><strong>Region:</strong> {incident.culturalContext.region}</p>
                            </div>
                        </div>
                    )}

                    {/* Confidence Score */}
                    <div className="section">
                        <h3 className="section-title">📊 Confidence Score</h3>
                        <div className="confidence-display">
                            <div className="confidence-bar-track">
                                <div
                                    className="confidence-bar-fill"
                                    style={{ width: `${incident.confidence * 100}%` }}
                                ></div>
                            </div>
                            <span className="confidence-value">
                                {Math.round(incident.confidence * 100)}% confident
                            </span>
                        </div>
                    </div>

                    {/* Recommended Action */}
                    <div className="section">
                        <h3 className="section-title">💡 Recommended Action</h3>
                        <div
                            className="recommendation-box"
                            style={{ borderLeftColor: recommendation.color }}
                        >
                            <div className="recommendation-header">
                                <span
                                    className="priority-badge"
                                    style={{ backgroundColor: recommendation.color }}
                                >
                                    {recommendation.priority}
                                </span>
                                <span className="timeline">{recommendation.timeline}</span>
                            </div>
                            <p className="recommendation-text">{recommendation.action}</p>
                        </div>
                    </div>

                    {/* Action History */}
                    {incident.actionHistory && incident.actionHistory.length > 0 && (
                        <div className="section">
                            <h3 className="section-title">📜 Action History</h3>
                            <div className="action-history">
                                {incident.actionHistory.map((action, idx) => (
                                    <div key={idx} className="history-item">
                                        <div className="history-header">
                                            <span className={`action-badge ${action.action}`}>
                                                {action.action}
                                            </span>
                                            <span className="history-time">
                                                {new Date(action.timestamp).toLocaleString()}
                                            </span>
                                        </div>
                                        {action.notes && (
                                            <p className="history-notes">{action.notes}</p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Action Notes */}
                    {incident.status === 'new' && (
                        <div className="section">
                            <h3 className="section-title">📝 Add Notes (Optional)</h3>
                            <textarea
                                className="notes-input"
                                placeholder="Add any notes about your action..."
                                value={actionNotes}
                                onChange={(e) => setActionNotes(e.target.value)}
                                rows={3}
                            />
                        </div>
                    )}
                </div>

                {/* Footer Actions */}
                <div className="modal-footer">
                    {incident.status === 'new' && (
                        <>
                            <button
                                className="btn btn-success"
                                onClick={() => handleAction('reviewed')}
                                disabled={processing}
                            >
                                ✓ Mark as Reviewed
                            </button>
                            <button
                                className="btn btn-warning"
                                onClick={() => handleAction('escalated')}
                                disabled={processing}
                            >
                                ⚠️ Escalate
                            </button>
                            <button
                                className="btn btn-primary"
                                onClick={() => handleAction('resolved')}
                                disabled={processing}
                            >
                                ✓ Resolve
                            </button>
                        </>
                    )}
                    {incident.status === 'reviewed' && (
                        <>
                            <button
                                className="btn btn-warning"
                                onClick={() => handleAction('escalated')}
                                disabled={processing}
                            >
                                ⚠️ Escalate
                            </button>
                            <button
                                className="btn btn-primary"
                                onClick={() => handleAction('resolved')}
                                disabled={processing}
                            >
                                ✓ Resolve
                            </button>
                        </>
                    )}
                    {incident.status === 'escalated' && (
                        <button
                            className="btn btn-primary"
                            onClick={() => handleAction('resolved')}
                            disabled={processing}
                        >
                            ✓ Resolve
                        </button>
                    )}
                    <button className="btn btn-outline" onClick={onClose}>
                        Close
                    </button>
                </div>

                <style jsx>{`
                    .modal-overlay {
                        position: fixed;
                        top: 0;
                        left: 0;
                        right: 0;
                        bottom: 0;
                        background: rgba(0, 0, 0, 0.7);
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        z-index: 1000;
                        padding: var(--spacing-lg);
                    }

                    .modal-content {
                        background: var(--color-bg-card);
                        border: 1px solid var(--color-border);
                        border-radius: var(--radius-lg);
                        max-width: 900px;
                        width: 100%;
                        max-height: 90vh;
                        display: flex;
                        flex-direction: column;
                        box-shadow: var(--shadow-xl);
                    }

                    .modal-header {
                        display: flex;
                        justify-content: space-between;
                        align-items: flex-start;
                        padding: var(--spacing-lg);
                        border-bottom: 1px solid var(--color-border);
                    }

                    .modal-title {
                        font-size: var(--font-size-xl);
                        font-weight: 700;
                        margin: 0;
                    }

                    .incident-id {
                        font-family: 'JetBrains Mono', monospace;
                        font-size: var(--font-size-sm);
                        color: var(--color-text-muted);
                        margin: var(--spacing-xs) 0 0 0;
                    }

                    .header-right {
                        display: flex;
                        align-items: center;
                        gap: var(--spacing-md);
                    }

                    .close-btn {
                        background: none;
                        border: none;
                        font-size: 1.5rem;
                        color: var(--color-text-muted);
                        cursor: pointer;
                        padding: var(--spacing-xs);
                        line-height: 1;
                        transition: color var(--transition-fast);
                    }

                    .close-btn:hover {
                        color: var(--color-text-primary);
                    }

                    .modal-body {
                        flex: 1;
                        overflow-y: auto;
                        padding: var(--spacing-lg);
                    }

                    .info-section {
                        margin-bottom: var(--spacing-lg);
                    }

                    .info-grid {
                        display: grid;
                        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                        gap: var(--spacing-md);
                    }

                    .info-item {
                        display: flex;
                        flex-direction: column;
                        gap: var(--spacing-xs);
                    }

                    .info-item label {
                        font-size: var(--font-size-xs);
                        font-weight: 600;
                        color: var(--color-text-muted);
                        text-transform: uppercase;
                    }

                    .severity-display {
                        display: flex;
                        flex-direction: column;
                        gap: var(--spacing-xs);
                    }

                    .severity-bar {
                        height: 8px;
                        border-radius: var(--radius-full);
                        transition: width var(--transition-normal);
                    }

                    .severity-label {
                        font-weight: 600;
                        font-size: var(--font-size-sm);
                    }

                    .section {
                        margin-bottom: var(--spacing-xl);
                    }

                    .section-title {
                        font-size: var(--font-size-lg);
                        font-weight: 700;
                        margin: 0 0 var(--spacing-md) 0;
                    }

                    .evidence-box {
                        background: var(--color-bg-secondary);
                        border: 1px solid var(--color-border);
                        border-radius: var(--radius-md);
                        padding: var(--spacing-md);
                    }

                    .message-header {
                        display: flex;
                        justify-content: space-between;
                        margin-bottom: var(--spacing-sm);
                        font-size: var(--font-size-sm);
                        color: var(--color-text-muted);
                    }

                    .message-text {
                        font-size: var(--font-size-base);
                        line-height: 1.6;
                        margin: 0;
                        font-style: italic;
                    }

                    .patterns-list {
                        display: flex;
                        flex-direction: column;
                        gap: var(--spacing-md);
                    }

                    .pattern-item {
                        background: var(--color-bg-secondary);
                        border-left: 3px solid var(--color-danger);
                        border-radius: var(--radius-md);
                        padding: var(--spacing-md);
                    }

                    .pattern-header {
                        display: flex;
                        justify-content: space-between;
                        margin-bottom: var(--spacing-sm);
                    }

                    .pattern-type {
                        font-weight: 600;
                        color: var(--color-danger);
                    }

                    .pattern-severity {
                        font-size: var(--font-size-sm);
                        color: var(--color-text-muted);
                    }

                    .pattern-match {
                        margin: var(--spacing-xs) 0;
                        font-size: var(--font-size-sm);
                    }

                    .pattern-context {
                        margin: var(--spacing-xs) 0 0 0;
                        font-size: var(--font-size-sm);
                        color: var(--color-text-muted);
                        font-style: italic;
                    }

                    .cultural-context-box {
                        background: rgba(139, 92, 246, 0.1);
                        border: 1px solid rgba(139, 92, 246, 0.3);
                        border-radius: var(--radius-md);
                        padding: var(--spacing-md);
                    }

                    .cultural-context-box p {
                        margin: var(--spacing-xs) 0;
                        font-size: var(--font-size-sm);
                    }

                    .confidence-display {
                        display: flex;
                        flex-direction: column;
                        gap: var(--spacing-sm);
                    }

                    .confidence-bar-track {
                        height: 24px;
                        background: var(--color-bg-secondary);
                        border-radius: var(--radius-full);
                        overflow: hidden;
                    }

                    .confidence-bar-fill {
                        height: 100%;
                        background: var(--gradient-primary);
                        border-radius: var(--radius-full);
                        transition: width var(--transition-normal);
                    }

                    .confidence-value {
                        font-weight: 600;
                        font-size: var(--font-size-sm);
                    }

                    .recommendation-box {
                        background: var(--color-bg-secondary);
                        border-left: 4px solid;
                        border-radius: var(--radius-md);
                        padding: var(--spacing-md);
                    }

                    .recommendation-header {
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                        margin-bottom: var(--spacing-sm);
                    }

                    .priority-badge {
                        padding: var(--spacing-xs) var(--spacing-md);
                        border-radius: var(--radius-sm);
                        font-size: var(--font-size-xs);
                        font-weight: 700;
                        color: white;
                        text-transform: uppercase;
                    }

                    .timeline {
                        font-size: var(--font-size-sm);
                        color: var(--color-text-muted);
                        font-weight: 600;
                    }

                    .recommendation-text {
                        margin: 0;
                        line-height: 1.6;
                    }

                    .action-history {
                        display: flex;
                        flex-direction: column;
                        gap: var(--spacing-md);
                    }

                    .history-item {
                        background: var(--color-bg-secondary);
                        border-radius: var(--radius-md);
                        padding: var(--spacing-md);
                    }

                    .history-header {
                        display: flex;
                        justify-content: space-between;
                        margin-bottom: var(--spacing-sm);
                    }

                    .action-badge {
                        padding: 2px 8px;
                        border-radius: var(--radius-sm);
                        font-size: var(--font-size-xs);
                        font-weight: 600;
                        text-transform: uppercase;
                    }

                    .action-badge.reviewed {
                        background: rgba(16, 185, 129, 0.2);
                        color: #10b981;
                    }

                    .action-badge.escalated {
                        background: rgba(249, 115, 22, 0.2);
                        color: #f97316;
                    }

                    .action-badge.resolved {
                        background: rgba(107, 114, 128, 0.2);
                        color: #6b7280;
                    }

                    .history-time {
                        font-size: var(--font-size-xs);
                        color: var(--color-text-muted);
                    }

                    .history-notes {
                        margin: 0;
                        font-size: var(--font-size-sm);
                        color: var(--color-text-secondary);
                        font-style: italic;
                    }

                    .notes-input {
                        width: 100%;
                        padding: var(--spacing-md);
                        background: var(--color-bg-secondary);
                        border: 1px solid var(--color-border);
                        border-radius: var(--radius-md);
                        color: var(--color-text-primary);
                        font-family: inherit;
                        font-size: var(--font-size-sm);
                        resize: vertical;
                    }

                    .modal-footer {
                        display: flex;
                        gap: var(--spacing-md);
                        padding: var(--spacing-lg);
                        border-top: 1px solid var(--color-border);
                        justify-content: flex-end;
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

                    .type-badge, .language-badge {
                        padding: 4px 10px;
                        border-radius: var(--radius-sm);
                        font-size: var(--font-size-sm);
                        background: var(--color-bg-hover);
                        color: var(--color-text-secondary);
                        font-weight: 600;
                    }

                    @media (max-width: 768px) {
                        .modal-content {
                            max-height: 95vh;
                        }

                        .info-grid {
                            grid-template-columns: 1fr;
                        }

                        .modal-footer {
                            flex-wrap: wrap;
                        }
                    }
                `}</style>
            </div>
        </div>
    )
}

export default IncidentDetailModal
