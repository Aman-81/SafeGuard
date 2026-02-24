import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import IncidentDetailModal from '../components/IncidentDetailModal'

function IncidentFeed() {
    const [searchParams, setSearchParams] = useSearchParams()
    const [incidents, setIncidents] = useState([])
    const [loading, setLoading] = useState(true)
    const [selectedIncident, setSelectedIncident] = useState(null)

    // Filters
    const [filters, setFilters] = useState({
        severity: searchParams.get('severity') || '',
        type: searchParams.get('type') || '',
        status: searchParams.get('status') || '',
        language: searchParams.get('language') || ''
    })

    useEffect(() => {
        loadIncidents()
        const interval = setInterval(loadIncidents, 3000) // Refresh every 3 seconds
        return () => clearInterval(interval)
    }, [filters])

    const loadIncidents = async () => {
        try {
            const params = new URLSearchParams()
            if (filters.severity) params.append('severity', filters.severity)
            if (filters.type) params.append('type', filters.type)
            if (filters.status) params.append('status', filters.status)
            if (filters.language) params.append('language', filters.language)

            const response = await fetch(`http://localhost:3000/api/incidents?${params}`)
            const data = await response.json()
            setIncidents(data)
            setLoading(false)
        } catch (error) {
            console.error('Error loading incidents:', error)
            // Use dummy data as fallback
            const dummyIncidents = [
                {
                    id: 'INC_001',
                    severity: 9,
                    type: 'Cyberbullying',
                    language: 'English',
                    status: 'new',
                    timestamp: new Date(Date.now() - 1000 * 60 * 15),
                    evidence: { messages: [{ text: 'You\'re so stupid, nobody likes you. Why don\'t you just leave?' }] },
                    detectedPatterns: [{ type: 'Personal Attack' }, { type: 'Exclusion' }],
                    aggressor: { name: 'Anonymous User' },
                    isMultilingual: false
                },
                {
                    id: 'INC_002',
                    severity: 8,
                    type: 'Hate Speech',
                    language: 'Spanish',
                    status: 'new',
                    timestamp: new Date(Date.now() - 1000 * 60 * 30),
                    evidence: { messages: [{ text: 'Eres un perdedor, nadie te quiere aquí. Vete de una vez.' }] },
                    detectedPatterns: [{ type: 'Hate Speech' }, { type: 'Exclusion' }],
                    aggressor: { name: 'User_4523' },
                    isMultilingual: false
                },
                {
                    id: 'INC_003',
                    severity: 9,
                    type: 'Threat',
                    language: 'English',
                    status: 'reviewed',
                    timestamp: new Date(Date.now() - 1000 * 60 * 45),
                    evidence: { messages: [{ text: 'I\'m going to make your life miserable. Watch your back.' }] },
                    detectedPatterns: [{ type: 'Threat' }, { type: 'Intimidation' }],
                    aggressor: { name: 'ToxicGamer99' },
                    isMultilingual: false
                },
                {
                    id: 'INC_004',
                    severity: 6,
                    type: 'Bullying',
                    language: 'English',
                    status: 'new',
                    timestamp: new Date(Date.now() - 1000 * 60 * 60),
                    evidence: { messages: [{ text: 'Haha look at this loser, can\'t even get a simple question right' }] },
                    detectedPatterns: [{ type: 'Mockery' }, { type: 'Public Humiliation' }],
                    aggressor: { name: 'CoolKid123' },
                    isMultilingual: false
                },
                {
                    id: 'INC_005',
                    severity: 7,
                    type: 'Harassment',
                    language: 'Hindi',
                    status: 'escalated',
                    timestamp: new Date(Date.now() - 1000 * 60 * 90),
                    evidence: { messages: [{ text: 'तुम बहुत बेकार हो, कोई तुम्हारे साथ नहीं रहना चाहता' }] },
                    detectedPatterns: [{ type: 'Personal Attack' }, { type: 'Social Exclusion' }],
                    aggressor: { name: 'User_7821' },
                    isMultilingual: false
                },
                {
                    id: 'INC_006',
                    severity: 5,
                    type: 'Exclusion',
                    language: 'English',
                    status: 'reviewed',
                    timestamp: new Date(Date.now() - 1000 * 60 * 120),
                    evidence: { messages: [{ text: 'Don\'t invite them to the party, nobody wants them there anyway' }] },
                    detectedPatterns: [{ type: 'Social Exclusion' }, { type: 'Group Bullying' }],
                    aggressor: { name: 'PopularKid' },
                    isMultilingual: false
                },
                {
                    id: 'INC_007',
                    severity: 8,
                    type: 'Cyberbullying',
                    language: 'Japanese',
                    status: 'new',
                    timestamp: new Date(Date.now() - 1000 * 60 * 150),
                    evidence: { messages: [{ text: 'お前は本当に役立たずだな。誰もお前のことなんか気にしていない' }] },
                    detectedPatterns: [{ type: 'Personal Attack' }, { type: 'Worthlessness' }],
                    aggressor: { name: 'User_9012' },
                    isMultilingual: false
                },
                {
                    id: 'INC_008',
                    severity: 4,
                    type: 'Harassment',
                    language: 'English',
                    status: 'resolved',
                    timestamp: new Date(Date.now() - 1000 * 60 * 180),
                    evidence: { messages: [{ text: 'Why do you even try? You always fail at everything' }] },
                    detectedPatterns: [{ type: 'Discouragement' }, { type: 'Mockery' }],
                    aggressor: { name: 'MeanUser' },
                    isMultilingual: false
                },
                {
                    id: 'INC_009',
                    severity: 7,
                    type: 'Hate Speech',
                    language: 'Korean',
                    status: 'new',
                    timestamp: new Date(Date.now() - 1000 * 60 * 210),
                    evidence: { messages: [{ text: '너는 정말 쓸모없어. 아무도 너를 좋아하지 않아' }] },
                    detectedPatterns: [{ type: 'Hate Speech' }, { type: 'Personal Attack' }],
                    aggressor: { name: 'User_3456' },
                    isMultilingual: false
                },
                {
                    id: 'INC_010',
                    severity: 6,
                    type: 'Bullying',
                    language: 'English',
                    status: 'reviewed',
                    timestamp: new Date(Date.now() - 1000 * 60 * 240),
                    evidence: { messages: [{ text: 'Everyone thinks you\'re weird. Just stay away from us' }] },
                    detectedPatterns: [{ type: 'Social Exclusion' }, { type: 'Group Pressure' }],
                    aggressor: { name: 'GroupLeader' },
                    isMultilingual: false
                }
            ]

            // Apply filters to dummy data
            let filteredIncidents = dummyIncidents
            if (filters.severity) {
                const severityMap = {
                    'critical': (s) => s >= 8,
                    'high': (s) => s >= 5 && s < 8,
                    'medium': (s) => s >= 3 && s < 5,
                    'low': (s) => s < 3
                }
                filteredIncidents = filteredIncidents.filter(i => severityMap[filters.severity](i.severity))
            }
            if (filters.type) {
                filteredIncidents = filteredIncidents.filter(i => i.type === filters.type)
            }
            if (filters.status) {
                filteredIncidents = filteredIncidents.filter(i => i.status === filters.status)
            }
            if (filters.language) {
                filteredIncidents = filteredIncidents.filter(i => i.language === filters.language)
            }

            setIncidents(filteredIncidents)
            setLoading(false)
        }
    }

    const updateFilter = (key, value) => {
        const newFilters = { ...filters, [key]: value }
        setFilters(newFilters)

        // Update URL params
        const params = new URLSearchParams()
        Object.entries(newFilters).forEach(([k, v]) => {
            if (v) params.set(k, v)
        })
        setSearchParams(params)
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

    return (
        <div className="container incident-feed">
            <div className="feed-header">
                <div>
                    <h2 className="page-title">Incident Feed</h2>
                    <p className="page-subtitle">All detected harassment incidents</p>
                </div>
                <div className="incident-count">
                    {incidents.length} {incidents.length === 1 ? 'incident' : 'incidents'}
                </div>
            </div>

            {/* Filters */}
            <div className="filters-bar">
                <div className="filter-group">
                    <label>Severity</label>
                    <select
                        value={filters.severity}
                        onChange={(e) => updateFilter('severity', e.target.value)}
                        className="filter-select"
                    >
                        <option value="">All</option>
                        <option value="critical">Critical (8-10)</option>
                        <option value="high">High (5-7)</option>
                        <option value="medium">Medium (3-4)</option>
                        <option value="low">Low (1-2)</option>
                    </select>
                </div>

                <div className="filter-group">
                    <label>Type</label>
                    <select
                        value={filters.type}
                        onChange={(e) => updateFilter('type', e.target.value)}
                        className="filter-select"
                    >
                        <option value="">All</option>
                        <option value="Harassment">Harassment</option>
                        <option value="Threat">Threat</option>
                        <option value="Bullying">Bullying</option>
                        <option value="Exclusion">Exclusion</option>
                        <option value="Hate Speech">Hate Speech</option>
                    </select>
                </div>

                <div className="filter-group">
                    <label>Status</label>
                    <select
                        value={filters.status}
                        onChange={(e) => updateFilter('status', e.target.value)}
                        className="filter-select"
                    >
                        <option value="">All</option>
                        <option value="new">New</option>
                        <option value="reviewed">Reviewed</option>
                        <option value="escalated">Escalated</option>
                        <option value="resolved">Resolved</option>
                    </select>
                </div>

                <div className="filter-group">
                    <label>Language</label>
                    <select
                        value={filters.language}
                        onChange={(e) => updateFilter('language', e.target.value)}
                        className="filter-select"
                    >
                        <option value="">All</option>
                        <option value="English">English</option>
                        <option value="Hindi">Hindi</option>
                        <option value="Japanese">Japanese</option>
                        <option value="Korean">Korean</option>
                        <option value="Bengali">Bengali</option>
                        <option value="Indonesian">Indonesian</option>
                    </select>
                </div>

                {(filters.severity || filters.type || filters.status || filters.language) && (
                    <button
                        className="btn btn-sm btn-outline"
                        onClick={() => {
                            setFilters({ severity: '', type: '', status: '', language: '' })
                            setSearchParams({})
                        }}
                    >
                        Clear Filters
                    </button>
                )}
            </div>

            {/* Incident List */}
            {loading ? (
                <div className="loading-state">
                    <div className="spinner"></div>
                    <p>Loading incidents...</p>
                </div>
            ) : incidents.length === 0 ? (
                <div className="empty-state">
                    <p>No incidents found matching your filters</p>
                </div>
            ) : (
                <div className="incidents-list">
                    {incidents.map(incident => (
                        <div
                            key={incident.id}
                            className="incident-card"
                            onClick={() => setSelectedIncident(incident)}
                        >
                            <div
                                className="incident-border"
                                style={{ backgroundColor: getSeverityColor(incident.severity) }}
                            ></div>

                            <div className="incident-main">
                                <div className="incident-header">
                                    <div className="incident-meta">
                                        <span className="incident-id">{incident.id}</span>
                                        <span className="incident-timestamp">
                                            {new Date(incident.timestamp).toLocaleString()}
                                        </span>
                                    </div>
                                    <span className={`status-badge ${incident.status}`}>
                                        {incident.status}
                                    </span>
                                </div>

                                <div className="incident-badges">
                                    <span className={`severity-badge ${getSeverityLabel(incident.severity).toLowerCase()}`}>
                                        {getSeverityLabel(incident.severity)} ({incident.severity}/10)
                                    </span>
                                    <span className="type-badge">{incident.type}</span>
                                    <span className="language-badge">🌐 {incident.language}</span>
                                    {incident.isMultilingual && (
                                        <span className="multilingual-badge">🔤 Multilingual</span>
                                    )}
                                </div>

                                <div className="incident-content-preview">
                                    <p className="message-preview">
                                        "{incident.evidence.messages[0]?.text.substring(0, 150)}..."
                                    </p>
                                    {incident.detectedPatterns.length > 0 && (
                                        <div className="patterns-preview">
                                            <span className="patterns-label">Detected patterns:</span>
                                            {incident.detectedPatterns.slice(0, 3).map((pattern, idx) => (
                                                <span key={idx} className="pattern-tag">
                                                    {pattern.type}
                                                </span>
                                            ))}
                                            {incident.detectedPatterns.length > 3 && (
                                                <span className="pattern-tag">
                                                    +{incident.detectedPatterns.length - 3} more
                                                </span>
                                            )}
                                        </div>
                                    )}
                                </div>

                                <div className="incident-footer">
                                    <div className="incident-participants">
                                        <span className="participant">
                                            👤 {incident.aggressor?.name || 'Unknown'}
                                        </span>
                                    </div>
                                    <button className="btn btn-sm btn-primary">
                                        View Details →
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Incident Detail Modal */}
            {selectedIncident && (
                <IncidentDetailModal
                    incident={selectedIncident}
                    onClose={() => setSelectedIncident(null)}
                    onUpdate={loadIncidents}
                />
            )}

            <style jsx>{`
                .incident-feed {
                    max-width: 1200px;
                    padding: var(--spacing-xl) 0;
                }

                .feed-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                    margin-bottom: var(--spacing-lg);
                }

                .incident-count {
                    font-size: var(--font-size-lg);
                    font-weight: 600;
                    color: var(--color-text-muted);
                }

                .filters-bar {
                    display: flex;
                    gap: var(--spacing-md);
                    flex-wrap: wrap;
                    padding: var(--spacing-lg);
                    background: var(--color-bg-card);
                    border: 1px solid var(--color-border);
                    border-radius: var(--radius-lg);
                    margin-bottom: var(--spacing-xl);
                }

                .filter-group {
                    display: flex;
                    flex-direction: column;
                    gap: var(--spacing-xs);
                }

                .filter-group label {
                    font-size: var(--font-size-xs);
                    font-weight: 600;
                    color: var(--color-text-muted);
                    text-transform: uppercase;
                }

                .filter-select {
                    padding: var(--spacing-sm) var(--spacing-md);
                    background: var(--color-bg-secondary);
                    border: 1px solid var(--color-border);
                    border-radius: var(--radius-md);
                    color: var(--color-text-primary);
                    font-size: var(--font-size-sm);
                    cursor: pointer;
                }

                .incidents-list {
                    display: flex;
                    flex-direction: column;
                    gap: var(--spacing-md);
                }

                .incident-card {
                    display: flex;
                    background: var(--color-bg-card);
                    border: 1px solid var(--color-border);
                    border-radius: var(--radius-lg);
                    overflow: hidden;
                    cursor: pointer;
                    transition: all var(--transition-fast);
                }

                .incident-card:hover {
                    transform: translateX(4px);
                    box-shadow: var(--shadow-lg);
                    border-color: var(--color-primary);
                }

                .incident-border {
                    width: 6px;
                    flex-shrink: 0;
                }

                .incident-main {
                    flex: 1;
                    padding: var(--spacing-lg);
                }

                .incident-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                    margin-bottom: var(--spacing-md);
                }

                .incident-meta {
                    display: flex;
                    flex-direction: column;
                    gap: var(--spacing-xs);
                }

                .incident-id {
                    font-family: 'JetBrains Mono', monospace;
                    font-size: var(--font-size-sm);
                    font-weight: 600;
                    color: var(--color-text-primary);
                }

                .incident-timestamp {
                    font-size: var(--font-size-xs);
                    color: var(--color-text-muted);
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

                .incident-badges {
                    display: flex;
                    gap: var(--spacing-sm);
                    flex-wrap: wrap;
                    margin-bottom: var(--spacing-md);
                }

                .severity-badge, .type-badge, .language-badge, .multilingual-badge {
                    padding: 4px 10px;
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

                .type-badge {
                    background: var(--color-bg-hover);
                    color: var(--color-text-secondary);
                }

                .language-badge, .multilingual-badge {
                    background: rgba(139, 92, 246, 0.2);
                    color: #8b5cf6;
                }

                .incident-content-preview {
                    margin-bottom: var(--spacing-md);
                }

                .message-preview {
                    font-size: var(--font-size-sm);
                    color: var(--color-text-secondary);
                    line-height: 1.6;
                    margin: 0 0 var(--spacing-sm) 0;
                    font-style: italic;
                }

                .patterns-preview {
                    display: flex;
                    gap: var(--spacing-xs);
                    flex-wrap: wrap;
                    align-items: center;
                }

                .patterns-label {
                    font-size: var(--font-size-xs);
                    color: var(--color-text-muted);
                    font-weight: 600;
                }

                .pattern-tag {
                    padding: 2px 8px;
                    background: rgba(220, 38, 38, 0.15);
                    color: var(--color-danger);
                    border-radius: var(--radius-sm);
                    font-size: var(--font-size-xs);
                }

                .incident-footer {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                .incident-participants {
                    display: flex;
                    gap: var(--spacing-md);
                }

                .participant {
                    font-size: var(--font-size-sm);
                    color: var(--color-text-muted);
                }

                .loading-state, .empty-state {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    min-height: 300px;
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

                @media (max-width: 768px) {
                    .filters-bar {
                        flex-direction: column;
                    }

                    .filter-group {
                        width: 100%;
                    }
                }
            `}</style>
        </div>
    )
}

export default IncidentFeed
