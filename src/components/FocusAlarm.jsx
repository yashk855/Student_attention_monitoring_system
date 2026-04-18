import { useState, useEffect, useRef } from 'react'

const FocusAlarm = ({ attentionScore, isEnabled, threshold = 70 }) => {
  const [isAlarmActive, setIsAlarmActive] = useState(false)
  const [alarmCount, setAlarmCount] = useState(0)
  const [audioSupported, setAudioSupported] = useState(true)
  const [debugInfo, setDebugInfo] = useState('')
  const [audioInitialized, setAudioInitialized] = useState(false)
  const audioContextRef = useRef(null)
  const oscillatorRef = useRef(null)
  const gainNodeRef = useRef(null)
  const pulseIntervalRef = useRef(null)
  const audioElementRef = useRef(null)

  // Initialize Web Audio API with better error handling
  useEffect(() => {
    if (typeof window !== 'undefined' && !audioContextRef.current) {
      try {
        // Try to create audio context
        const AudioContextClass = window.AudioContext || window.webkitAudioContext
        if (AudioContextClass) {
          audioContextRef.current = new AudioContextClass()
          
          // Resume audio context if suspended (required by some browsers)
          if (audioContextRef.current.state === 'suspended') {
            audioContextRef.current.resume().then(() => {
              console.log('AudioContext resumed')
              setDebugInfo('AudioContext resumed successfully')
            }).catch(err => {
              console.log('Error resuming AudioContext:', err)
              setDebugInfo('Error resuming AudioContext')
            })
          }
          
          setDebugInfo('AudioContext initialized')
          console.log('AudioContext initialized successfully')
        } else {
          setAudioSupported(false)
          setDebugInfo('Web Audio API not supported')
          console.log('Web Audio API not supported')
        }
      } catch (error) {
        setAudioSupported(false)
        setDebugInfo('Audio initialization failed')
        console.error('Error initializing audio:', error)
      }
    }

    return () => {
      if (pulseIntervalRef.current) {
        clearInterval(pulseIntervalRef.current)
      }
      if (oscillatorRef.current) {
        try {
          oscillatorRef.current.stop()
        } catch (e) {}
        oscillatorRef.current = null
      }
      if (audioContextRef.current) {
        try {
          audioContextRef.current.close()
        } catch (e) {}
        audioContextRef.current = null
      }
    }
  }, [])

  // Initialize audio on user interaction
  const initializeAudio = async () => {
    if (audioInitialized) return true
    
    try {
      // Create and play a silent sound to initialize audio context
      if (audioContextRef.current && audioContextRef.current.state === 'suspended') {
        await audioContextRef.current.resume()
      }
      
      // Create HTML audio element as fallback
      if (!audioElementRef.current) {
        audioElementRef.current = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBjiS2Oy9diMFl2+z5N17GwUy')
        audioElementRef.current.volume = 0.3
      }
      
      setAudioInitialized(true)
      setDebugInfo('Audio initialized successfully')
      return true
    } catch (error) {
      setDebugInfo(`Audio init failed: ${error.message}`)
      return false
    }
  }

  // Check attention score and trigger alarm
  useEffect(() => {
    if (!isEnabled || attentionScore === 0) {
      stopAlarm()
      return
    }

    if (attentionScore < threshold) {
      if (!isAlarmActive) {
        startAlarm()
      }
    } else {
      if (isAlarmActive) {
        stopAlarm()
      }
    }
  }, [attentionScore, isEnabled, threshold, isAlarmActive])

  const startAlarm = async () => {
    if (isAlarmActive) {
      console.log('Alarm already active')
      return
    }

    // Initialize audio if not done yet
    const audioReady = await initializeAudio()
    if (!audioReady) {
      setDebugInfo('Audio initialization failed')
      return
    }

    try {
      setIsAlarmActive(true)
      setAlarmCount(prev => prev + 1)
      setDebugInfo('Starting alarm...')

      // Method 1: Try Web Audio API
      if (audioContextRef.current) {
        try {
          await audioContextRef.current.resume()
          
          const oscillator = audioContextRef.current.createOscillator()
          const gainNode = audioContextRef.current.createGain()

          oscillator.connect(gainNode)
          gainNode.connect(audioContextRef.current.destination)

          oscillator.frequency.setValueAtTime(800, audioContextRef.current.currentTime)
          oscillator.type = 'square'
          gainNode.gain.setValueAtTime(0.3, audioContextRef.current.currentTime)

          oscillator.start()
          oscillatorRef.current = oscillator
          gainNodeRef.current = gainNode

          // Create pulsing effect
          pulseIntervalRef.current = setInterval(() => {
            if (gainNodeRef.current && audioContextRef.current) {
              const currentTime = audioContextRef.current.currentTime
              gainNodeRef.current.gain.setValueAtTime(0.3, currentTime)
              gainNodeRef.current.gain.exponentialRampToValueAtTime(0.1, currentTime + 0.1)
              gainNodeRef.current.gain.exponentialRampToValueAtTime(0.3, currentTime + 0.2)
            }
          }, 400)

          setDebugInfo('Web Audio API alarm started')
          console.log('Web Audio API alarm activated')
          return
        } catch (webAudioError) {
          console.log('Web Audio API failed, trying HTML audio:', webAudioError)
        }
      }

      // Method 2: Fallback to HTML Audio with loop
      if (audioElementRef.current) {
        try {
          audioElementRef.current.currentTime = 0
          audioElementRef.current.loop = true
          const playPromise = audioElementRef.current.play()
          
          if (playPromise !== undefined) {
            playPromise.then(() => {
              setDebugInfo('HTML audio alarm started')
              console.log('HTML audio alarm activated')
            }).catch(err => {
              setDebugInfo(`HTML audio play failed: ${err.message}`)
              console.error('HTML audio play failed:', err)
            })
          }
        } catch (htmlAudioError) {
          console.error('HTML audio failed:', htmlAudioError)
          setDebugInfo(`HTML audio failed: ${htmlAudioError.message}`)
        }
      }

    } catch (error) {
      setDebugInfo(`Alarm failed: ${error.message}`)
      console.error('Error starting alarm:', error)
      setIsAlarmActive(false)
    }
  }

  const stopAlarm = () => {
    if (pulseIntervalRef.current) {
      clearInterval(pulseIntervalRef.current)
      pulseIntervalRef.current = null
    }
    if (oscillatorRef.current) {
      try {
        oscillatorRef.current.stop()
        oscillatorRef.current = null
      } catch (error) {
        console.log('Error stopping oscillator:', error)
      }
    }
    if (audioElementRef.current) {
      try {
        audioElementRef.current.pause()
        audioElementRef.current.currentTime = 0
      } catch (error) {
        console.log('Error stopping HTML audio:', error)
      }
    }
    setIsAlarmActive(false)
    setDebugInfo('Alarm stopped')
  }

  const toggleAlarm = async () => {
    if (isAlarmActive) {
      stopAlarm()
    } else {
      // Initialize audio first
      await initializeAudio()
      // Manual trigger for testing
      startAlarm()
      setTimeout(() => stopAlarm(), 2000) // Auto-stop after 2 seconds for manual test
    }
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
          {!audioInitialized && (
            <button
              onClick={initializeAudio}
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
              Init Audio
            </button>
          )}
          <button
            onClick={toggleAlarm}
            style={{
              padding: '6px 12px',
              background: status.color,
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
            Test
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
          {isEnabled ? 'Monitoring active' : 'Monitoring disabled'}
        </div>
      </div>

      {/* Debug Info */}
      {debugInfo && (
        <div style={{ marginTop: '8px', padding: '8px', background: '#f3f4f6', borderRadius: '6px' }}>
          <div style={{ fontSize: '11px', color: '#6b7280', wordBreak: 'break-word' }}>
            Debug: {debugInfo}
          </div>
          <div style={{ fontSize: '11px', color: '#6b7280', marginTop: '4px' }}>
            Audio Support: {audioSupported ? 'Yes' : 'No'}
          </div>
          <div style={{ fontSize: '11px', color: '#6b7280', marginTop: '4px' }}>
            AudioContext State: {audioContextRef.current?.state || 'Not initialized'}
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  )
}

export default FocusAlarm
