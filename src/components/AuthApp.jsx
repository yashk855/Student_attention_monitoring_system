import { useState } from 'react'
import Login from './Login'
import Signup from './Signup'
import SimpleComplete from './SimpleComplete'

const AuthApp = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [currentView, setCurrentView] = useState('login') // 'login', 'signup', or 'main'

  const handleLogin = () => {
    // Simulate successful login
    setIsAuthenticated(true)
    setCurrentView('main')
  }

  const handleSignup = () => {
    // Simulate successful signup
    setIsAuthenticated(true)
    setCurrentView('main')
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setCurrentView('login')
  }

  const switchToSignup = () => {
    setCurrentView('signup')
  }

  const switchToLogin = () => {
    setCurrentView('login')
  }

  // Render different views based on current state
  if (currentView === 'login') {
    return <Login onLogin={handleLogin} onSwitchToSignup={switchToSignup} />
  }

  if (currentView === 'signup') {
    return <Signup onSignup={handleSignup} onSwitchToLogin={switchToLogin} />
  }

  // Main website with logout functionality
  return (
    <div>
      {/* Add logout button to the main website */}
      <div style={{
        position: 'fixed',
        top: '80px',
        right: '20px',
        zIndex: 100
      }}>
        <button
          onClick={handleLogout}
          style={{
            padding: '10px 20px',
            background: 'linear-gradient(to right, #ef4444, #dc2626)',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
            boxShadow: '0 4px 6px rgba(239, 68, 68, 0.3)',
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-2px)'
            e.target.style.boxShadow = '0 8px 12px rgba(239, 68, 68, 0.4)'
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)'
            e.target.style.boxShadow = '0 4px 6px rgba(239, 68, 68, 0.3)'
          }}
        >
          Logout
        </button>
      </div>
      <SimpleComplete />
    </div>
  )
}

export default AuthApp
