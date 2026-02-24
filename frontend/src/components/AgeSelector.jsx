import { useState } from 'react'

function AgeSelector({ onAgeSelect }) {
    const [hoveredAge, setHoveredAge] = useState(null)

    const ageGroups = [
        {
            id: 'kid',
            title: 'Kids',
            subtitle: 'Elementary School',
            icon: '🎨',
            color: '#10b981',
            description: 'Fun and friendly safety tips',
            ageRange: 'Ages 5-11'
        },
        {
            id: 'teen',
            title: 'Teens',
            subtitle: 'Middle & High School',
            icon: '📱',
            color: '#3b82f6',
            description: 'Real talk about online life',
            ageRange: 'Ages 12-18'
        },
        {
            id: 'adult',
            title: 'Parents',
            subtitle: 'Adults & Guardians',
            icon: '👨‍👩‍👧',
            color: '#8b5cf6',
            description: 'Resources to support your child',
            ageRange: 'Adults'
        }
    ]

    return (
        <div className="age-selector">
            <div className="age-selector-container">
                <div className="age-header">
                    <h1 className="age-title">Welcome! 👋</h1>
                    <p className="age-subtitle">Choose your age group to see content just for you</p>
                </div>

                <div className="age-grid">
                    {ageGroups.map(group => (
                        <div
                            key={group.id}
                            className="age-card"
                            onClick={() => onAgeSelect(group.id)}
                            onMouseEnter={() => setHoveredAge(group.id)}
                            onMouseLeave={() => setHoveredAge(null)}
                            style={{
                                borderColor: hoveredAge === group.id ? group.color : 'transparent',
                                transform: hoveredAge === group.id ? 'scale(1.05)' : 'scale(1)'
                            }}
                        >
                            <div className="age-icon" style={{ background: group.color }}>
                                {group.icon}
                            </div>
                            <h2 className="age-card-title">{group.title}</h2>
                            <p className="age-card-subtitle">{group.subtitle}</p>
                            <p className="age-range">{group.ageRange}</p>
                            <p className="age-description">{group.description}</p>
                            <button
                                className="age-button"
                                style={{ background: group.color }}
                            >
                                Let's Go! →
                            </button>
                        </div>
                    ))}
                </div>

                <div className="age-footer">
                    <button
                        className="back-button"
                        onClick={() => window.location.reload()}
                    >
                        ← Back to Portal Selection
                    </button>
                </div>
            </div>

            <style jsx>{`
                .age-selector {
                    min-height: 100vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
                    padding: var(--spacing-xl);
                }

                .age-selector-container {
                    max-width: 1200px;
                    width: 100%;
                }

                .age-header {
                    text-align: center;
                    margin-bottom: var(--spacing-2xl);
                }

                .age-title {
                    font-size: 3rem;
                    font-weight: 800;
                    margin: 0 0 var(--spacing-md) 0;
                    color: var(--color-text-primary);
                }

                .age-subtitle {
                    font-size: var(--font-size-xl);
                    color: var(--color-text-muted);
                    margin: 0;
                }

                .age-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
                    gap: var(--spacing-xl);
                    margin-bottom: var(--spacing-2xl);
                }

                .age-card {
                    background: var(--color-bg-card);
                    border: 2px solid var(--color-border);
                    border-radius: var(--radius-xl);
                    padding: var(--spacing-xl);
                    text-align: center;
                    cursor: pointer;
                    transition: all var(--transition-base);
                    box-shadow: var(--shadow-lg);
                }

                .age-card:hover {
                    box-shadow: var(--shadow-xl);
                }

                .age-icon {
                    width: 80px;
                    height: 80px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 2.5rem;
                    margin: 0 auto var(--spacing-lg);
                    box-shadow: var(--shadow-md);
                }

                .age-card-title {
                    font-size: var(--font-size-2xl);
                    font-weight: 700;
                    margin: 0 0 var(--spacing-xs) 0;
                }

                .age-card-subtitle {
                    font-size: var(--font-size-sm);
                    color: var(--color-text-muted);
                    margin: 0 0 var(--spacing-sm) 0;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                }

                .age-range {
                    font-size: var(--font-size-sm);
                    color: var(--color-text-secondary);
                    margin: 0 0 var(--spacing-md) 0;
                    font-weight: 600;
                }

                .age-description {
                    font-size: var(--font-size-base);
                    color: var(--color-text-muted);
                    margin: 0 0 var(--spacing-lg) 0;
                }

                .age-button {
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

                .age-button:hover {
                    transform: scale(1.05);
                    box-shadow: var(--shadow-lg);
                }

                .age-footer {
                    text-align: center;
                }

                .back-button {
                    background: transparent;
                    border: 1px solid var(--color-border);
                    color: var(--color-text-muted);
                    padding: var(--spacing-sm) var(--spacing-lg);
                    border-radius: var(--radius-md);
                    cursor: pointer;
                    font-size: var(--font-size-sm);
                    transition: all var(--transition-fast);
                }

                .back-button:hover {
                    background: var(--color-bg-hover);
                    color: var(--color-text-primary);
                }

                @media (max-width: 768px) {
                    .age-title {
                        font-size: 2rem;
                    }

                    .age-grid {
                        grid-template-columns: 1fr;
                    }
                }
            `}</style>
        </div>
    )
}

export default AgeSelector
