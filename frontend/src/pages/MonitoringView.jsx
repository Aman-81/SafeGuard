import { useState, useEffect, useRef } from 'react'
import { API } from '../services/api'
import { WebSocketService } from '../services/websocket'

function MonitoringView() {
    const [messages, setMessages] = useState([])
    const [isSimulationRunning, setIsSimulationRunning] = useState(false)
    const [selectedUser, setSelectedUser] = useState('student-1')
    const [messageText, setMessageText] = useState('')
    const [users, setUsers] = useState([])
    const messagesEndRef = useRef(null)

    useEffect(() => {
        loadUsers()
        loadMessages()

        // Listen for new incidents in real-time
        WebSocketService.onIncident((data) => {
            if (data.message) {
                setMessages(prev => [...prev, {
                    ...data.message,
                    analysis: data.analysis
                }])
            }
        })
    }, [])

    useEffect(() => {
        scrollToBottom()
    }, [messages])

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }

    const loadUsers = async () => {
        try {
            const data = await API.getChatUsers()
            setUsers(data)
        } catch (error) {
            console.error('Error loading users:', error)
        }
    }

    const loadMessages = async () => {
        try {
            const data = await API.getChatMessages(50)
            setMessages(data)
        } catch (error) {
            console.error('Error loading messages:', error)
        }
    }

    const toggleSimulation = async () => {
        try {
            if (isSimulationRunning) {
                await API.stopSimulation()
                setIsSimulationRunning(false)
            } else {
                await API.startSimulation()
                setIsSimulationRunning(true)
            }
        } catch (error) {
            console.error('Error toggling simulation:', error)
        }
    }

    const sendMessage = async (e) => {
        e.preventDefault()
        if (!messageText.trim()) return

        try {
            await API.sendChatMessage(selectedUser, messageText)
            setMessageText('')
        } catch (error) {
            console.error('Error sending message:', error)
        }
    }

    const getSeverityClass = (analysis) => {
        if (!analysis || !analysis.isFlagged) return ''
        const severity = analysis.severity
        if (severity >= 8) return 'severity-critical'
        if (severity >= 5) return 'severity-high'
        if (severity >= 3) return 'severity-medium'
        return 'severity-low'
    }

    return (
        <div className="container monitoring-view">
            <div className="monitoring-header">
                <div>
                    <h2 className="page-title">Live Monitoring</h2>
                    <p className="page-subtitle">Real-time chat monitoring and analysis</p>
                </div>
                <div className="header-actions">
                    <button
                        className={`btn ${isSimulationRunning ? 'btn-danger' : 'btn-success'}`}
                        onClick={toggleSimulation}
                    >
                        {isSimulationRunning ? (
                            <><span>⏸️</span> Stop Simulation</>
                        ) : (
                            <><span>▶️</span> Start Simulation</>
                        )}
                    </button>
                </div>
            </div>

            <div className="monitoring-container">
                {/* Chat Messages */}
                <div className="chat-panel">
                    <div className="chat-header">
                        <h3>Chat Messages</h3>
                        <span className="message-count">{messages.length} messages</span>
                    </div>

                    <div className="chat-messages">
                        {messages.map((msg, index) => (
                            <div
                                key={msg.id || index}
                                className={`message ${getSeverityClass(msg.analysis)}`}
                            >
                                <div className="message-header">
                                    <div className="message-sender">
                                        <div className="sender-avatar">
                                            {msg.sender?.name?.[0] || 'U'}
                                        </div>
                                        <span className="sender-name">{msg.sender?.name || 'Unknown'}</span>
                                    </div>
                                    <span className="message-time">
                                        {new Date(msg.timestamp).toLocaleTimeString()}
                                    </span>
                                </div>

                                <div className="message-body">
                                    <p className="message-text">{msg.text}</p>

                                    {msg.analysis && msg.analysis.isFlagged && (
                                        <div className="message-alert">
                                            <span className="alert-icon">⚠️</span>
                                            <div className="alert-content">
                                                <strong>Flagged Content</strong>
                                                <span className="alert-severity">
                                                    Severity: {msg.analysis.severity}/10 - {msg.analysis.incidentType}
                                                </span>
                                                {msg.analysis.detectedPatterns && msg.analysis.detectedPatterns.length > 0 && (
                                                    <div className="alert-patterns">
                                                        {msg.analysis.detectedPatterns.map((p, i) => (
                                                            <span key={i} className="pattern-badge">
                                                                {p.type}: "{p.match}"
                                                            </span>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Send Message Form */}
                    <form className="chat-input-form" onSubmit={sendMessage}>
                        <select
                            className="input user-select"
                            value={selectedUser}
                            onChange={(e) => setSelectedUser(e.target.value)}
                        >
                            {users.map(user => (
                                <option key={user.id} value={user.id}>
                                    {user.name}
                                </option>
                            ))}
                        </select>
                        <input
                            type="text"
                            className="input message-input"
                            placeholder="Type a test message..."
                            value={messageText}
                            onChange={(e) => setMessageText(e.target.value)}
                        />
                        <button type="submit" className="btn btn-primary">
                            Send
                        </button>
                    </form>
                </div>

                {/* Info Panel */}
                <div className="info-panel">
                    <div className="card">
                        <h4>Monitoring Status</h4>
                        <div className="status-item">
                            <span className="status-label">Simulation:</span>
                            <span className={`status-value ${isSimulationRunning ? 'active' : 'inactive'}`}>
                                {isSimulationRunning ? 'Running' : 'Stopped'}
                            </span>
                        </div>
                        <div className="status-item">
                            <span className="status-label">Messages Monitored:</span>
                            <span className="status-value">{messages.length}</span>
                        </div>
                        <div className="status-item">
                            <span className="status-label">Flagged:</span>
                            <span className="status-value danger">
                                {messages.filter(m => m.analysis?.isFlagged).length}
                            </span>
                        </div>
                    </div>

                    <div className="card mt-lg">
                        <h4>Severity Legend</h4>
                        <div className="legend-item">
                            <div className="legend-color severity-critical"></div>
                            <span>Critical (8-10)</span>
                        </div>
                        <div className="legend-item">
                            <div className="legend-color severity-high"></div>
                            <span>High (5-7)</span>
                        </div>
                        <div className="legend-item">
                            <div className="legend-color severity-medium"></div>
                            <span>Medium (3-4)</span>
                        </div>
                        <div className="legend-item">
                            <div className="legend-color severity-low"></div>
                            <span>Low (1-2)</span>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
        .monitoring-view {
          max-width: 1600px;
        }

        .monitoring-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: var(--spacing-xl);
        }

        .header-actions {
          display: flex;
          gap: var(--spacing-md);
        }

        .monitoring-container {
          display: grid;
          grid-template-columns: 1fr 350px;
          gap: var(--spacing-xl);
        }

        .chat-panel {
          background: var(--color-bg-card);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          display: flex;
          flex-direction: column;
          height: calc(100vh - 250px);
        }

        .chat-header {
          padding: var(--spacing-lg);
          border-bottom: 1px solid var(--color-border);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .chat-header h3 {
          margin: 0;
          font-size: var(--font-size-lg);
        }

        .message-count {
          font-size: var(--font-size-sm);
          color: var(--color-text-muted);
        }

        .chat-messages {
          flex: 1;
          overflow-y: auto;
          padding: var(--spacing-lg);
          display: flex;
          flex-direction: column;
          gap: var(--spacing-md);
        }

        .message {
          padding: var(--spacing-md);
          border-radius: var(--radius-md);
          background: var(--color-bg-secondary);
          border: 1px solid var(--color-border);
          transition: all var(--transition-fast);
          animation: fadeIn 0.3s ease-out;
        }

        .message.severity-critical {
          border-left: 4px solid var(--color-severity-critical);
          background: rgba(220, 38, 38, 0.05);
        }

        .message.severity-high {
          border-left: 4px solid var(--color-severity-high);
          background: rgba(249, 115, 22, 0.05);
        }

        .message.severity-medium {
          border-left: 4px solid var(--color-severity-medium);
          background: rgba(245, 158, 11, 0.05);
        }

        .message.severity-low {
          border-left: 4px solid var(--color-severity-low);
          background: rgba(16, 185, 129, 0.05);
        }

        .message-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: var(--spacing-sm);
        }

        .message-sender {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
        }

        .sender-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: var(--gradient-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 700;
          font-size: var(--font-size-sm);
        }

        .sender-name {
          font-weight: 600;
          color: var(--color-text-primary);
        }

        .message-time {
          font-size: var(--font-size-xs);
          color: var(--color-text-muted);
        }

        .message-text {
          margin: 0;
          color: var(--color-text-secondary);
        }

        .message-alert {
          margin-top: var(--spacing-md);
          padding: var(--spacing-md);
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid var(--color-danger);
          border-radius: var(--radius-sm);
          display: flex;
          gap: var(--spacing-md);
        }

        .alert-icon {
          font-size: 1.5rem;
        }

        .alert-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: var(--spacing-xs);
        }

        .alert-content strong {
          color: var(--color-danger);
        }

        .alert-severity {
          font-size: var(--font-size-sm);
          color: var(--color-text-muted);
        }

        .alert-patterns {
          display: flex;
          flex-wrap: wrap;
          gap: var(--spacing-xs);
          margin-top: var(--spacing-sm);
        }

        .pattern-badge {
          font-size: var(--font-size-xs);
          padding: var(--spacing-xs) var(--spacing-sm);
          background: rgba(220, 38, 38, 0.2);
          color: var(--color-danger);
          border-radius: var(--radius-sm);
        }

        .chat-input-form {
          padding: var(--spacing-lg);
          border-top: 1px solid var(--color-border);
          display: flex;
          gap: var(--spacing-md);
        }

        .user-select {
          flex: 0 0 150px;
        }

        .message-input {
          flex: 1;
        }

        .info-panel {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-lg);
        }

        .info-panel .card {
          padding: var(--spacing-lg);
        }

        .info-panel h4 {
          margin: 0 0 var(--spacing-md) 0;
          font-size: var(--font-size-base);
        }

        .status-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: var(--spacing-sm) 0;
          border-bottom: 1px solid var(--color-border);
        }

        .status-item:last-child {
          border-bottom: none;
        }

        .status-label {
          font-size: var(--font-size-sm);
          color: var(--color-text-muted);
        }

        .status-value {
          font-weight: 600;
          color: var(--color-text-primary);
        }

        .status-value.active {
          color: var(--color-success);
        }

        .status-value.inactive {
          color: var(--color-text-muted);
        }

        .status-value.danger {
          color: var(--color-danger);
        }

        .legend-item {
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
          padding: var(--spacing-sm) 0;
          font-size: var(--font-size-sm);
        }

        .legend-color {
          width: 24px;
          height: 24px;
          border-radius: var(--radius-sm);
        }

        @media (max-width: 1024px) {
          .monitoring-container {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
        </div>
    )
}

export default MonitoringView
