import { useState, useEffect, useRef, useCallback } from 'react'

const GazeTracker = ({ attentionScore, onGazeData, isActive }) => {
  const [gazeData, setGazeData] = useState({
    currentGaze: 'center',
    gazeHistory: [],
    heatMapData: {},
    statistics: {
      center: 0,
      left: 0,
      right: 0,
      up: 0,
      down: 0
    },
    patterns: [],
    focusPoints: []
  })
  
  const [isTracking, setIsTracking] = useState(false)
  const [showHeatMap, setShowHeatMap] = useState(false)
  const [showPatterns, setShowPatterns] = useState(false)
  const canvasRef = useRef(null)
  const heatMapCanvasRef = useRef(null)
  const animationFrameRef = useRef(null)
  
  // Gaze directions and their properties
  const gazeDirections = {
    center: { name: 'Center', color: '#10b981', angle: 0, x: 50, y: 50 },
    left: { name: 'Left', color: '#3b82f6', angle: -90, x: 20, y: 50 },
    right: { name: 'Right', color: '#8b5cf6', angle: 90, x: 80, y: 50 },
    up: { name: 'Up', color: '#f59e0b', angle: 0, x: 50, y: 20 },
    down: { name: 'Down', color: '#ef4444', angle: 180, x: 50, y: 80 }
  }
  
  // Initialize gaze tracking
  useEffect(() => {
    if (isActive && !isTracking) {
      setIsTracking(true)
      startGazeSimulation()
    } else if (!isActive && isTracking) {
      setIsTracking(false)
      stopGazeSimulation()
    }
    
    return () => {
      stopGazeSimulation()
    }
  }, [isActive])
  
  // Simulate gaze tracking (in real implementation, this would use actual eye tracking)
  const startGazeSimulation = () => {
    let lastGazeChange = Date.now()
    
    const simulateGaze = () => {
      const now = Date.now()
      const directions = Object.keys(gazeDirections)
      
      // Simulate realistic gaze patterns
      let newGaze
      const timeSinceLastChange = now - lastGazeChange
      
      if (timeSinceLastChange < 2000) {
        // Stay in current direction or nearby
        const currentDir = gazeData.currentGaze
        const nearbyDirections = getNearbyDirections(currentDir)
        newGaze = nearbyDirections[Math.floor(Math.random() * nearbyDirections.length)]
      } else {
        // Change to any direction
        newGaze = directions[Math.floor(Math.random() * directions.length)]
        lastGazeChange = now
      }
      
      // Add attention score influence (higher attention = more center gaze)
      if (attentionScore > 70 && Math.random() < 0.6) {
        newGaze = 'center'
      } else if (attentionScore < 40 && Math.random() < 0.4) {
        newGaze = ['left', 'right', 'up', 'down'][Math.floor(Math.random() * 4)]
      }
      
      updateGazeData(newGaze)
      animationFrameRef.current = requestAnimationFrame(simulateGaze)
    }
    
    animationFrameRef.current = requestAnimationFrame(simulateGaze)
  }
  
  const stopGazeSimulation = () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current)
      animationFrameRef.current = null
    }
  }
  
  const getNearbyDirections = (current) => {
    const nearby = {
      center: ['center', 'up', 'down', 'left', 'right'],
      left: ['left', 'center', 'up', 'down'],
      right: ['right', 'center', 'up', 'down'],
      up: ['up', 'center', 'left', 'right'],
      down: ['down', 'center', 'left', 'right']
    }
    return nearby[current] || ['center']
  }
  
  const updateGazeData = (newGaze) => {
    setGazeData(prev => {
      const timestamp = Date.now()
      const newHistory = [...prev.gazeHistory, { direction: newGaze, timestamp, attentionScore }].slice(-100) // Keep last 100 points
      
      // Update statistics
      const newStats = { ...prev.statistics }
      newStats[newGaze] = (newStats[newGaze] || 0) + 1
      
      // Update heat map data
      const newHeatMapData = { ...prev.heatMapData }
      const key = `${newGaze}_${Math.floor(timestamp / 1000) % 60}` // Group by second
      newHeatMapData[key] = (newHeatMapData[key] || 0) + 1
      
      // Detect patterns
      const newPatterns = detectPatterns(newHistory)
      
      // Update focus points
      const newFocusPoints = [...prev.focusPoints, {
        x: gazeDirections[newGaze].x,
        y: gazeDirections[newGaze].y,
        timestamp,
        intensity: attentionScore / 100
      }].slice(-50) // Keep last 50 points
      
      const updatedData = {
        currentGaze: newGaze,
        gazeHistory: newHistory,
        heatMapData: newHeatMapData,
        statistics: newStats,
        patterns: newPatterns,
        focusPoints: newFocusPoints
      }
      
      // Notify parent component
      if (onGazeData) {
        onGazeData(updatedData)
      }
      
      return updatedData
    })
  }
  
  const detectPatterns = (history) => {
    if (history.length < 10) return []
    
    const patterns = []
    const recent = history.slice(-20)
    
    // Detect rapid gaze switching
    let switches = 0
    for (let i = 1; i < recent.length; i++) {
      if (recent[i].direction !== recent[i-1].direction) {
        switches++
      }
    }
    
    if (switches > 10) {
      patterns.push({
        type: 'rapid_switching',
        description: 'Rapid gaze switching detected',
        severity: 'high',
        suggestion: 'Try to maintain focus on one area'
      })
    }
    
    // Detect distraction (looking away from center)
    const nonCenterCount = recent.filter(g => g.direction !== 'center').length
    if (nonCenterCount > recent.length * 0.7) {
      patterns.push({
        type: 'distraction',
        description: 'Frequent distraction detected',
        severity: 'medium',
        suggestion: 'Minimize distractions in your environment'
      })
    }
    
    // Detect good focus pattern
    const centerCount = recent.filter(g => g.direction === 'center').length
    if (centerCount > recent.length * 0.6) {
      patterns.push({
        type: 'good_focus',
        description: 'Excellent focus maintained',
        severity: 'positive',
        suggestion: 'Keep up the great focus!'
      })
    }
    
    return patterns
  }
  
  // Draw gaze visualization
  const drawGazeVisualization = useCallback(() => {
    if (!canvasRef.current) return
    
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const width = canvas.width
    const height = canvas.height
    
    // Clear canvas
    ctx.clearRect(0, 0, width, height)
    
    // Draw background
    ctx.fillStyle = '#f9fafb'
    ctx.fillRect(0, 0, width, height)
    
    // Draw grid
    ctx.strokeStyle = '#e5e7eb'
    ctx.lineWidth = 1
    for (let i = 0; i <= 10; i++) {
      const x = (width / 10) * i
      const y = (height / 10) * i
      
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, height)
      ctx.stroke()
      
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(width, y)
      ctx.stroke()
    }
    
    // Draw focus points
    gazeData.focusPoints.forEach((point, index) => {
      const opacity = (index / gazeData.focusPoints.length) * 0.5
      const size = 5 + point.intensity * 10
      
      ctx.fillStyle = `rgba(59, 130, 246, ${opacity})`
      ctx.beginPath()
      ctx.arc(
        (point.x / 100) * width,
        (point.y / 100) * height,
        size,
        0,
        2 * Math.PI
      )
      ctx.fill()
    })
    
    // Draw current gaze indicator
    const currentGazeConfig = gazeDirections[gazeData.currentGaze]
    const x = (currentGazeConfig.x / 100) * width
    const y = (currentGazeConfig.y / 100) * height
    
    // Outer circle
    ctx.fillStyle = `${currentGazeConfig.color}20`
    ctx.beginPath()
    ctx.arc(x, y, 30, 0, 2 * Math.PI)
    ctx.fill()
    
    // Inner circle
    ctx.fillStyle = currentGazeConfig.color
    ctx.beginPath()
    ctx.arc(x, y, 15, 0, 2 * Math.PI)
    ctx.fill()
    
    // Center dot
    ctx.fillStyle = 'white'
    ctx.beginPath()
    ctx.arc(x, y, 5, 0, 2 * Math.PI)
    ctx.fill()
    
    // Draw direction lines
    ctx.strokeStyle = currentGazeConfig.color
    ctx.lineWidth = 2
    ctx.setLineDash([5, 5])
    
    Object.entries(gazeDirections).forEach(([direction, config]) => {
      if (direction !== gazeData.currentGaze) {
        const targetX = (config.x / 100) * width
        const targetY = (config.y / 100) * height
        
        ctx.beginPath()
        ctx.moveTo(x, y)
        ctx.lineTo(targetX, targetY)
        ctx.stroke()
      }
    })
    
    ctx.setLineDash([])
  }, [gazeData])
  
  // Draw heat map
  const drawHeatMap = useCallback(() => {
    if (!heatMapCanvasRef.current) return
    
    const canvas = heatMapCanvasRef.current
    const ctx = canvas.getContext('2d')
    const width = canvas.width
    const height = canvas.height
    
    // Clear canvas
    ctx.clearRect(0, 0, width, height)
    
    // Draw background
    ctx.fillStyle = '#1f2937'
    ctx.fillRect(0, 0, width, height)
    
    // Draw heat map based on statistics
    const maxCount = Math.max(...Object.values(gazeData.statistics))
    
    Object.entries(gazeData.statistics).forEach(([direction, count]) => {
      if (count > 0) {
        const config = gazeDirections[direction]
        const intensity = count / maxCount
        const x = (config.x / 100) * width
        const y = (config.y / 100) * height
        
        // Create gradient for heat effect
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, 40)
        gradient.addColorStop(0, `rgba(239, 68, 68, ${intensity})`)
        gradient.addColorStop(0.5, `rgba(245, 158, 11, ${intensity * 0.7})`)
        gradient.addColorStop(1, `rgba(16, 185, 129, ${intensity * 0.3})`)
        
        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(x, y, 40, 0, 2 * Math.PI)
        ctx.fill()
      }
    })
  }, [gazeData.statistics])
  
  useEffect(() => {
    drawGazeVisualization()
  }, [gazeData, drawGazeVisualization])
  
  useEffect(() => {
    if (showHeatMap) {
      drawHeatMap()
    }
  }, [showHeatMap, gazeData.statistics, drawHeatMap])
  
  const getTotalGazeCount = () => {
    return Object.values(gazeData.statistics).reduce((a, b) => a + b, 0)
  }
  
  const getDominantGaze = () => {
    const maxCount = Math.max(...Object.values(gazeData.statistics))
    const dominant = Object.entries(gazeData.statistics).find(([_, count]) => count === maxCount)
    return dominant ? dominant[0] : 'center'
  }
  
  return (
    <div style={{
      background: 'white',
      borderRadius: '12px',
      padding: '24px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      maxWidth: '800px',
      margin: '0 auto'
    }}>
      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#1f2937', margin: '0 0 8px 0' }}>
          Gaze Tracking System
        </h3>
        <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>
          Real-time eye movement analysis and focus pattern detection
        </p>
      </div>
      
      {/* Controls */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
        <button
          onClick={() => setShowHeatMap(!showHeatMap)}
          style={{
            padding: '8px 16px',
            background: showHeatMap ? '#ef4444' : '#3b82f6',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            fontSize: '14px',
            fontWeight: '500',
            cursor: 'pointer'
          }}
        >
          {showHeatMap ? 'Hide' : 'Show'} Heat Map
        </button>
        
        <button
          onClick={() => setShowPatterns(!showPatterns)}
          style={{
            padding: '8px 16px',
            background: showPatterns ? '#ef4444' : '#10b981',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            fontSize: '14px',
            fontWeight: '500',
            cursor: 'pointer'
          }}
        >
          {showPatterns ? 'Hide' : 'Show'} Patterns
        </button>
        
        <div style={{
          padding: '8px 16px',
          background: isTracking ? '#10b981' : '#6b7280',
          color: 'white',
          borderRadius: '6px',
          fontSize: '14px',
          fontWeight: '500'
        }}>
          {isTracking ? 'Tracking Active' : 'Tracking Inactive'}
        </div>
      </div>
      
      {/* Current Gaze Display */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '16px',
        marginBottom: '24px'
      }}>
        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: '8px',
          padding: '16px',
          color: 'white',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '14px', opacity: 0.9, marginBottom: '4px' }}>Current Gaze</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>
            {gazeDirections[gazeData.currentGaze].name}
          </div>
        </div>
        
        <div style={{
          background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
          borderRadius: '8px',
          padding: '16px',
          color: 'white',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '14px', opacity: 0.9, marginBottom: '4px' }}>Dominant Gaze</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>
            {gazeDirections[getDominantGaze()].name}
          </div>
        </div>
        
        <div style={{
          background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
          borderRadius: '8px',
          padding: '16px',
          color: 'white',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '14px', opacity: 0.9, marginBottom: '4px' }}>Total Samples</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>
            {getTotalGazeCount()}
          </div>
        </div>
        
        <div style={{
          background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
          borderRadius: '8px',
          padding: '16px',
          color: 'white',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '14px', opacity: 0.9, marginBottom: '4px' }}>Focus Quality</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>
            {gazeData.statistics.center > getTotalGazeCount() * 0.6 ? 'Excellent' : 
             gazeData.statistics.center > getTotalGazeCount() * 0.4 ? 'Good' : 'Needs Improvement'}
          </div>
        </div>
      </div>
      
      {/* Gaze Visualization */}
      <div style={{
        background: '#f9fafb',
        borderRadius: '8px',
        padding: '20px',
        marginBottom: '24px'
      }}>
        <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', margin: '0 0 16px 0' }}>
          Real-time Gaze Visualization
        </h4>
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          style={{
            width: '100%',
            maxWidth: '400px',
            height: 'auto',
            background: 'white',
            borderRadius: '8px',
            border: '1px solid #e5e7eb'
          }}
        />
      </div>
      
      {/* Heat Map */}
      {showHeatMap && (
        <div style={{
          background: '#f9fafb',
          borderRadius: '8px',
          padding: '20px',
          marginBottom: '24px'
        }}>
          <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', margin: '0 0 16px 0' }}>
            Gaze Heat Map
          </h4>
          <canvas
            ref={heatMapCanvasRef}
            width={400}
            height={400}
            style={{
              width: '100%',
              maxWidth: '400px',
              height: 'auto',
              background: '#1f2937',
              borderRadius: '8px',
              border: '1px solid #e5e7eb'
            }}
          />
        </div>
      )}
      
      {/* Gaze Statistics */}
      <div style={{
        background: '#f9fafb',
        borderRadius: '8px',
        padding: '20px',
        marginBottom: '24px'
      }}>
        <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', margin: '0 0 16px 0' }}>
          Gaze Distribution Statistics
        </h4>
        <div style={{ spaceY: '12px' }}>
          {Object.entries(gazeData.statistics).map(([direction, count]) => {
            const percentage = getTotalGazeCount() > 0 ? (count / getTotalGazeCount()) * 100 : 0
            const config = gazeDirections[direction]
            
            return (
              <div key={direction} style={{ marginBottom: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span style={{ fontSize: '14px', color: '#374151', fontWeight: '500' }}>
                    {config.name}
                  </span>
                  <span style={{ fontSize: '14px', color: '#6b7280' }}>
                    {count} ({percentage.toFixed(1)}%)
                  </span>
                </div>
                <div style={{
                  height: '8px',
                  background: '#e5e7eb',
                  borderRadius: '4px',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    height: '100%',
                    width: `${percentage}%`,
                    background: config.color,
                    borderRadius: '4px',
                    transition: 'width 0.3s ease'
                  }} />
                </div>
              </div>
            )
          })}
        </div>
      </div>
      
      {/* Pattern Analysis */}
      {showPatterns && gazeData.patterns.length > 0 && (
        <div style={{
          background: '#f9fafb',
          borderRadius: '8px',
          padding: '20px',
          marginBottom: '24px'
        }}>
          <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', margin: '0 0 16px 0' }}>
            Detected Patterns
          </h4>
          <div style={{ spaceY: '12px' }}>
            {gazeData.patterns.map((pattern, index) => (
              <div
                key={index}
                style={{
                  padding: '12px',
                  background: pattern.severity === 'high' ? '#fef2f2' :
                           pattern.severity === 'medium' ? '#fef3c7' :
                           pattern.severity === 'positive' ? '#f0fdf4' : '#f9fafb',
                  borderRadius: '6px',
                  border: `1px solid ${
                    pattern.severity === 'high' ? '#ef444430' :
                    pattern.severity === 'medium' ? '#f59e0b30' :
                    pattern.severity === 'positive' ? '#10b98130' : '#e5e7eb'
                  }`,
                  borderLeft: `4px solid ${
                    pattern.severity === 'high' ? '#ef4444' :
                    pattern.severity === 'medium' ? '#f59e0b' :
                    pattern.severity === 'positive' ? '#10b981' : '#6b7280'
                  }`
                }}
              >
                <div style={{ fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '4px' }}>
                  {pattern.description}
                </div>
                <div style={{ fontSize: '12px', color: '#6b7280' }}>
                  <strong>Suggestion:</strong> {pattern.suggestion}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      
      {/* Focus Quality Assessment */}
      <div style={{
        background: '#f9fafb',
        borderRadius: '8px',
        padding: '20px'
      }}>
        <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', margin: '0 0 16px 0' }}>
          Focus Quality Assessment
        </h4>
        <div style={{
          padding: '16px',
          background: gazeData.statistics.center > getTotalGazeCount() * 0.6 ? '#f0fdf4' :
                     gazeData.statistics.center > getTotalGazeCount() * 0.4 ? '#fef3c7' : '#fef2f2',
          borderRadius: '8px',
          border: `1px solid ${
            gazeData.statistics.center > getTotalGazeCount() * 0.6 ? '#10b98130' :
            gazeData.statistics.center > getTotalGazeCount() * 0.4 ? '#f59e0b30' : '#ef444430'
          }`
        }}>
          <div style={{ fontSize: '14px', color: '#374151', lineHeight: '1.5' }}>
            <strong>Focus Quality:</strong> {
              gazeData.statistics.center > getTotalGazeCount() * 0.6 ? 'Excellent - You maintain strong center focus' :
              gazeData.statistics.center > getTotalGazeCount() * 0.4 ? 'Good - Decent focus with some distractions' :
              'Needs Improvement - Consider minimizing distractions'
            }
          </div>
          <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '8px' }}>
            Center focus: {((gazeData.statistics.center / getTotalGazeCount()) * 100).toFixed(1)}% of total gaze time
          </div>
        </div>
      </div>
    </div>
  )
}

export default GazeTracker
