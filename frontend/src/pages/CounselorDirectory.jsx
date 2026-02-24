import { useState } from 'react'

function CounselorDirectory() {
    const [selectedCounselor, setSelectedCounselor] = useState(null)
    const [showChatModal, setShowChatModal] = useState(false)
    const [showVideoModal, setShowVideoModal] = useState(false)

    // Mock counselor data
    const counselors = [
        {
            id: 1,
            name: 'Dr. Sarah Johnson',
            role: 'School Counselor',
            specialty: 'Bullying & Mental Health',
            availability: 'Available',
            photo: '👩‍⚕️',
            email: 'sarah.johnson@school.edu',
            phone: '(555) 123-4567'
        },
        {
            id: 2,
            name: 'Mr. Michael Chen',
            role: 'School Counselor',
            specialty: 'Academic & Social Issues',
            availability: 'Available',
            photo: '👨‍🏫',
            email: 'michael.chen@school.edu',
            phone: '(555) 234-5678'
        },
        {
            id: 3,
            name: 'Ms. Emily Rodriguez',
            role: 'School Psychologist',
            specialty: 'Crisis Intervention',
            availability: 'Busy',
            photo: '👩‍💼',
            email: 'emily.rodriguez@school.edu',
            phone: '(555) 345-6789'
        }
    ]

    const teachers = [
        {
            id: 4,
            name: 'Mrs. Jennifer Williams',
            role: 'English Teacher',
            specialty: 'Student Support',
            availability: 'Available',
            photo: '👩‍🏫',
            email: 'jennifer.williams@school.edu'
        },
        {
            id: 5,
            name: 'Mr. David Martinez',
            role: 'Math Teacher',
            specialty: 'Student Mentoring',
            availability: 'Available',
            photo: '👨‍🏫',
            email: 'david.martinez@school.edu'
        },
        {
            id: 6,
            name: 'Ms. Lisa Anderson',
            role: 'Science Teacher',
            specialty: 'Peer Support',
            availability: 'Offline',
            photo: '👩‍🔬',
            email: 'lisa.anderson@school.edu'
        }
    ]

    const handleChat = (person) => {
        setSelectedCounselor(person)
        setShowChatModal(true)
    }

    const handleVideoCall = (person) => {
        setSelectedCounselor(person)
        setShowVideoModal(true)
    }

    const getStatusColor = (status) => {
        switch (status) {
            case 'Available': return '#10b981'
            case 'Busy': return '#f59e0b'
            case 'Offline': return '#6b7280'
            default: return '#6b7280'
        }
    }

    return (
        <div className="container counselor-directory">
            <div className="directory-header">
                <h2 className="page-title">Get Help from Our Team</h2>
                <p className="page-subtitle">
                    Connect with school counselors and teachers who are here to support you
                </p>
            </div>

            {/* School Counselors */}
            <section className="directory-section">
                <h3 className="section-title">🏥 School Counselors</h3>
                <p className="section-description">
                    Professional counselors trained to help with bullying, mental health, and personal issues
                </p>

                <div className="counselor-grid">
                    {counselors.map(counselor => (
                        <div key={counselor.id} className="counselor-card">
                            <div className="counselor-header">
                                <div className="counselor-photo">{counselor.photo}</div>
                                <div className="counselor-info">
                                    <h4 className="counselor-name">{counselor.name}</h4>
                                    <p className="counselor-role">{counselor.role}</p>
                                    <p className="counselor-specialty">
                                        <span className="specialty-icon">⭐</span>
                                        {counselor.specialty}
                                    </p>
                                </div>
                                <div
                                    className="status-indicator"
                                    style={{ backgroundColor: getStatusColor(counselor.availability) }}
                                    title={counselor.availability}
                                >
                                    <span className="status-text">{counselor.availability}</span>
                                </div>
                            </div>

                            <div className="counselor-contact">
                                <div className="contact-info">
                                    <p>📧 {counselor.email}</p>
                                    <p>📞 {counselor.phone}</p>
                                </div>
                            </div>

                            <div className="counselor-actions">
                                <button
                                    className="btn btn-primary"
                                    onClick={() => handleChat(counselor)}
                                    disabled={counselor.availability === 'Offline'}
                                >
                                    💬 Chat
                                </button>
                                <button
                                    className="btn btn-success"
                                    onClick={() => handleVideoCall(counselor)}
                                    disabled={counselor.availability === 'Offline'}
                                >
                                    📹 Video Call
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Teachers */}
            <section className="directory-section">
                <h3 className="section-title">👨‍🏫 Available Teachers</h3>
                <p className="section-description">
                    Teachers who volunteer their time to provide additional student support
                </p>

                <div className="counselor-grid">
                    {teachers.map(teacher => (
                        <div key={teacher.id} className="counselor-card">
                            <div className="counselor-header">
                                <div className="counselor-photo">{teacher.photo}</div>
                                <div className="counselor-info">
                                    <h4 className="counselor-name">{teacher.name}</h4>
                                    <p className="counselor-role">{teacher.role}</p>
                                    <p className="counselor-specialty">
                                        <span className="specialty-icon">⭐</span>
                                        {teacher.specialty}
                                    </p>
                                </div>
                                <div
                                    className="status-indicator"
                                    style={{ backgroundColor: getStatusColor(teacher.availability) }}
                                    title={teacher.availability}
                                >
                                    <span className="status-text">{teacher.availability}</span>
                                </div>
                            </div>

                            <div className="counselor-contact">
                                <div className="contact-info">
                                    <p>📧 {teacher.email}</p>
                                </div>
                            </div>

                            <div className="counselor-actions">
                                <button
                                    className="btn btn-primary"
                                    onClick={() => handleChat(teacher)}
                                    disabled={teacher.availability === 'Offline'}
                                >
                                    💬 Chat
                                </button>
                                <button
                                    className="btn btn-success"
                                    onClick={() => handleVideoCall(teacher)}
                                    disabled={teacher.availability === 'Offline'}
                                >
                                    📹 Video Call
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Chat Modal */}
            {showChatModal && selectedCounselor && (
                <div className="modal-overlay" onClick={() => setShowChatModal(false)}>
                    <div className="modal-content chat-modal" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>Chat with {selectedCounselor.name}</h3>
                            <button className="close-btn" onClick={() => setShowChatModal(false)}>✕</button>
                        </div>
                        <div className="chat-container">
                            <div className="chat-messages">
                                <div className="system-message">
                                    Chat session started. {selectedCounselor.name} will respond shortly.
                                </div>
                                <div className="info-message">
                                    💡 This is a safe, confidential space. Feel free to share what's on your mind.
                                </div>
                            </div>
                            <div className="chat-input-area">
                                <input
                                    type="text"
                                    className="input"
                                    placeholder="Type your message..."
                                />
                                <button className="btn btn-primary">Send</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Video Call Modal */}
            {showVideoModal && selectedCounselor && (
                <div className="modal-overlay" onClick={() => setShowVideoModal(false)}>
                    <div className="modal-content video-modal" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>Video Call with {selectedCounselor.name}</h3>
                            <button className="close-btn" onClick={() => setShowVideoModal(false)}>✕</button>
                        </div>
                        <div className="video-container">
                            <div className="video-placeholder">
                                <div className="video-icon">📹</div>
                                <p>Connecting to {selectedCounselor.name}...</p>
                                <p className="video-note">
                                    In a real implementation, this would connect via video conferencing
                                </p>
                            </div>
                            <div className="video-controls">
                                <button className="btn btn-danger">End Call</button>
                                <button className="btn btn-secondary">Mute</button>
                                <button className="btn btn-secondary">Video Off</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <style jsx>{`
                .counselor-directory {
                    max-width: 1400px;
                    padding: var(--spacing-xl) 0;
                }

                .directory-header {
                    text-align: center;
                    margin-bottom: var(--spacing-2xl);
                }

                .directory-section {
                    margin-bottom: var(--spacing-2xl);
                }

                .section-title {
                    font-size: var(--font-size-2xl);
                    font-weight: 700;
                    margin: 0 0 var(--spacing-sm) 0;
                }

                .section-description {
                    color: var(--color-text-muted);
                    margin: 0 0 var(--spacing-xl) 0;
                }

                .counselor-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
                    gap: var(--spacing-lg);
                }

                .counselor-card {
                    background: var(--color-bg-card);
                    border: 1px solid var(--color-border);
                    border-radius: var(--radius-lg);
                    padding: var(--spacing-lg);
                    transition: all var(--transition-fast);
                }

                .counselor-card:hover {
                    transform: translateY(-4px);
                    box-shadow: var(--shadow-lg);
                    border-color: var(--color-primary);
                }

                .counselor-header {
                    display: flex;
                    gap: var(--spacing-md);
                    margin-bottom: var(--spacing-md);
                    position: relative;
                }

                .counselor-photo {
                    font-size: 4rem;
                    width: 80px;
                    height: 80px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: var(--gradient-primary);
                    border-radius: 50%;
                    flex-shrink: 0;
                }

                .counselor-info {
                    flex: 1;
                }

                .counselor-name {
                    font-size: var(--font-size-lg);
                    font-weight: 700;
                    margin: 0 0 var(--spacing-xs) 0;
                }

                .counselor-role {
                    font-size: var(--font-size-sm);
                    color: var(--color-text-muted);
                    margin: 0 0 var(--spacing-xs) 0;
                }

                .counselor-specialty {
                    font-size: var(--font-size-sm);
                    color: var(--color-text-secondary);
                    margin: 0;
                    display: flex;
                    align-items: center;
                    gap: var(--spacing-xs);
                }

                .specialty-icon {
                    font-size: 0.875rem;
                }

                .status-indicator {
                    position: absolute;
                    top: 0;
                    right: 0;
                    padding: var(--spacing-xs) var(--spacing-sm);
                    border-radius: var(--radius-full);
                    font-size: var(--font-size-xs);
                    font-weight: 600;
                    color: white;
                }

                .status-text {
                    display: inline-block;
                }

                .counselor-contact {
                    padding: var(--spacing-md);
                    background: var(--color-bg-secondary);
                    border-radius: var(--radius-md);
                    margin-bottom: var(--spacing-md);
                }

                .contact-info p {
                    margin: var(--spacing-xs) 0;
                    font-size: var(--font-size-sm);
                    color: var(--color-text-secondary);
                }

                .counselor-actions {
                    display: flex;
                    gap: var(--spacing-md);
                }

                .counselor-actions .btn {
                    flex: 1;
                }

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
                }

                .modal-content {
                    background: var(--color-bg-card);
                    border: 1px solid var(--color-border);
                    border-radius: var(--radius-lg);
                    width: 100%;
                    max-height: 90vh;
                    display: flex;
                    flex-direction: column;
                    box-shadow: var(--shadow-xl);
                }

                .chat-modal {
                    max-width: 600px;
                }

                .video-modal {
                    max-width: 800px;
                }

                .modal-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: var(--spacing-lg);
                    border-bottom: 1px solid var(--color-border);
                }

                .modal-header h3 {
                    margin: 0;
                    font-size: var(--font-size-xl);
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

                .chat-container {
                    flex: 1;
                    display: flex;
                    flex-direction: column;
                    min-height: 400px;
                }

                .chat-messages {
                    flex: 1;
                    padding: var(--spacing-lg);
                    overflow-y: auto;
                    display: flex;
                    flex-direction: column;
                    gap: var(--spacing-md);
                }

                .system-message, .info-message {
                    padding: var(--spacing-md);
                    border-radius: var(--radius-md);
                    font-size: var(--font-size-sm);
                    text-align: center;
                }

                .system-message {
                    background: var(--color-bg-secondary);
                    color: var(--color-text-muted);
                }

                .info-message {
                    background: rgba(59, 130, 246, 0.1);
                    color: var(--color-primary);
                }

                .chat-input-area {
                    display: flex;
                    gap: var(--spacing-md);
                    padding: var(--spacing-lg);
                    border-top: 1px solid var(--color-border);
                }

                .chat-input-area .input {
                    flex: 1;
                }

                .video-container {
                    flex: 1;
                    display: flex;
                    flex-direction: column;
                }

                .video-placeholder {
                    flex: 1;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    background: var(--color-bg-secondary);
                    padding: var(--spacing-2xl);
                    min-height: 400px;
                }

                .video-icon {
                    font-size: 5rem;
                    margin-bottom: var(--spacing-lg);
                }

                .video-note {
                    color: var(--color-text-muted);
                    font-size: var(--font-size-sm);
                    margin-top: var(--spacing-md);
                }

                .video-controls {
                    display: flex;
                    gap: var(--spacing-md);
                    padding: var(--spacing-lg);
                    border-top: 1px solid var(--color-border);
                    justify-content: center;
                }

                @media (max-width: 768px) {
                    .counselor-grid {
                        grid-template-columns: 1fr;
                    }

                    .counselor-actions {
                        flex-direction: column;
                    }
                }
            `}</style>
        </div>
    )
}

export default CounselorDirectory
