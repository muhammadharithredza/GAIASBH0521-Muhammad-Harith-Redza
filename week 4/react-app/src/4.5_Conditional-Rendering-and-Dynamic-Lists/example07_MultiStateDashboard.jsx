// Example 7 (slide Example 1): Multi-State Dashboard - loading, error, logged-in user, admin panel and notifications all shown conditionally
// Slide fix: the slide's avatar used via.placeholder.com, which no longer works, so it now uses a GitHub avatar.
import { useState } from 'react'
import './example07_MultiStateDashboard.css'

function Dashboard() {
  const [user, setUser] = useState(null) // the logged-in user's data
  const [isLoading, setIsLoading] = useState(false) // true while the "API call" runs
  const [error, setError] = useState(null) // error message from the API call
  const [notifications, setNotifications] = useState([]) // the user's notifications

  const login = async () => {
    setIsLoading(true)
    setError(null)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      if (Math.random() > 0.3) { // 70% success rate
        setUser({
          id: 1,
          name: 'John Doe',
          role: 'admin',
          avatar: 'https://avatars.githubusercontent.com/u/262934419?v=4',
        })
        setNotifications([
          { id: 1, message: 'Welcome back!', type: 'success' },
          { id: 2, message: 'You have 3 pending tasks', type: 'info' },
        ])
      } else {
        throw new Error('Login failed. Please try again.')
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    setNotifications([])
    setError(null)
  }

  const dismissNotification = (id) => {
    setNotifications((prev) => prev.filter((notif) => notif.id !== id))
  }

  return (
    <div className="dashboard">
      <header>
        <h1>Dashboard</h1>
        {user ? (
          <div className="user-info">
            <img src={user.avatar} alt="Avatar" />
            <span>Welcome, {user.name}</span>
            <button onClick={logout}>Logout</button>
          </div>
        ) : (
          <button onClick={login} disabled={isLoading}>
            {isLoading ? 'Logging in...' : 'Login'}
          </button>
        )}
      </header>

      <main>
        {error && (
          <div className="error-banner">
            <p>❌ {error}</p>
            <button onClick={() => setError(null)}>Dismiss</button>
          </div>
        )}

        {isLoading && (
          <div className="loading-spinner">
            <p>🔄 Loading...</p>
          </div>
        )}

        {user ? (
          <div className="dashboard-content">
            <h2>Welcome to your dashboard, {user.name}!</h2>

            {user.role === 'admin' && (
              <div className="admin-panel">
                <h3>Admin Controls</h3>
                <button>Manage Users</button>
                <button>View Analytics</button>
                <button>System Settings</button>
              </div>
            )}

            {notifications.length > 0 && (
              <div className="notifications">
                <h3>Notifications ({notifications.length})</h3>
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`notification ${notification.type}`}
                  >
                    <span>{notification.message}</span>
                    <button onClick={() => dismissNotification(notification.id)}>×</button>
                  </div>
                ))}
              </div>
            )}

            {notifications.length === 0 && <p>No new notifications</p>}
          </div>
        ) : (
          !isLoading && !error && (
            <div className="welcome-message">
              <h2>Please log in to access your dashboard</h2>
              <p>Click the login button to get started</p>
            </div>
          )
        )}
      </main>
    </div>
  )
}

export default Dashboard
