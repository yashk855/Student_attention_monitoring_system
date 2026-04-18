import React from 'react'

const EnhancedLogo = ({ size = 40, showText = true, variant = 'default' }) => {
  const getLogoStyles = () => {
    switch (variant) {
      case 'gradient':
        return {
          container: {
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          },
          icon: {
            width: `${size}px`,
            height: `${size}px`,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)'
          },
          text: {
            fontSize: `${size * 0.55}px`,
            fontWeight: '800',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            letterSpacing: '-0.5px'
          }
        }
      
      case 'modern':
        return {
          container: {
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          },
          icon: {
            width: `${size}px`,
            height: `${size}px`,
            background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            borderRadius: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            boxShadow: '0 4px 12px rgba(240, 147, 251, 0.4)'
          },
          text: {
            fontSize: `${size * 0.55}px`,
            fontWeight: '700',
            color: '#1f2937',
            letterSpacing: '-0.5px'
          }
        }
      
      case 'professional':
        return {
          container: {
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          },
          icon: {
            width: `${size}px`,
            height: `${size}px`,
            background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            boxShadow: '0 2px 8px rgba(79, 172, 254, 0.3)'
          },
          text: {
            fontSize: `${size * 0.55}px`,
            fontWeight: '600',
            color: '#1f2937',
            letterSpacing: '0px'
          }
        }
      
      default:
        return {
          container: {
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          },
          icon: {
            width: `${size}px`,
            height: `${size}px`,
            background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 50%, #1e40af 100%)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            boxShadow: '0 2px 8px rgba(59, 130, 246, 0.3)'
          },
          text: {
            fontSize: `${size * 0.6}px`,
            fontWeight: 'bold',
            color: '#1f2937',
            letterSpacing: '-0.5px'
          }
        }
    }
  }

  const styles = getLogoStyles()

  const getIconContent = () => {
    switch (variant) {
      case 'gradient':
        return (
          <svg width={size * 0.7} height={size * 0.7} viewBox="0 0 24 24" fill="none">
            {/* Brain with neural connections */}
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" 
                  fill="white" opacity="0.9"/>
            <circle cx="12" cy="12" r="3" fill="white"/>
            {/* Neural network lines */}
            <path d="M7 7l10 10M7 17l10-10" stroke="white" strokeWidth="1" opacity="0.6"/>
            <circle cx="7" cy="7" r="1.5" fill="white"/>
            <circle cx="17" cy="7" r="1.5" fill="white"/>
            <circle cx="7" cy="17" r="1.5" fill="white"/>
            <circle cx="17" cy="17" r="1.5" fill="white"/>
          </svg>
        )
      
      case 'modern':
        return (
          <svg width={size * 0.7} height={size * 0.7} viewBox="0 0 24 24" fill="none">
            {/* Eye with focus rings */}
            <circle cx="12" cy="12" r="10" fill="none" stroke="white" strokeWidth="1" opacity="0.3"/>
            <circle cx="12" cy="12" r="7" fill="none" stroke="white" strokeWidth="1" opacity="0.5"/>
            <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5z" fill="white"/>
            <circle cx="12" cy="12" r="3" fill="white"/>
            {/* Focus indicator */}
            <circle cx="12" cy="12" r="5" fill="none" stroke="white" strokeWidth="0.5" opacity="0.8"
                    style={{ animation: 'pulse 2s infinite' }}/>
          </svg>
        )
      
      case 'professional':
        return (
          <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 24 24" fill="none">
            {/* Clean eye design */}
            <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5z" fill="white"/>
            <circle cx="12" cy="12" r="3" fill="#4facfe"/>
            {/* Attention dots */}
            <circle cx="6" cy="8" r="1" fill="#00f2fe" opacity="0.8"/>
            <circle cx="18" cy="8" r="1" fill="#00f2fe" opacity="0.8"/>
            <circle cx="6" cy="16" r="1" fill="#00f2fe" opacity="0.8"/>
            <circle cx="18" cy="16" r="1" fill="#00f2fe" opacity="0.8"/>
          </svg>
        )
      
      default:
        return (
          <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 24 24" fill="none">
            {/* Eye icon with attention indicator */}
            <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5z" fill="white"/>
            <circle cx="12" cy="12" r="3" fill="white"/>
            {/* Attention indicator dot */}
            <circle cx="18" cy="6" r="2" fill="#10b981"
                    style={{ animation: 'pulse 2s infinite' }}/>
          </svg>
        )
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.icon}>
        {getIconContent()}
        
        {/* Pulse animation for attention indicator */}
        <style jsx>{`
          @keyframes pulse {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.6; transform: scale(1.2); }
          }
        `}</style>
      </div>
      
      {showText && (
        <div style={styles.text}>
          AttentionAI
        </div>
      )}
    </div>
  )
}

export default EnhancedLogo
