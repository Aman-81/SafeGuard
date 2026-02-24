import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'

function StudentProfile() {
    const { id } = useParams()
    const [student, setStudent] = useState(null)
    const [timeline, setTimeline] = useState([])
    const [contacts, setContacts] = useState([])
    const [loading, setLoading] = useState(true)
    const [newNote, setNewNote] = useState('')
    const [activeTab, setActiveTab] = useState('overview')
    const [caseStatus, setCaseStatus] = useState('in-progress')

    useEffect(() => {
        fetchStudentData()
    }, [id])

    const fetchStudentData = async () => {
        try {
            const [studentRes, timelineRes, contactsRes] = await Promise.all([
                fetch(`http://localhost:3000/api/students/${id}`),
                fetch(`http://localhost:3000/api/students/${id}/timeline`),
                fetch(`http://localhost:3000/api/students/${id}/contacts`)
            ])

            const studentData = await studentRes.json()
            const timelineData = await timelineRes.json()
            const contactsData = await contactsRes.json()

            setStudent(studentData)
            setTimeline(timelineData)
            setContacts(contactsData)
        } catch (error) {
            console.error('Error fetching student data:', error)
            // Use dummy data as fallback
            const dummyStudents = {
                'STU001': {
                    id: 'STU001',
                    studentId: 'STU001',
                    name: 'Alex Johnson',
                    grade: '9th Grade',
                    age: 14,
                    email: 'alex.johnson@school.edu',
                    riskLevel: 'high',
                    assignedCounselor: 'Dr. Sarah Johnson',
                    enrollmentDate: new Date('2023-09-01'),
                    lastContact: new Date('2024-12-13'),
                    incidentCount: 5,
                    contactCount: 3,
                    status: 'active',
                    notes: [
                        { id: 'N1', counselor: 'Dr. Sarah Johnson', content: 'Student showing signs of stress. Recommended follow-up session.', timestamp: new Date('2024-12-10'), type: 'general' },
                        { id: 'N2', counselor: 'Dr. Sarah Johnson', content: 'Met with parents. They are aware of the situation.', timestamp: new Date('2024-12-12'), type: 'progress' }
                    ]
                },
                'STU002': {
                    id: 'STU002',
                    studentId: 'STU002',
                    name: 'Emma Davis',
                    grade: '10th Grade',
                    age: 15,
                    email: 'emma.davis@school.edu',
                    riskLevel: 'medium',
                    assignedCounselor: 'Mr. Michael Chen',
                    enrollmentDate: new Date('2022-09-01'),
                    lastContact: new Date('2024-12-12'),
                    incidentCount: 2,
                    contactCount: 4,
                    status: 'active',
                    notes: [
                        { id: 'N1', counselor: 'Mr. Michael Chen', content: 'Student is doing well. Continue monitoring.', timestamp: new Date('2024-12-08'), type: 'general' }
                    ]
                },
                'STU003': {
                    id: 'STU003',
                    studentId: 'STU003',
                    name: 'Michael Brown',
                    grade: '8th Grade',
                    age: 13,
                    email: 'michael.brown@school.edu',
                    riskLevel: 'low',
                    assignedCounselor: 'Dr. Sarah Johnson',
                    enrollmentDate: new Date('2023-09-01'),
                    lastContact: new Date('2024-12-10'),
                    incidentCount: 1,
                    contactCount: 1,
                    status: 'active',
                    notes: []
                },
                'STU004': {
                    id: 'STU004',
                    studentId: 'STU004',
                    name: 'Sophia Martinez',
                    grade: '11th Grade',
                    age: 16,
                    email: 'sophia.martinez@school.edu',
                    riskLevel: 'critical',
                    assignedCounselor: 'Ms. Emily Rodriguez',
                    enrollmentDate: new Date('2021-09-01'),
                    lastContact: new Date('2024-12-14'),
                    incidentCount: 8,
                    contactCount: 6,
                    status: 'active',
                    notes: [
                        { id: 'N1', counselor: 'Ms. Emily Rodriguez', content: 'Urgent: Student experiencing severe cyberbullying. Escalated to administration.', timestamp: new Date('2024-12-13'), type: 'incident' },
                        { id: 'N2', counselor: 'Ms. Emily Rodriguez', content: 'Daily check-ins scheduled. Parents notified.', timestamp: new Date('2024-12-14'), type: 'progress' }
                    ]
                },
                'STU005': {
                    id: 'STU005',
                    studentId: 'STU005',
                    name: 'James Wilson',
                    grade: '9th Grade',
                    age: 14,
                    email: 'james.wilson@school.edu',
                    riskLevel: 'low',
                    assignedCounselor: 'Mr. Michael Chen',
                    enrollmentDate: new Date('2023-09-01'),
                    lastContact: null,
                    incidentCount: 0,
                    contactCount: 0,
                    status: 'active',
                    notes: []
                }
            }

            const dummyContacts = {
                'STU001': [
                    { id: 'C1', type: 'chat', counselor: 'Dr. Sarah Johnson', timestamp: new Date('2024-12-13'), duration: 15, notes: 'Discussed recent incident' },
                    { id: 'C2', type: 'video', counselor: 'Dr. Sarah Johnson', timestamp: new Date('2024-12-10'), duration: 30, notes: 'Weekly check-in' }
                ],
                'STU002': [
                    { id: 'C1', type: 'chat', counselor: 'Mr. Michael Chen', timestamp: new Date('2024-12-12'), duration: 10, notes: 'Quick follow-up' }
                ],
                'STU003': [
                    { id: 'C1', type: 'chat', counselor: 'Dr. Sarah Johnson', timestamp: new Date('2024-12-10'), duration: 5, notes: 'Initial contact' }
                ],
                'STU004': [
                    { id: 'C1', type: 'video', counselor: 'Ms. Emily Rodriguez', timestamp: new Date('2024-12-14'), duration: 45, notes: 'Crisis intervention' },
                    { id: 'C2', type: 'chat', counselor: 'Ms. Emily Rodriguez', timestamp: new Date('2024-12-13'), duration: 20, notes: 'Emergency response' }
                ],
                'STU005': []
            }

            const student = dummyStudents[id]
            if (student) {
                setStudent(student)
                setContacts(dummyContacts[id] || [])

                // Create timeline from contacts and notes
                const timelineEvents = []
                dummyContacts[id]?.forEach(contact => {
                    timelineEvents.push({ type: 'contact', timestamp: contact.timestamp, data: contact })
                })
                student.notes?.forEach(note => {
                    timelineEvents.push({ type: 'note', timestamp: note.timestamp, data: note })
                })
                timelineEvents.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
                setTimeline(timelineEvents)
            }
        } finally {
            setLoading(false)
        }
    }

    const handleAddNote = async () => {
        if (!newNote.trim()) return

        try {
            await fetch(`http://localhost:3000/api/students/${id}/notes`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    counselor: 'Dr. Sarah Johnson',
                    content: newNote,
                    type: 'general'
                })
            })

            setNewNote('')
            fetchStudentData() // Refresh data
        } catch (error) {
            console.error('Error adding note:', error)
        }
    }

    const getRiskColor = (risk) => {
        switch (risk) {
            case 'critical': return '#dc2626'
            case 'high': return '#ea580c'
            case 'medium': return '#f59e0b'
            case 'low': return '#10b981'
            default: return '#6b7280'
        }
    }

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
                <p>Loading student profile...</p>
            </div>
        )
    }

    if (!student) {
        return <div className="error-container">Student not found</div>
    }

    return (
        <div className="container student-profile">
            {/* Back Button */}
            <Link to="/students" className="back-link">
                ← Back to Students
            </Link>

            {/* Student Header */}
            <div className="profile-header">
                <div className="header-left">
                    <div className="student-avatar-large">
                        {student.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="student-details">
                        <h1 className="student-name">{student.name}</h1>
                        <p className="student-meta">{student.grade} • {student.age} years old</p>
                        <p className="student-email">📧 {student.email}</p>
                        <p className="student-id">ID: {student.id}</p>
                    </div>
                </div>
                <div className="header-right">
                    <div
                        className="risk-badge-large"
                        style={{ background: getRiskColor(student.riskLevel) }}
                    >
                        {student.riskLevel.toUpperCase()} RISK
                    </div>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="quick-stats">
                <div className="stat-card">
                    <span className="stat-icon">🚨</span>
                    <div>
                        <p className="stat-value">{student.incidentCount}</p>
                        <p className="stat-label">Total Incidents</p>
                    </div>
                </div>
                <div className="stat-card">
                    <span className="stat-icon">💬</span>
                    <div>
                        <p className="stat-value">{student.contactCount}</p>
                        <p className="stat-label">Contacts</p>
                    </div>
                </div>
                <div className="stat-card">
                    <span className="stat-icon">👨‍⚕️</span>
                    <div>
                        <p className="stat-value">{student.assignedCounselor}</p>
                        <p className="stat-label">Assigned Counselor</p>
                    </div>
                </div>
                <div className="stat-card">
                    <span className="stat-icon">📅</span>
                    <div>
                        <p className="stat-value">
                            {student.lastContact
                                ? new Date(student.lastContact).toLocaleDateString()
                                : 'Never'}
                        </p>
                        <p className="stat-label">Last Contact</p>
                    </div>
                </div>
            </div>

            {/* Case Status Management */}
            <div className="case-status-section">
                <h3>📋 Case File Status</h3>
                <div className="status-controls">
                    <div className="status-selector">
                        <label>Current Status:</label>
                        <select
                            className="input status-dropdown"
                            value={caseStatus}
                            onChange={(e) => setCaseStatus(e.target.value)}
                        >
                            <option value="pending">🟡 Pending Review</option>
                            <option value="in-progress">🔵 In Progress</option>
                            <option value="escalated">🔴 Escalated</option>
                            <option value="resolved">🟢 Resolved</option>
                            <option value="monitoring">🟣 Monitoring</option>
                        </select>
                    </div>
                    <div className="status-info">
                        <p className="status-description">
                            {caseStatus === 'pending' && 'Case awaiting counselor review and assignment'}
                            {caseStatus === 'in-progress' && 'Actively working with student on this case'}
                            {caseStatus === 'escalated' && 'Case escalated to administration or external resources'}
                            {caseStatus === 'resolved' && 'Issue has been successfully resolved'}
                            {caseStatus === 'monitoring' && 'Situation resolved, continuing to monitor student'}
                        </p>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="tabs">
                <button
                    className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
                    onClick={() => setActiveTab('overview')}
                >
                    Overview
                </button>
                <button
                    className={`tab ${activeTab === 'timeline' ? 'active' : ''}`}
                    onClick={() => setActiveTab('timeline')}
                >
                    Timeline
                </button>
                <button
                    className={`tab ${activeTab === 'contacts' ? 'active' : ''}`}
                    onClick={() => setActiveTab('contacts')}
                >
                    Contact History
                </button>
                <button
                    className={`tab ${activeTab === 'notes' ? 'active' : ''}`}
                    onClick={() => setActiveTab('notes')}
                >
                    Notes
                </button>
            </div>

            {/* Tab Content */}
            <div className="tab-content">
                {activeTab === 'overview' && (
                    <div className="overview-content">
                        <div className="info-section">
                            <h3>Student Information</h3>
                            <div className="info-grid">
                                <div className="info-item">
                                    <label>Enrollment Date</label>
                                    <p>{new Date(student.enrollmentDate).toLocaleDateString()}</p>
                                </div>
                                <div className="info-item">
                                    <label>Status</label>
                                    <p className="status-badge">{student.status}</p>
                                </div>
                                <div className="info-item">
                                    <label>Risk Level</label>
                                    <p style={{ color: getRiskColor(student.riskLevel), fontWeight: 600 }}>
                                        {student.riskLevel.toUpperCase()}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="info-section">
                            <h3>Recent Activity</h3>
                            <p className="text-muted">
                                {student.incidentCount > 0
                                    ? `${student.incidentCount} incidents detected`
                                    : 'No incidents detected'}
                            </p>
                            <p className="text-muted">
                                {student.contactCount > 0
                                    ? `${student.contactCount} counselor contacts`
                                    : 'No counselor contacts yet'}
                            </p>
                        </div>
                    </div>
                )}

                {activeTab === 'timeline' && (
                    <div className="timeline-content">
                        {timeline.length === 0 ? (
                            <p className="empty-message">No timeline events yet</p>
                        ) : (
                            <div className="timeline">
                                {timeline.map((event, idx) => (
                                    <div key={idx} className="timeline-item">
                                        <div className="timeline-marker">
                                            {event.type === 'contact' ? '💬' : '📝'}
                                        </div>
                                        <div className="timeline-content-item">
                                            <div className="timeline-header">
                                                <strong>
                                                    {event.type === 'contact' ? 'Contact' : 'Note'}
                                                </strong>
                                                <span className="timeline-date">
                                                    {new Date(event.timestamp).toLocaleString()}
                                                </span>
                                            </div>
                                            {event.type === 'contact' && (
                                                <p>
                                                    {event.data.type} with {event.data.counselor}
                                                    {event.data.duration && ` (${event.data.duration} min)`}
                                                </p>
                                            )}
                                            {event.type === 'note' && (
                                                <p>{event.data.content}</p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'contacts' && (
                    <div className="contacts-content">
                        {contacts.length === 0 ? (
                            <p className="empty-message">No contact history yet</p>
                        ) : (
                            <div className="contacts-list">
                                {contacts.map(contact => (
                                    <div key={contact.id} className="contact-card">
                                        <div className="contact-icon">
                                            {contact.type === 'chat' ? '💬' :
                                                contact.type === 'video' ? '📹' : '📧'}
                                        </div>
                                        <div className="contact-details">
                                            <h4>{contact.type.toUpperCase()}</h4>
                                            <p>with {contact.counselor}</p>
                                            <p className="contact-date">
                                                {new Date(contact.timestamp).toLocaleString()}
                                            </p>
                                            {contact.duration && (
                                                <p className="contact-duration">
                                                    Duration: {contact.duration} minutes
                                                </p>
                                            )}
                                            {contact.notes && (
                                                <p className="contact-notes">{contact.notes}</p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'notes' && (
                    <div className="notes-content">
                        <div className="add-note-section">
                            <h3>Add New Note</h3>
                            <textarea
                                className="input"
                                placeholder="Enter counselor notes..."
                                value={newNote}
                                onChange={(e) => setNewNote(e.target.value)}
                                rows={4}
                            />
                            <button
                                className="btn btn-primary"
                                onClick={handleAddNote}
                                disabled={!newNote.trim()}
                            >
                                Add Note
                            </button>
                        </div>

                        <div className="notes-list">
                            <h3>Previous Notes</h3>
                            {student.notes.length === 0 ? (
                                <p className="empty-message">No notes yet</p>
                            ) : (
                                student.notes.map(note => (
                                    <div key={note.id} className="note-card">
                                        <div className="note-header">
                                            <strong>{note.counselor}</strong>
                                            <span className="note-date">
                                                {new Date(note.timestamp).toLocaleString()}
                                            </span>
                                        </div>
                                        <p className="note-content">{note.content}</p>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                )}
            </div>

            <style jsx>{`
                .student-profile {
                    max-width: 1200px;
                    padding: var(--spacing-xl) 0;
                }

                .back-link {
                    display: inline-flex;
                    align-items: center;
                    color: var(--color-primary);
                    text-decoration: none;
                    margin-bottom: var(--spacing-lg);
                    font-weight: 600;
                }

                .back-link:hover {
                    text-decoration: underline;
                }

                .profile-header {
                    background: var(--color-bg-card);
                    border: 1px solid var(--color-border);
                    border-radius: var(--radius-lg);
                    padding: var(--spacing-xl);
                    margin-bottom: var(--spacing-lg);
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                .header-left {
                    display: flex;
                    gap: var(--spacing-lg);
                    align-items: center;
                }

                .student-avatar-large {
                    width: 100px;
                    height: 100px;
                    border-radius: 50%;
                    background: var(--gradient-primary);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 2rem;
                    font-weight: 700;
                    color: white;
                }

                .student-details h1 {
                    margin: 0 0 var(--spacing-xs) 0;
                    font-size: var(--font-size-2xl);
                }

                .student-meta, .student-email, .student-id {
                    margin: var(--spacing-xs) 0;
                    color: var(--color-text-muted);
                    font-size: var(--font-size-sm);
                }

                .risk-badge-large {
                    padding: var(--spacing-md) var(--spacing-lg);
                    border-radius: var(--radius-md);
                    color: white;
                    font-weight: 700;
                    font-size: var(--font-size-sm);
                    letter-spacing: 1px;
                }

                .quick-stats {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: var(--spacing-md);
                    margin-bottom: var(--spacing-xl);
                }

                .stat-card {
                    background: var(--color-bg-card);
                    border: 1px solid var(--color-border);
                    border-radius: var(--radius-lg);
                    padding: var(--spacing-lg);
                    display: flex;
                    align-items: center;
                    gap: var(--spacing-md);
                }

                .stat-icon {
                    font-size: 2rem;
                }

                .stat-value {
                    font-size: var(--font-size-xl);
                    font-weight: 700;
                    margin: 0;
                }

                .stat-label {
                    font-size: var(--font-size-xs);
                    color: var(--color-text-muted);
                    margin: 0;
                }

                .tabs {
                    display: flex;
                    gap: var(--spacing-sm);
                    border-bottom: 2px solid var(--color-border);
                    margin-bottom: var(--spacing-lg);
                }

                .tab {
                    background: none;
                    border: none;
                    padding: var(--spacing-md) var(--spacing-lg);
                    color: var(--color-text-muted);
                    font-weight: 600;
                    cursor: pointer;
                    border-bottom: 2px solid transparent;
                    margin-bottom: -2px;
                    transition: all var(--transition-fast);
                }

                .tab:hover {
                    color: var(--color-text-primary);
                }

                .tab.active {
                    color: var(--color-primary);
                    border-bottom-color: var(--color-primary);
                }

                .tab-content {
                    background: var(--color-bg-card);
                    border: 1px solid var(--color-border);
                    border-radius: var(--radius-lg);
                    padding: var(--spacing-xl);
                }

                .info-section {
                    margin-bottom: var(--spacing-xl);
                }

                .info-section h3 {
                    margin: 0 0 var(--spacing-md) 0;
                }

                .info-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: var(--spacing-lg);
                }

                .info-item label {
                    display: block;
                    font-size: var(--font-size-sm);
                    color: var(--color-text-muted);
                    margin-bottom: var(--spacing-xs);
                }

                .info-item p {
                    margin: 0;
                    font-weight: 600;
                }

                .timeline {
                    display: flex;
                    flex-direction: column;
                    gap: var(--spacing-lg);
                }

                .timeline-item {
                    display: flex;
                    gap: var(--spacing-md);
                }

                .timeline-marker {
                    font-size: 1.5rem;
                    flex-shrink: 0;
                }

                .timeline-content-item {
                    flex: 1;
                    padding: var(--spacing-md);
                    background: var(--color-bg-secondary);
                    border-radius: var(--radius-md);
                }

                .timeline-header {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: var(--spacing-sm);
                }

                .timeline-date {
                    font-size: var(--font-size-xs);
                    color: var(--color-text-muted);
                }

                .contacts-list {
                    display: flex;
                    flex-direction: column;
                    gap: var(--spacing-md);
                }

                .contact-card {
                    display: flex;
                    gap: var(--spacing-md);
                    padding: var(--spacing-md);
                    background: var(--color-bg-secondary);
                    border-radius: var(--radius-md);
                }

                .contact-icon {
                    font-size: 2rem;
                }

                .contact-details h4 {
                    margin: 0 0 var(--spacing-xs) 0;
                }

                .contact-details p {
                    margin: var(--spacing-xs) 0;
                    font-size: var(--font-size-sm);
                }

                .contact-date {
                    color: var(--color-text-muted);
                }

                .add-note-section {
                    margin-bottom: var(--spacing-xl);
                }

                .add-note-section h3 {
                    margin: 0 0 var(--spacing-md) 0;
                }

                .notes-list h3 {
                    margin: 0 0 var(--spacing-md) 0;
                }

                .note-card {
                    padding: var(--spacing-md);
                    background: var(--color-bg-secondary);
                    border-radius: var(--radius-md);
                    margin-bottom: var(--spacing-md);
                }

                .note-header {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: var(--spacing-sm);
                }

                .note-date {
                    font-size: var(--font-size-xs);
                    color: var(--color-text-muted);
                }

                .note-content {
                    margin: 0;
                    line-height: 1.6;
                }

                .empty-message {
                    text-align: center;
                    color: var(--color-text-muted);
                    padding: var(--spacing-xl);
                }

                .text-muted {
                    color: var(--color-text-muted);
                }

                .loading-container, .error-container {
                    text-align: center;
                    padding: var(--spacing-2xl);
                }
            `}</style>
        </div>
    )
}

export default StudentProfile
