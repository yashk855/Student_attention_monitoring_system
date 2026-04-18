import { useState } from 'react'

const EnhancedGoogleAuth = ({ onGoogleSuccess, text = 'Sign in with Google' }) => {
  const [showAccountSelector, setShowAccountSelector] = useState(false)
  const [accounts, setAccounts] = useState([])

  // Simulate fetching Google accounts
  const fetchGoogleAccounts = () => {
    // In a real implementation, this would use Google's account picker API
    // For demo purposes, we'll simulate multiple Google accounts
    const mockAccounts = [
      {
        id: '1',
        email: 'john.doe@gmail.com',
        name: 'John Doe',
        picture: 'https://lh3.googleusercontent.com/a-/AOh14GjTFdZxXl1Q8Q5Y7J4Q9X8Y7Z6W5V4U3T2S1R0P9Q8N7M5K3I1L9J7G5F3D1B9',
        isDefault: true
      },
      {
        id: '2',
        email: 'jane.smith@university.edu',
        name: 'Jane Smith',
        picture: 'https://lh3.googleusercontent.com/a-/AOh14GjTFdZxXl1Q8Q5Y7J4Q9X8Y7Z6W5V4U3T2S1R0P9Q8N7M5K3I1L9J7G5F3D1B9',
        isDefault: false
      },
      {
        id: '3',
        email: 'admin@institution.edu',
        name: 'Admin User',
        picture: 'https://lh3.googleusercontent.com/a-/AOh14GjTFdZxXl1Q8Q5Y7J4Q9X8Y7Z6W5V4U3T2S1R0P9Q8N7M5K3I1L9J7G5F3D1B9',
        isDefault: false
      }
    ]
    
    setAccounts(mockAccounts)
    setShowAccountSelector(true)
  }

  const handleGoogleLogin = () => {
    // Google OAuth configuration
    const clientId = 'your-google-client-id.apps.googleusercontent.com'
    const redirectUri = window.location.origin + '/auth/google/callback'
    const scope = 'email profile openid'
    
    const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?` +
      `client_id=${clientId}&` +
      `redirect_uri=${encodeURIComponent(redirectUri)}&` +
      `response_type=code&` +
      `scope=${encodeURIComponent(scope)}&` +
      `access_type=offline&` +
      `prompt=consent`
    
    console.log('Google OAuth URL:', authUrl)
    
    // Show account selector instead of direct OAuth
    fetchGoogleAccounts()
  }

  const handleAccountSelect = (account) => {
    console.log('Selected Google account:', account)
    
    // Simulate successful Google login with selected account
    setTimeout(() => {
      const googleUser = {
        email: account.email,
        name: account.name,
        firstName: account.name.split(' ')[0],
        lastName: account.name.split(' ')[1] || '',
        picture: account.picture,
        provider: 'google',
        accountId: account.id
      }
      onGoogleSuccess(googleUser)
      setShowAccountSelector(false)
    }, 500)
  }

  const handleAddAnotherAccount = () => {
    // In a real implementation, this would open Google's OAuth flow
    console.log('Opening Google OAuth for new account...')
    
    setTimeout(() => {
      const newAccount = {
        email: 'new.user@gmail.com',
        name: 'New User',
        picture: 'https://lh3.googleusercontent.com/a-/default-user',
        provider: 'google'
      }
      onGoogleSuccess(newAccount)
      setShowAccountSelector(false)
    }, 1000)
  }

  const handleCancel = () => {
    setShowAccountSelector(false)
  }

  if (showAccountSelector) {
    return (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000
      }}>
        <div style={{
          background: 'white',
          borderRadius: '12px',
          padding: '24px',
          maxWidth: '400px',
          width: '90%',
          maxHeight: '80vh',
          overflow: 'auto',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)'
        }}>
          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '24px' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" style={{ marginRight: '12px' }}>
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1f2937', margin: 0 }}>
              Choose an account
            </h3>
          </div>

          {/* Account List */}
          <div style={{ marginBottom: '16px' }}>
            {accounts.map((account) => (
              <button
                key={account.id}
                onClick={() => handleAccountSelect(account)}
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  background: 'white',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  marginBottom: '8px',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = '#f9fafb'
                  e.target.style.borderColor = '#d1d5db'
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'white'
                  e.target.style.borderColor = '#e5e7eb'
                }}
              >
                <img
                  src={account.picture}
                  alt={account.name}
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    objectFit: 'cover'
                  }}
                />
                <div style={{ textAlign: 'left', flex: 1 }}>
                  <div style={{ fontSize: '14px', fontWeight: '500', color: '#1f2937' }}>
                    {account.name}
                  </div>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>
                    {account.email}
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Add Another Account */}
          <button
            onClick={handleAddAnotherAccount}
            style={{
              width: '100%',
              padding: '12px',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              background: '#f9fafb',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              fontSize: '14px',
              color: '#4b5563',
              marginBottom: '16px',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = '#f3f4f6'
              e.target.style.borderColor = '#d1d5db'
            }}
            onMouseLeave={(e) => {
              e.target.style.background = '#f9fafb'
              e.target.style.borderColor = '#e5e7eb'
            }}
          >
            <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: '#4285f4', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '12px', fontWeight: 'bold' }}>
              +
            </div>
            Use another account
          </button>

          {/* Cancel Button */}
          <button
            onClick={handleCancel}
            style={{
              width: '100%',
              padding: '12px',
              border: 'none',
              borderRadius: '8px',
              background: 'transparent',
              cursor: 'pointer',
              fontSize: '14px',
              color: '#6b7280',
              transition: 'color 0.2s'
            }}
            onMouseEnter={(e) => e.target.style.color = '#374151'}
            onMouseLeave={(e) => e.target.style.color = '#6b7280'}
          >
            Cancel
          </button>
        </div>
      </div>
    )
  }

  return (
    <button
      onClick={handleGoogleLogin}
      style={{
        flex: 1,
        padding: '12px',
        border: '2px solid #e5e7eb',
        borderRadius: '8px',
        background: 'white',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '12px',
        fontSize: '14px',
        color: '#374151',
        transition: 'all 0.2s',
        position: 'relative'
      }}
      onMouseEnter={(e) => {
        e.target.style.borderColor = '#4285f4'
        e.target.style.color = '#4285f4'
        e.target.style.boxShadow = '0 2px 8px rgba(66, 133, 244, 0.2)'
      }}
      onMouseLeave={(e) => {
        e.target.style.borderColor = '#e5e7eb'
        e.target.style.color = '#374151'
        e.target.style.boxShadow = 'none'
      }}
    >
      {/* Google Logo */}
      <svg width="20" height="20" viewBox="0 0 24 24">
        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
      </svg>
      {text}
    </button>
  )
}

export default EnhancedGoogleAuth
