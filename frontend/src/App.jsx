import { useState, useEffect } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import RoleSelector from './components/RoleSelector'
import AgeSelector from './components/AgeSelector'
import CounselorDashboard from './pages/CounselorDashboard'
import IncidentFeed from './pages/IncidentFeed'
import ReportsView from './pages/ReportsView'
import TrendAnalytics from './components/TrendAnalytics'
import AnonymousPortal from './components/AnonymousPortal'
import StudentHomePage from './pages/StudentHomePage'
import CounselorDirectory from './pages/CounselorDirectory'
import StudentList from './pages/StudentList'
import StudentProfile from './pages/StudentProfile'
import { WebSocketService } from './services/websocket'

function App() {
  const [wsConnected, setWsConnected] = useState(false)
  const [unreadAlerts, setUnreadAlerts] = useState(0)
  const [userRole, setUserRole] = useState(localStorage.getItem('userRole') || null)
  const [ageGroup, setAgeGroup] = useState(localStorage.getItem('ageGroup') || null)
  const location = useLocation()

  useEffect(() => {
    // Initialize WebSocket connection
    WebSocketService.connect()

    WebSocketService.onConnect(() => {
      setWsConnected(true)
      console.log('✅ Connected to alert system')
    })

    WebSocketService.onDisconnect(() => {
      setWsConnected(false)
      console.log('❌ Disconnected from alert system')
    })

    WebSocketService.onAlert((alert) => {
      if (!alert.acknowledged) {
        setUnreadAlerts(prev => prev + 1)
      }
    })

    return () => {
      WebSocketService.disconnect()
    }
  }, [])

  const handleRoleSelect = (role) => {
    localStorage.setItem('userRole', role)
    setUserRole(role)

    // If counselor, skip age selection
    if (role === 'counselor') {
      setAgeGroup('all')
      localStorage.setItem('ageGroup', 'all')
    }
  }

  const handleAgeSelect = (age) => {
    localStorage.setItem('ageGroup', age)
    setAgeGroup(age)
  }

  const handleLogout = () => {
    localStorage.removeItem('userRole')
    localStorage.removeItem('ageGroup')
    setUserRole(null)
    setAgeGroup(null)
  }

  const isActive = (path) => location.pathname === path

  // Show role selector if no role selected
  if (!userRole) {
    return <RoleSelector onRoleSelect={handleRoleSelect} />
  }

  // Show age selector for students if no age selected
  if (userRole === 'student' && !ageGroup) {
    return <AgeSelector onAgeSelect={handleAgeSelect} />
  }

  // Determine if user is in counselor portal
  const isCounselorPortal = userRole === 'counselor'

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="container">
          <div className="header-content">
            <div className="header-left">
              <div className="logo">
                <span className="logo-icon">🛡️</span>
                <div className="logo-text">
                  <h1 className="logo-title">SafeGuard</h1>
                  <p className="logo-subtitle">
                    {isCounselorPortal ? 'Counselor Control Panel' : 'Student Safety Portal'}
                  </p>
                </div>
              </div>
            </div>

            <nav className="nav">
              {!isCounselorPortal ? (
                // Student Navigation
                <>
                  <Link
                    to="/"
                    className={`nav-link ${isActive('/') ? 'active' : ''}`}
                  >
                    <span className="nav-icon">🏠</span>
                    Home
                  </Link>
                  <Link
                    to="/counselors"
                    className={`nav-link ${isActive('/counselors') ? 'active' : ''}`}
                  >
                    <span className="nav-icon">👥</span>
                    Get Help
                  </Link>
                  <Link
                    to="/portal"
                    className={`nav-link ${isActive('/portal') ? 'active' : ''}`}
                  >
                    <span className="nav-icon">📝</span>
                    Report Anonymously
                  </Link>
                </>
              ) : (
                // Counselor Navigation
                <>
                  <Link
                    to="/dashboard"
                    className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}
                  >
                    <span className="nav-icon">📊</span>
                    Dashboard
                  </Link>
                  <Link
                    to="/incidents"
                    className={`nav-link ${isActive('/incidents') ? 'active' : ''}`}
                  >
                    <span className="nav-icon">🚨</span>
                    Incidents
                    {unreadAlerts > 0 && (
                      <span className="nav-badge">{unreadAlerts}</span>
                    )}
                  </Link>
                  <Link
                    to="/students"
                    className={`nav-link ${isActive('/students') ? 'active' : ''}`}
                  >
                    <span className="nav-icon">👥</span>
                    Students
                  </Link>
                  <Link
                    to="/reports"
                    className={`nav-link ${isActive('/reports') ? 'active' : ''}`}
                  >
                    <span className="nav-icon">📋</span>
                    Reports
                  </Link>
                  <Link
                    to="/analytics"
                    className={`nav-link ${isActive('/analytics') ? 'active' : ''}`}
                  >
                    <span className="nav-icon">📈</span>
                    Analytics
                  </Link>
                </>
              )}
            </nav>

            <div className="header-right">
              <div className={`connection-status ${wsConnected ? 'connected' : 'disconnected'}`}>
                <span className="status-dot"></span>
                <span className="status-text">
                  {wsConnected ? 'Connected' : 'Disconnected'}
                </span>
              </div>
              <button className="btn btn-sm btn-outline" onClick={handleLogout}>
                Switch Portal
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="app-main">
        <Routes>
          {!isCounselorPortal ? (
            // Student Routes
            <>
              <Route path="/" element={<StudentHomePage ageGroup={ageGroup} />} />
              <Route path="/counselors" element={<CounselorDirectory />} />
              <Route path="/portal" element={<AnonymousPortal />} />
            </>
          ) : (
            // Counselor Routes
            <>
              <Route path="/dashboard" element={<CounselorDashboard />} />
              <Route path="/incidents" element={<IncidentFeed />} />
              <Route path="/incidents/:id" element={<IncidentFeed />} />
              <Route path="/students" element={<StudentList />} />
              <Route path="/students/:id" element={<StudentProfile />} />
              <Route path="/reports" element={<ReportsView />} />
              <Route path="/analytics" element={<TrendAnalytics />} />
              <Route path="*" element={<CounselorDashboard />} />
            </>
          )}
        </Routes>
      </main>

      <style jsx>{`
                .app {
                    min-height: 100vh;
                    display: flex;
                    flex-direction: column;
                }

                .app-header {
                    background: var(--color-bg-secondary);
                    border-bottom: 1px solid var(--color-border);
                    padding: var(--spacing-md) 0;
                    position: sticky;
                    top: 0;
                    z-index: 100;
                    box-shadow: var(--shadow-md);
                }

                .header-content {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: var(--spacing-xl);
                }

                .header-left {
                    flex-shrink: 0;
                }

                .logo {
                    display: flex;
                    align-items: center;
                    gap: var(--spacing-md);
                }

                .logo-icon {
                    font-size: 2rem;
                    filter: drop-shadow(0 0 10px rgba(59, 130, 246, 0.5));
                }

                .logo-text {
                    display: flex;
                    flex-direction: column;
                }

                .logo-title {
                    font-size: var(--font-size-xl);
                    font-weight: 800;
                    margin: 0;
                    background: var(--gradient-primary);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }

                .logo-subtitle {
                    font-size: var(--font-size-xs);
                    color: var(--color-text-muted);
                    margin: 0;
                }

                .nav {
                    display: flex;
                    gap: var(--spacing-sm);
                    flex: 1;
                    justify-content: center;
                }

                .nav-link {
                    display: flex;
                    align-items: center;
                    gap: var(--spacing-xs);
                    padding: var(--spacing-sm) var(--spacing-md);
                    border-radius: var(--radius-md);
                    color: var(--color-text-secondary);
                    text-decoration: none;
                    font-size: var(--font-size-sm);
                    font-weight: 600;
                    transition: all var(--transition-fast);
                    position: relative;
                }

                .nav-link:hover {
                    background: var(--color-bg-hover);
                    color: var(--color-text-primary);
                }

                .nav-link.active {
                    background: var(--color-primary);
                    color: white;
                }

                .nav-icon {
                    font-size: 1.125rem;
                }

                .nav-badge {
                    position: absolute;
                    top: -4px;
                    right: -4px;
                    background: var(--color-danger);
                    color: white;
                    font-size: 0.625rem;
                    font-weight: 700;
                    padding: 2px 6px;
                    border-radius: var(--radius-full);
                    min-width: 18px;
                    text-align: center;
                }

                .header-right {
                    display: flex;
                    align-items: center;
                    gap: var(--spacing-md);
                    flex-shrink: 0;
                }

                .connection-status {
                    display: flex;
                    align-items: center;
                    gap: var(--spacing-xs);
                    padding: var(--spacing-xs) var(--spacing-sm);
                    border-radius: var(--radius-full);
                    font-size: var(--font-size-xs);
                    font-weight: 600;
                }

                .connection-status.connected {
                    background: rgba(16, 185, 129, 0.1);
                    color: var(--color-success);
                }

                .connection-status.disconnected {
                    background: rgba(239, 68, 68, 0.1);
                    color: var(--color-danger);
                }

                .status-dot {
                    width: 8px;
                    height: 8px;
                    border-radius: 50%;
                    background: currentColor;
                    animation: pulse 2s infinite;
                }

                @keyframes pulse {
                    0%, 100% {
                        opacity: 1;
                    }
                    50% {
                        opacity: 0.5;
                    }
                }

                .status-text {
                    white-space: nowrap;
                }

                .app-main {
                    flex: 1;
                    background: var(--color-bg-primary);
                }

                @media (max-width: 1024px) {
                    .header-content {
                        flex-wrap: wrap;
                    }

                    .nav {
                        order: 3;
                        width: 100%;
                        justify-content: flex-start;
                        overflow-x: auto;
                    }
                }

                @media (max-width: 768px) {
                    .logo-title {
                        font-size: var(--font-size-lg);
                    }

                    .nav-link {
                        font-size: var(--font-size-xs);
                        padding: var(--spacing-xs) var(--spacing-sm);
                    }

                    .status-text {
                        display: none;
                    }
                }
            `}</style>
    </div>
  )
}

export default App
