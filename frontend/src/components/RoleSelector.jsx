import { useState } from 'react'

function RoleSelector({ onRoleSelect }) {
    const [hoveredRole, setHoveredRole] = useState(null)

    const roles = [
        {
            id: 'student',
            title: 'Student Portal',
            icon: '🎓',
            description: 'Learn about online safety and get help',
            color: '#3b82f6',
            features: ['Safety Tips', 'Talk to Counselors', 'Report Issues']
        },
        {
            id: 'counselor',
            title: 'Counselor Portal',
            icon: '👨‍⚕️',
            description: 'Monitor incidents and support students',
            color: '#8b5cf6',
            features: ['View Incidents', 'Track Cases', 'Generate Reports']
        }
    ]

    return (
        <div className="role-selector">
            <div className="role-selector-container">
                <div className="role-header">
                    <h1 className="role-title">🛡️ SafeGuard Platform</h1>
                    <p className="role-subtitle">Choose your portal to continue</p>
                </div>

                <div className="role-grid">
                    {roles.map(role => (
                        <div
                            key={role.id}
                            className="role-card"
                            onClick={() => onRoleSelect(role.id)}
                            onMouseEnter={() => setHoveredRole(role.id)}
                            onMouseLeave={() => setHoveredRole(null)}
                            style={{
                                borderColor: hoveredRole === role.id ? role.color : 'transparent',
                                transform: hoveredRole === role.id ? 'translateY(-8px)' : 'translateY(0)'
                            }}
                        >
                            <div className="role-icon" style={{ background: role.color }}>
                                {role.icon}
                            </div>
                            <h2 className="role-card-title">{role.title}</h2>
                            <p className="role-description">{role.description}</p>
                            <ul className="role-features">
                                {role.features.map((feature, idx) => (
                                    <li key={idx}>✓ {feature}</li>
                                ))}
                            </ul>
                            <button
                                className="role-button"
                                style={{ background: role.color }}
                            >
                                Enter Portal →
                            </button>
                        </div>
                    ))}
                </div>

                <div className="role-footer">
                    <p>Need help? Contact your school administrator</p>
                </div>
            </div>

            <style jsx>{`
                .role-selector {
                    min-height: 100vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
                    padding: var(--spacing-xl);
                }

                .role-selector-container {
                    max-width: 1000px;
                    width: 100%;
                }

                .role-header {
                    text-align: center;
                    margin-bottom: var(--spacing-2xl);
                }

                .role-title {
                    font-size: 3rem;
                    font-weight: 800;
                    margin: 0 0 var(--spacing-md) 0;
                    background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }

                .role-subtitle {
                    font-size: var(--font-size-xl);
                    color: var(--color-text-muted);
                    margin: 0;
                }

                .role-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
                    gap: var(--spacing-xl);
                    margin-bottom: var(--spacing-2xl);
                }

                .role-card {
                    background: var(--color-bg-card);
                    border: 2px solid var(--color-border);
                    border-radius: var(--radius-xl);
                    padding: var(--spacing-2xl);
                    text-align: center;
                    cursor: pointer;
                    transition: all var(--transition-base);
                    box-shadow: var(--shadow-lg);
                }

                .role-card:hover {
                    box-shadow: var(--shadow-xl);
                }

                .role-icon {
                    width: 100px;
                    height: 100px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 3rem;
                    margin: 0 auto var(--spacing-lg);
                    box-shadow: var(--shadow-md);
                }

                .role-card-title {
                    font-size: var(--font-size-2xl);
                    font-weight: 700;
                    margin: 0 0 var(--spacing-md) 0;
                }

                .role-description {
                    font-size: var(--font-size-base);
                    color: var(--color-text-muted);
                    margin: 0 0 var(--spacing-lg) 0;
                }

                .role-features {
                    list-style: none;
                    padding: 0;
                    margin: 0 0 var(--spacing-xl) 0;
                    text-align: left;
                }

                .role-features li {
                    padding: var(--spacing-sm) 0;
                    color: var(--color-text-secondary);
                }

                .role-button {
                    width: 100%;
                    padding: var(--spacing-md) var(--spacing-xl);
                    border: none;
                    border-radius: var(--radius-md);
                    color: white;
                    font-size: var(--font-size-base);
                    font-weight: 600;
                    cursor: pointer;
                    transition: all var(--transition-fast);
                }

                .role-button:hover {
                    transform: scale(1.05);
                    box-shadow: var(--shadow-lg);
                }

                .role-footer {
                    text-align: center;
                    color: var(--color-text-muted);
                    font-size: var(--font-size-sm);
                }

                @media (max-width: 768px) {
                    .role-title {
                        font-size: 2rem;
                    }

                    .role-grid {
                        grid-template-columns: 1fr;
                    }
                }
            `}</style>
        </div>
    )
}

export default RoleSelector
