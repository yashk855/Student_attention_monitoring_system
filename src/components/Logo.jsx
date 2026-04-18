import React from 'react'

const Logo = ({ size = 32, showText = true, variant = 'default' }) => {
  const logoStyles = {
    default: {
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
    },
    light: {
      container: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
      },
      icon: {
        width: `${size}px`,
        height: `${size}px`,
        background: 'white',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        border: '2px solid #e5e7eb'
      },
      text: {
        fontSize: `${size * 0.6}px`,
        fontWeight: 'bold',
        color: '#1f2937',
        letterSpacing: '-0.5px'
      }
    },
    minimal: {
      container: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
      },
      icon: {
        width: `${size}px`,
        height: `${size}px`,
        background: 'transparent',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative'
      },
      text: {
        fontSize: `${size * 0.6}px`,
        fontWeight: 'bold',
        color: '#1f2937',
        letterSpacing: '-0.5px'
      }
    }
  }

  const currentStyle = logoStyles[variant] || logoStyles.default

  return (
    <div style={currentStyle.container}>
      <div style={currentStyle.icon}>
        {/* Eye icon with attention indicator */}
        <svg 
          width={size * 0.6} 
          height={size * 0.6} 
          viewBox="0 0 24 24" 
          fill="none"
          style={{ position: 'relative', zIndex: 1 }}
        >
          {/* Outer eye shape */}
          <path 
            d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5z" 
            fill={variant === 'minimal' ? '#3b82f6' : 'white'}
          />
          
          {/* Inner circle (pupil) */}
          <circle 
            cx="12" 
            cy="12" 
            r="3" 
            fill={variant === 'minimal' ? '#1d4ed8' : '#1e40af'}
          />
          
          {/* Attention indicator dot */}
          <circle 
            cx="18" 
            cy="6" 
            r="2" 
            fill="#10b981"
            style={{
              animation: 'pulse 2s infinite'
            }}
          />
        </svg>
        
        {/* Pulse animation for attention indicator */}
        <style jsx>{`
          @keyframes pulse {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.6; transform: scale(1.2); }
          }
        `}</style>
      </div>
      
      {showText && (
        <div style={currentStyle.text}>
          AttentionAI
        </div>
      )}
    </div>
  )
}

export default Logo
