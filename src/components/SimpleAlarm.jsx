import { useState, useEffect, useRef } from 'react'

const SimpleAlarm = ({ attentionScore, isEnabled, threshold = 70 }) => {
  const [isAlarmActive, setIsAlarmActive] = useState(false)
  const [alarmCount, setAlarmCount] = useState(0)
  const [audioEnabled, setAudioEnabled] = useState(false)
  const audioRef = useRef(null)

  // Create a simple beep sound using Web Audio API with fallback
  const playBeep = () => {
    try {
      // Method 1: Try Web Audio API
      const audioContext = new (window.AudioContext || window.webkitAudioContext)()
      const oscillator = audioContext.createOscillator()
      const gainNode = audioContext.createGain()
      
      oscillator.connect(gainNode)
      gainNode.connect(audioContext.destination)
      
      oscillator.frequency.value = 1000
      oscillator.type = 'sine'
      
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5)
      
      oscillator.start(audioContext.currentTime)
      oscillator.stop(audioContext.currentTime + 0.5)
      
      console.log('Beep played successfully')
      return true
    } catch (error) {
      console.log('Web Audio failed:', error)
      
      // Method 2: Try creating a data URL audio
      try {
        const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBjiS2Oy9diMFl2+z5N17GwUy')
        audio.volume = 0.5
        audio.play().then(() => {
          console.log('Data URL audio played')
        }).catch(err => {
          console.log('Data URL audio failed:', err)
        })
        return true
      } catch (error2) {
        console.log('All audio methods failed:', error2)
        return false
      }
    }
  }

  // Check attention score and trigger alarm
  useEffect(() => {
    if (!isEnabled || attentionScore === 0) {
      setIsAlarmActive(false)
      return
    }

    if (attentionScore < threshold) {
      if (!isAlarmActive) {
        setIsAlarmActive(true)
        setAlarmCount(prev => prev + 1)
        
        // Play beep immediately
        playBeep()
        
        // Continue playing beeps while alarm is active
        const beepInterval = setInterval(() => {
          playBeep()
        }, 1000)
        
        // Store interval for cleanup
        audioRef.current = beepInterval
      }
    } else {
      if (isAlarmActive) {
        setIsAlarmActive(false)
        if (audioRef.current) {
          clearInterval(audioRef.current)
          audioRef.current = null
        }
      }
    }

    return () => {
      if (audioRef.current) {
        clearInterval(audioRef.current)
        audioRef.current = null
      }
    }
  }, [attentionScore, isEnabled, threshold, isAlarmActive])

  const testAlarm = () => {
    setAudioEnabled(true)
    playBeep()
    // Test with multiple beeps
    setTimeout(() => playBeep(), 600)
    setTimeout(() => playBeep(), 1200)
  }

  const getAlarmStatus = () => {
    if (!isEnabled) return { color: '#6b7280', text: 'Disabled', icon: ' muted' }
    if (isAlarmActive) return { color: '#ef4444', text: 'ALARM ACTIVE', icon: '!' }
    if (attentionScore < threshold && attentionScore > 0) return { color: '#f59e0b', text: 'Low Focus', icon: '!' }
    return { color: '#10b981', text: 'Good Focus', icon: 'OK' }
  }

  const status = getAlarmStatus()

  return (
    <div style={{
      background: 'linear-gradient(to bottom right, #f9fafb, #ffffff)',
      borderRadius: '12px',
      padding: '16px',
      border: `2px solid ${status.color}20`,
      boxShadow: `0 4px 6px ${status.color}20`
    }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', margin: 0 }}>
          Focus Alarm System
        </h4>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={testAlarm}
            style={{
              padding: '6px 12px',
              background: '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              fontSize: '12px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
          >
            Test Sound
          </button>
        </div>
      </div>

      {/* Status Display */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px',
        background: 'white',
        borderRadius: '8px',
        border: '1px solid #e5e7eb'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '32px',
            height: '32px',
            background: status.color,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '14px',
            fontWeight: 'bold',
            animation: isAlarmActive ? 'pulse 1s infinite' : 'none'
          }}>
            {status.icon}
          </div>
          <div>
            <div style={{ fontSize: '14px', fontWeight: '600', color: status.color }}>
              {status.text}
            </div>
            <div style={{ fontSize: '12px', color: '#6b7280' }}>
              Threshold: {threshold}%
            </div>
          </div>
        </div>
        
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#1f2937' }}>
            {attentionScore}%
          </div>
          <div style={{ fontSize: '12px', color: '#6b7280' }}>
            Current Focus
          </div>
        </div>
      </div>

      {/* Alarm Info */}
      {isAlarmActive && (
        <div style={{
          marginTop: '12px',
          padding: '12px',
          background: `${status.color}10`,
          borderRadius: '8px',
          border: `1px solid ${status.color}30`,
          borderLeft: `4px solid ${status.color}`
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              width: '8px',
              height: '8px',
              background: status.color,
              borderRadius: '50%',
              animation: 'pulse 1s infinite'
            }}></div>
            <p style={{ fontSize: '13px', color: status.color, margin: 0, fontWeight: '500' }}>
              Alert: Your attention has dropped below {threshold}%. Please refocus!
            </p>
          </div>
        </div>
      )}

      {/* Settings */}
      <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: '12px', color: '#6b7280' }}>
          Alarm triggered: {alarmCount} time{alarmCount !== 1 ? 's' : ''}
        </div>
        <div style={{ fontSize: '12px', color: '#6b7280' }}>
          {audioEnabled ? 'Audio tested' : 'Click Test Sound'}
        </div>
      </div>

      {/* Instructions */}
      <div style={{
        marginTop: '12px',
        padding: '8px',
        background: '#f3f4f6',
        borderRadius: '6px'
      }}>
        <div style={{ fontSize: '11px', color: '#6b7280' }}>
          <strong>Instructions:</strong> Click "Test Sound" to enable audio. If no sound, check browser permissions and volume.
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  )
}

export default SimpleAlarm
