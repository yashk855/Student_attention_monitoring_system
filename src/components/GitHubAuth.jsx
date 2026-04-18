const GitHubAuth = ({ onGitHubSuccess, text = 'Sign in with GitHub' }) => {
  const handleGitHubLogin = () => {
    // GitHub OAuth configuration
    const clientId = 'your-github-client-id' // Replace with your actual client ID
    const redirectUri = window.location.origin + '/auth/github/callback'
    const scope = 'user:email'
    
    // Construct GitHub OAuth URL
    const authUrl = `https://github.com/login/oauth/authorize?` +
      `client_id=${clientId}&` +
      `redirect_uri=${encodeURIComponent(redirectUri)}&` +
      `scope=${encodeURIComponent(scope)}`
    
    // For demo purposes, simulate GitHub login
    // In production, you would redirect to GitHub's OAuth URL
    console.log('GitHub OAuth URL:', authUrl)
    
    // Simulate successful GitHub login
    setTimeout(() => {
      const githubUser = {
        email: 'user@example.com',
        name: 'GitHub User',
        username: 'githubuser',
        firstName: 'GitHub',
        lastName: 'User',
        picture: 'https://avatars.githubusercontent.com/u/1?v=4',
        provider: 'github'
      }
      onGitHubSuccess(githubUser)
    }, 1000)
  }

  return (
    <button
      onClick={handleGitHubLogin}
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
        e.target.style.borderColor = '#1877f2'
        e.target.style.color = '#1877f2'
        e.target.style.boxShadow = '0 2px 8px rgba(24, 119, 242, 0.2)'
      }}
      onMouseLeave={(e) => {
        e.target.style.borderColor = '#e5e7eb'
        e.target.style.color = '#374151'
        e.target.style.boxShadow = 'none'
      }}
    >
      {/* GitHub Logo */}
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
      </svg>
      {text}
    </button>
  )
}

export default GitHubAuth
