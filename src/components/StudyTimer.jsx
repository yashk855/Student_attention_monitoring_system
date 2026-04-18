import { useState, useEffect, useRef } from 'react'

const StudyTimer = ({ attentionScore, onSessionComplete }) => {
  const [isActive, setIsActive] = useState(false)
  const [mode, setMode] = useState('pomodoro') // pomodoro, short-break, long-break, custom
  const [timeLeft, setTimeLeft] = useState(25 * 60) // 25 minutes in seconds
  const [sessions, setSessions] = useState(0)
  const [totalFocusTime, setTotalFocusTime] = useState(0)
  const intervalRef = useRef(null)
  
  const timerModes = {
    pomodoro: { name: 'Pomodoro', duration: 25 * 60, color: '#ef4444' },
    'short-break': { name: 'Short Break', duration: 5 * 60, color: '#10b981' },
    'long-break': { name: 'Long Break', duration: 15 * 60, color: '#3b82f6' },
    custom: { name: 'Custom', duration: 30 * 60, color: '#8b5cf6' }
  }
  
  useEffect(() => {
    if (isActive && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(time => time - 1)
      }, 1000)
    } else if (timeLeft === 0) {
      handleTimerComplete()
    }
    
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isActive, timeLeft])
  
  const handleTimerComplete = () => {
    setIsActive(false)
    
    if (mode === 'pomodoro') {
      setSessions(sessions + 1)
      setTotalFocusTime(totalFocusTime + timerModes.pomodoro.duration)
      
      // Auto-switch to break after 4 sessions
      if ((sessions + 1) % 4 === 0) {
        setMode('long-break')
        setTimeLeft(timerModes['long-break'].duration)
      } else {
        setMode('short-break')
        setTimeLeft(timerModes['short-break'].duration)
      }
    } else {
      // Return to pomodoro after break
      setMode('pomodoro')
      setTimeLeft(timerModes.pomodoro.duration)
    }
    
    // Play notification sound
    playNotificationSound()
    
    if (onSessionComplete) {
      onSessionComplete({
        type: mode,
        duration: timerModes[mode].duration,
        attentionScore: attentionScore,
        timestamp: new Date()
      })
    }
  }
  
  const playNotificationSound = () => {
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)()
      const oscillator = audioContext.createOscillator()
      const gainNode = audioContext.createGain()
      
      oscillator.connect(gainNode)
      gainNode.connect(audioContext.destination)
      
      oscillator.frequency.value = 800
      oscillator.type = 'sine'
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5)
      
      oscillator.start(audioContext.currentTime)
      oscillator.stop(audioContext.currentTime + 0.5)
    } catch (error) {
      console.log('Notification sound failed:', error)
    }
  }
  
  const toggleTimer = () => {
    setIsActive(!isActive)
  }
  
  const resetTimer = () => {
    setIsActive(false)
    setTimeLeft(timerModes[mode].duration)
  }
  
  const switchMode = (newMode) => {
    setIsActive(false)
    setMode(newMode)
    setTimeLeft(timerModes[newMode].duration)
  }
  
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }
  
  const getProgressPercentage = () => {
    return ((timerModes[mode].duration - timeLeft) / timerModes[mode].duration) * 100
  }
  
  const currentModeConfig = timerModes[mode]
  const progress = getProgressPercentage()
  
  return (
    <div style={{
      background: 'white',
      borderRadius: '12px',
      padding: '24px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      maxWidth: '400px',
      margin: '0 auto'
    }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '24px' }}>
        <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#1f2937', margin: '0 0 8px 0' }}>
          Study Timer
        </h3>
        <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>
          Boost productivity with focused study sessions
        </p>
      </div>
      
      {/* Mode Selector */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', flexWrap: 'wrap' }}>
        {Object.entries(timerModes).map(([key, config]) => (
          <button
            key={key}
            onClick={() => switchMode(key)}
            style={{
              flex: 1,
              minWidth: '80px',
              padding: '8px 12px',
              background: mode === key ? config.color : '#f3f4f6',
              color: mode === key ? 'white' : '#374151',
              border: 'none',
              borderRadius: '6px',
              fontSize: '12px',
              fontWeight: '500',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            {config.name}
          </button>
        ))}
      </div>
      
      {/* Timer Display */}
      <div style={{
        position: 'relative',
        width: '200px',
        height: '200px',
        margin: '0 auto 24px'
      }}>
        {/* Progress Circle */}
        <svg width="200" height="200" style={{ transform: 'rotate(-90deg)' }}>
          {/* Background circle */}
          <circle
            cx="100"
            cy="100"
            r="90"
            fill="none"
            stroke="#e5e7eb"
            strokeWidth="8"
          />
          {/* Progress circle */}
          <circle
            cx="100"
            cy="100"
            r="90"
            fill="none"
            stroke={currentModeConfig.color}
            strokeWidth="8"
            strokeDasharray={`${2 * Math.PI * 90}`}
            strokeDashoffset={`${2 * Math.PI * 90 * (1 - progress / 100)}`}
            strokeLinecap="round"
            style={{
              transition: 'stroke-dashoffset 1s linear'
            }}
          />
        </svg>
        
        {/* Timer Text */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#1f2937' }}>
            {formatTime(timeLeft)}
          </div>
          <div style={{ fontSize: '12px', color: currentModeConfig.color, fontWeight: '500' }}>
            {currentModeConfig.name}
          </div>
        </div>
      </div>
      
      {/* Control Buttons */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
        <button
          onClick={toggleTimer}
          style={{
            flex: 1,
            padding: '12px',
            background: isActive ? '#ef4444' : currentModeConfig.color,
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
        >
          {isActive ? 'Pause' : 'Start'}
        </button>
        <button
          onClick={resetTimer}
          style={{
            padding: '12px 24px',
            background: '#f3f4f6',
            color: '#374151',
            border: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer'
          }}
        >
          Reset
        </button>
      </div>
      
      {/* Stats */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '16px',
        padding: '16px',
        background: '#f9fafb',
        borderRadius: '8px'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#ef4444' }}>
            {sessions}
          </div>
          <div style={{ fontSize: '12px', color: '#6b7280' }}>Sessions</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#3b82f6' }}>
            {Math.floor(totalFocusTime / 60)}h {totalFocusTime % 60}m
          </div>
          <div style={{ fontSize: '12px', color: '#6b7280' }}>Focus Time</div>
        </div>
      </div>
      
      {/* Attention Score Integration */}
      {attentionScore > 0 && (
        <div style={{
          marginTop: '16px',
          padding: '12px',
          background: attentionScore > 70 ? '#10b98120' : '#ef444420',
          borderRadius: '8px',
          border: `1px solid ${attentionScore > 70 ? '#10b981' : '#ef4444'}30`
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              width: '8px',
              height: '8px',
              background: attentionScore > 70 ? '#10b981' : '#ef4444',
              borderRadius: '50%'
            }}></div>
            <div style={{ fontSize: '12px', color: '#374151' }}>
              Current Focus: <strong>{attentionScore}%</strong> - 
              {attentionScore > 70 ? ' Great focus!' : ' Try to improve focus'}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default StudyTimer
