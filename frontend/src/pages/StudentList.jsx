import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

function StudentList() {
    const [students, setStudents] = useState([])
    const [loading, setLoading] = useState(true)
    const [filters, setFilters] = useState({
        riskLevel: '',
        grade: '',
        search: ''
    })

    useEffect(() => {
        fetchStudents()
    }, [filters])

    const fetchStudents = async () => {
        try {
            const params = new URLSearchParams()
            if (filters.riskLevel) params.append('riskLevel', filters.riskLevel)
            if (filters.grade) params.append('grade', filters.grade)
            if (filters.search) params.append('search', filters.search)

            const response = await fetch(`http://localhost:3000/api/students?${params}`)
            const data = await response.json()
            setStudents(data)
        } catch (error) {
            console.error('Error fetching students:', error)
            // Use dummy data as fallback
            const dummyStudents = [
                {
                    id: 'STU001',
                    studentId: 'STU001',
                    name: 'Alex Johnson',
                    grade: '9th Grade',
                    age: 14,
                    email: 'alex.johnson@school.edu',
                    riskLevel: 'high',
                    assignedCounselor: 'Dr. Sarah Johnson',
                    lastContact: new Date('2024-12-13'),
                    incidentCount: 5,
                    contactCount: 3
                },
                {
                    id: 'STU002',
                    studentId: 'STU002',
                    name: 'Emma Davis',
                    grade: '10th Grade',
                    age: 15,
                    email: 'emma.davis@school.edu',
                    riskLevel: 'medium',
                    assignedCounselor: 'Mr. Michael Chen',
                    lastContact: new Date('2024-12-12'),
                    incidentCount: 2,
                    contactCount: 4
                },
                {
                    id: 'STU003',
                    studentId: 'STU003',
                    name: 'Michael Brown',
                    grade: '8th Grade',
                    age: 13,
                    email: 'michael.brown@school.edu',
                    riskLevel: 'low',
                    assignedCounselor: 'Dr. Sarah Johnson',
                    lastContact: new Date('2024-12-10'),
                    incidentCount: 1,
                    contactCount: 1
                },
                {
                    id: 'STU004',
                    studentId: 'STU004',
                    name: 'Sophia Martinez',
                    grade: '11th Grade',
                    age: 16,
                    email: 'sophia.martinez@school.edu',
                    riskLevel: 'critical',
                    assignedCounselor: 'Ms. Emily Rodriguez',
                    lastContact: new Date('2024-12-14'),
                    incidentCount: 8,
                    contactCount: 6
                },
                {
                    id: 'STU005',
                    studentId: 'STU005',
                    name: 'James Wilson',
                    grade: '9th Grade',
                    age: 14,
                    email: 'james.wilson@school.edu',
                    riskLevel: 'low',
                    assignedCounselor: 'Mr. Michael Chen',
                    lastContact: null,
                    incidentCount: 0,
                    contactCount: 0
                }
            ]

            // Apply filters to dummy data
            let filteredStudents = dummyStudents
            if (filters.riskLevel) {
                filteredStudents = filteredStudents.filter(s => s.riskLevel === filters.riskLevel)
            }
            if (filters.grade) {
                filteredStudents = filteredStudents.filter(s => s.grade === filters.grade)
            }
            if (filters.search) {
                const search = filters.search.toLowerCase()
                filteredStudents = filteredStudents.filter(s =>
                    s.name.toLowerCase().includes(search) ||
                    s.email.toLowerCase().includes(search) ||
                    s.studentId.toLowerCase().includes(search)
                )
            }

            setStudents(filteredStudents)
        } finally {
            setLoading(false)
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

    const getRiskLabel = (risk) => {
        return risk.charAt(0).toUpperCase() + risk.slice(1)
    }

    return (
        <div className="container student-list">
            <div className="page-header">
                <div>
                    <h2 className="page-title">Student Management</h2>
                    <p className="page-subtitle">Track and support individual students</p>
                </div>
            </div>

            {/* Filters */}
            <div className="filters-section">
                <div className="filter-group">
                    <input
                        type="text"
                        className="input"
                        placeholder="Search by name, email, or ID..."
                        value={filters.search}
                        onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                    />
                </div>

                <div className="filter-group">
                    <select
                        className="input"
                        value={filters.riskLevel}
                        onChange={(e) => setFilters({ ...filters, riskLevel: e.target.value })}
                    >
                        <option value="">All Risk Levels</option>
                        <option value="critical">Critical</option>
                        <option value="high">High</option>
                        <option value="medium">Medium</option>
                        <option value="low">Low</option>
                    </select>
                </div>

                <div className="filter-group">
                    <select
                        className="input"
                        value={filters.grade}
                        onChange={(e) => setFilters({ ...filters, grade: e.target.value })}
                    >
                        <option value="">All Grades</option>
                        <option value="8th Grade">8th Grade</option>
                        <option value="9th Grade">9th Grade</option>
                        <option value="10th Grade">10th Grade</option>
                        <option value="11th Grade">11th Grade</option>
                        <option value="12th Grade">12th Grade</option>
                    </select>
                </div>
            </div>

            {/* Student Grid */}
            {loading ? (
                <div className="loading-state">
                    <div className="spinner"></div>
                    <p>Loading students...</p>
                </div>
            ) : (
                <div className="student-grid">
                    {students.map(student => (
                        <Link
                            key={student.id}
                            to={`/students/${student.id}`}
                            className="student-card"
                        >
                            <div className="student-header">
                                <div className="student-avatar">
                                    {student.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div className="student-info">
                                    <h3 className="student-name">{student.name}</h3>
                                    <p className="student-grade">{student.grade}</p>
                                </div>
                                <div
                                    className="risk-badge"
                                    style={{ background: getRiskColor(student.riskLevel) }}
                                >
                                    {getRiskLabel(student.riskLevel)}
                                </div>
                            </div>

                            <div className="student-stats">
                                <div className="stat-item">
                                    <span className="stat-icon">🚨</span>
                                    <div>
                                        <p className="stat-value">{student.incidentCount}</p>
                                        <p className="stat-label">Incidents</p>
                                    </div>
                                </div>
                                <div className="stat-item">
                                    <span className="stat-icon">💬</span>
                                    <div>
                                        <p className="stat-value">{student.contactCount}</p>
                                        <p className="stat-label">Contacts</p>
                                    </div>
                                </div>
                            </div>

                            <div className="student-footer">
                                <p className="counselor-assigned">
                                    👨‍⚕️ {student.assignedCounselor}
                                </p>
                                {student.lastContact && (
                                    <p className="last-contact">
                                        Last contact: {new Date(student.lastContact).toLocaleDateString()}
                                    </p>
                                )}
                            </div>
                        </Link>
                    ))}
                </div>
            )}

            {!loading && students.length === 0 && (
                <div className="empty-state">
                    <p>No students found matching your filters</p>
                </div>
            )}

            <style jsx>{`
                .student-list {
                    max-width: 1400px;
                    padding: var(--spacing-xl) 0;
                }

                .page-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: var(--spacing-xl);
                }

                .filters-section {
                    display: grid;
                    grid-template-columns: 2fr 1fr 1fr;
                    gap: var(--spacing-md);
                    margin-bottom: var(--spacing-xl);
                }

                .filter-group {
                    display: flex;
                    flex-direction: column;
                }

                .student-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
                    gap: var(--spacing-lg);
                }

                .student-card {
                    background: var(--color-bg-card);
                    border: 1px solid var(--color-border);
                    border-radius: var(--radius-lg);
                    padding: var(--spacing-lg);
                    text-decoration: none;
                    color: inherit;
                    transition: all var(--transition-fast);
                    display: flex;
                    flex-direction: column;
                    gap: var(--spacing-md);
                }

                .student-card:hover {
                    transform: translateY(-4px);
                    box-shadow: var(--shadow-lg);
                    border-color: var(--color-primary);
                }

                .student-header {
                    display: flex;
                    gap: var(--spacing-md);
                    align-items: center;
                }

                .student-avatar {
                    width: 60px;
                    height: 60px;
                    border-radius: 50%;
                    background: var(--gradient-primary);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: var(--font-size-lg);
                    font-weight: 700;
                    color: white;
                    flex-shrink: 0;
                }

                .student-info {
                    flex: 1;
                }

                .student-name {
                    font-size: var(--font-size-lg);
                    font-weight: 700;
                    margin: 0 0 var(--spacing-xs) 0;
                }

                .student-grade {
                    font-size: var(--font-size-sm);
                    color: var(--color-text-muted);
                    margin: 0;
                }

                .risk-badge {
                    padding: var(--spacing-xs) var(--spacing-sm);
                    border-radius: var(--radius-full);
                    font-size: var(--font-size-xs);
                    font-weight: 700;
                    color: white;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                }

                .student-stats {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: var(--spacing-md);
                    padding: var(--spacing-md);
                    background: var(--color-bg-secondary);
                    border-radius: var(--radius-md);
                }

                .stat-item {
                    display: flex;
                    align-items: center;
                    gap: var(--spacing-sm);
                }

                .stat-icon {
                    font-size: 1.5rem;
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

                .student-footer {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding-top: var(--spacing-md);
                    border-top: 1px solid var(--color-border);
                }

                .counselor-assigned {
                    font-size: var(--font-size-sm);
                    color: var(--color-text-secondary);
                    margin: 0;
                }

                .last-contact {
                    font-size: var(--font-size-xs);
                    color: var(--color-text-muted);
                    margin: 0;
                }

                .loading-state, .empty-state {
                    text-align: center;
                    padding: var(--spacing-2xl);
                    color: var(--color-text-muted);
                }

                @media (max-width: 1024px) {
                    .filters-section {
                        grid-template-columns: 1fr;
                    }

                    .student-grid {
                        grid-template-columns: 1fr;
                    }
                }
            `}</style>
        </div>
    )
}

export default StudentList
