import { useState, useEffect, useRef } from 'react'

const ReportsGraphs = ({ attentionData, sessionHistory = [] }) => {
  const [selectedChart, setSelectedChart] = useState('line')
  const [timeRange, setTimeRange] = useState('today')
  const canvasRef = useRef(null)
  
  // Generate sample data if no real data provided
  const generateSampleData = () => {
    const hours = []
    const scores = []
    const now = new Date()
    
    for (let i = 0; i < 24; i++) {
      const hour = new Date(now - (23 - i) * 60 * 60 * 1000)
      hours.push(hour.getHours() + ':00')
      // Simulate attention patterns (lower during lunch, higher in morning/evening)
      const baseScore = 75
      const timeVariation = Math.sin((i - 6) * Math.PI / 12) * 20
      const randomVariation = (Math.random() - 0.5) * 10
      scores.push(Math.max(20, Math.min(100, baseScore + timeVariation + randomVariation)))
    }
    
    return { hours, scores }
  }
  
  const sampleData = generateSampleData()
  
  // Generate weekly data
  const generateWeeklyData = () => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    const scores = days.map(() => 60 + Math.random() * 30)
    return { days, scores }
  }
  
  const weeklyData = generateWeeklyData()
  
  // Generate engagement distribution
  const generateEngagementData = () => {
    return {
      'Highly Engaged': Math.floor(Math.random() * 20) + 10,
      'Engaged': Math.floor(Math.random() * 30) + 20,
      'Neutral': Math.floor(Math.random() * 25) + 15,
      'Distracted': Math.floor(Math.random() * 20) + 10,
      'Highly Distracted': Math.floor(Math.random() * 10) + 5
    }
  }
  
  const engagementData = generateEngagementData()
  
  // Generate gaze distribution
  const generateGazeData = () => {
    return {
      'Center': Math.floor(Math.random() * 40) + 30,
      'Left': Math.floor(Math.random() * 20) + 10,
      'Right': Math.floor(Math.random() * 20) + 10,
      'Up': Math.floor(Math.random() * 15) + 5,
      'Down': Math.floor(Math.random() * 15) + 5
    }
  }
  
  const gazeData = generateGazeData()
  
  // Calculate statistics
  const calculateStats = (scores) => {
    if (scores.length === 0) return { avg: 0, max: 0, min: 0, trend: 'stable' }
    
    const avg = scores.reduce((a, b) => a + b, 0) / scores.length
    const max = Math.max(...scores)
    const min = Math.min(...scores)
    
    // Calculate trend
    const firstHalf = scores.slice(0, Math.floor(scores.length / 2))
    const secondHalf = scores.slice(Math.floor(scores.length / 2))
    const firstAvg = firstHalf.reduce((a, b) => a + b, 0) / firstHalf.length
    const secondAvg = secondHalf.reduce((a, b) => a + b, 0) / secondHalf.length
    
    let trend = 'stable'
    if (secondAvg > firstAvg + 5) trend = 'improving'
    else if (secondAvg < firstAvg - 5) trend = 'declining'
    
    return { avg: avg.toFixed(1), max, min, trend }
  }
  
  const stats = calculateStats(sampleData.scores)
  
  // Draw line chart
  const drawLineChart = (canvas, data) => {
    const ctx = canvas.getContext('2d')
    const width = canvas.width
    const height = canvas.height
    const padding = 40
    
    // Clear canvas
    ctx.clearRect(0, 0, width, height)
    
    // Draw axes
    ctx.strokeStyle = '#e5e7eb'
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(padding, padding)
    ctx.lineTo(padding, height - padding)
    ctx.lineTo(width - padding, height - padding)
    ctx.stroke()
    
    // Draw grid lines
    ctx.strokeStyle = '#f3f4f6'
    for (let i = 0; i <= 5; i++) {
      const y = padding + (height - 2 * padding) * i / 5
      ctx.beginPath()
      ctx.moveTo(padding, y)
      ctx.lineTo(width - padding, y)
      ctx.stroke()
    }
    
    // Draw data
    const xStep = (width - 2 * padding) / (data.hours.length - 1)
    const yScale = (height - 2 * padding) / 100
    
    // Draw line
    ctx.strokeStyle = '#3b82f6'
    ctx.lineWidth = 2
    ctx.beginPath()
    data.scores.forEach((score, i) => {
      const x = padding + i * xStep
      const y = height - padding - score * yScale
      if (i === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    })
    ctx.stroke()
    
    // Draw points
    data.scores.forEach((score, i) => {
      const x = padding + i * xStep
      const y = height - padding - score * yScale
      ctx.fillStyle = score < 70 ? '#ef4444' : '#10b981'
      ctx.beginPath()
      ctx.arc(x, y, 3, 0, 2 * Math.PI)
      ctx.fill()
    })
    
    // Draw labels
    ctx.fillStyle = '#6b7280'
    ctx.font = '10px sans-serif'
    ctx.textAlign = 'center'
    
    // X-axis labels (show every 4th hour)
    data.hours.forEach((hour, i) => {
      if (i % 4 === 0) {
        const x = padding + i * xStep
        ctx.fillText(hour, x, height - padding + 20)
      }
    })
    
    // Y-axis labels
    ctx.textAlign = 'right'
    for (let i = 0; i <= 5; i++) {
      const y = padding + (height - 2 * padding) * i / 5
      const value = 100 - i * 20
      ctx.fillText(value + '%', padding - 10, y + 3)
    }
  }
  
  // Draw bar chart
  const drawBarChart = (canvas, data) => {
    const ctx = canvas.getContext('2d')
    const width = canvas.width
    const height = canvas.height
    const padding = 40
    
    ctx.clearRect(0, 0, width, height)
    
    // Draw axes
    ctx.strokeStyle = '#e5e7eb'
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(padding, padding)
    ctx.lineTo(padding, height - padding)
    ctx.lineTo(width - padding, height - padding)
    ctx.stroke()
    
    // Draw bars
    const barWidth = (width - 2 * padding) / data.days.length * 0.6
    const barSpacing = (width - 2 * padding) / data.days.length
    const maxValue = Math.max(...data.scores)
    const yScale = (height - 2 * padding) / maxValue
    
    data.scores.forEach((score, i) => {
      const x = padding + i * barSpacing + (barSpacing - barWidth) / 2
      const barHeight = score * yScale
      const y = height - padding - barHeight
      
      // Bar gradient
      const gradient = ctx.createLinearGradient(0, y, 0, height - padding)
      gradient.addColorStop(0, score > 70 ? '#10b981' : '#f59e0b')
      gradient.addColorStop(1, score > 70 ? '#059669' : '#d97706')
      
      ctx.fillStyle = gradient
      ctx.fillRect(x, y, barWidth, barHeight)
      
      // Value label
      ctx.fillStyle = '#374151'
      ctx.font = '10px sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(score.toFixed(0), x + barWidth / 2, y - 5)
      
      // Day label
      ctx.fillText(data.days[i], x + barWidth / 2, height - padding + 20)
    })
  }
  
  // Draw pie chart
  const drawPieChart = (canvas, data) => {
    const ctx = canvas.getContext('2d')
    const width = canvas.width
    const height = canvas.height
    const centerX = width / 2
    const centerY = height / 2
    const radius = Math.min(width, height) / 2 - 40
    
    ctx.clearRect(0, 0, width, height)
    
    const colors = ['#10b981', '#3b82f6', '#f59e0b', '#f97316', '#ef4444']
    const total = Object.values(data).reduce((a, b) => a + b, 0)
    let currentAngle = -Math.PI / 2
    
    Object.entries(data).forEach(([label, value], i) => {
      const sliceAngle = (value / total) * 2 * Math.PI
      
      // Draw slice
      ctx.fillStyle = colors[i % colors.length]
      ctx.beginPath()
      ctx.moveTo(centerX, centerY)
      ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle)
      ctx.closePath()
      ctx.fill()
      
      // Draw label
      const labelAngle = currentAngle + sliceAngle / 2
      const labelX = centerX + Math.cos(labelAngle) * (radius * 0.7)
      const labelY = centerY + Math.sin(labelAngle) * (radius * 0.7)
      
      ctx.fillStyle = 'white'
      ctx.font = 'bold 12px sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(value + '%', labelX, labelY)
      
      currentAngle += sliceAngle
    })
    
    // Draw legend
    ctx.fillStyle = '#374151'
    ctx.font = '10px sans-serif'
    ctx.textAlign = 'left'
    
    Object.entries(data).forEach(([label, value], i) => {
      const legendY = 20 + i * 20
      ctx.fillStyle = colors[i % colors.length]
      ctx.fillRect(10, legendY - 8, 12, 12)
      
      ctx.fillStyle = '#374151'
      ctx.fillText(`${label} (${value}%)`, 30, legendY)
    })
  }
  
  // Use effect to draw charts
  useEffect(() => {
    if (!canvasRef.current) return
    
    const canvas = canvasRef.current
    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight
    
    switch (selectedChart) {
      case 'line':
        drawLineChart(canvas, sampleData)
        break
      case 'bar':
        drawBarChart(canvas, weeklyData)
        break
      case 'pie':
        drawPieChart(canvas, engagementData)
        break
      default:
        drawLineChart(canvas, sampleData)
    }
  }, [selectedChart, timeRange])
  
  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'improving': return 'up'
      case 'declining': return 'down'
      default: return 'stable'
    }
  }
  
  const getTrendColor = (trend) => {
    switch (trend) {
      case 'improving': return '#10b981'
      case 'declining': return '#ef4444'
      default: return '#6b7280'
    }
  }
  
  return (
    <div style={{
      background: 'white',
      borderRadius: '12px',
      padding: '24px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
    }}>
      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937', margin: '0 0 8px 0' }}>
          Reports & Analytics
        </h2>
        <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>
          Track your attention patterns and study performance
        </p>
      </div>
      
      {/* Controls */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
        <div style={{ display: 'flex', gap: '8px' }}>
          {['line', 'bar', 'pie'].map((chart) => (
            <button
              key={chart}
              onClick={() => setSelectedChart(chart)}
              style={{
                padding: '8px 16px',
                background: selectedChart === chart ? '#3b82f6' : '#f3f4f6',
                color: selectedChart === chart ? 'white' : '#374151',
                border: 'none',
                borderRadius: '6px',
                fontSize: '14px',
                fontWeight: '500',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => {
                if (selectedChart !== chart) {
                  e.target.style.background = '#e5e7eb'
                }
              }}
              onMouseLeave={(e) => {
                if (selectedChart !== chart) {
                  e.target.style.background = '#f3f4f6'
                }
              }}
            >
              {chart === 'line' ? 'Trend' : chart === 'bar' ? 'Weekly' : 'Distribution'}
            </button>
          ))}
        </div>
        
        <div style={{ display: 'flex', gap: '8px' }}>
          {['today', 'week', 'month'].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              style={{
                padding: '6px 12px',
                background: timeRange === range ? '#10b981' : '#f3f4f6',
                color: timeRange === range ? 'white' : '#374151',
                border: 'none',
                borderRadius: '6px',
                fontSize: '12px',
                fontWeight: '500',
                cursor: 'pointer',
                textTransform: 'capitalize'
              }}
            >
              {range}
            </button>
          ))}
        </div>
      </div>
      
      {/* Statistics Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr)', gap: '16px', marginBottom: '24px' }}>
        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: '8px',
          padding: '16px',
          color: 'white'
        }}>
          <div style={{ fontSize: '14px', opacity: 0.9, marginBottom: '4px' }}>Average Score</div>
          <div style={{ fontSize: '28px', fontWeight: 'bold' }}>{stats.avg}%</div>
        </div>
        
        <div style={{
          background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
          borderRadius: '8px',
          padding: '16px',
          color: 'white'
        }}>
          <div style={{ fontSize: '14px', opacity: 0.9, marginBottom: '4px' }}>Peak Score</div>
          <div style={{ fontSize: '28px', fontWeight: 'bold' }}>{stats.max}%</div>
        </div>
        
        <div style={{
          background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
          borderRadius: '8px',
          padding: '16px',
          color: 'white'
        }}>
          <div style={{ fontSize: '14px', opacity: 0.9, marginBottom: '4px' }}>Lowest Score</div>
          <div style={{ fontSize: '28px', fontWeight: 'bold' }}>{stats.min}%</div>
        </div>
        
        <div style={{
          background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
          borderRadius: '8px',
          padding: '16px',
          color: 'white'
        }}>
          <div style={{ fontSize: '14px', opacity: 0.9, marginBottom: '4px' }}>Trend</div>
          <div style={{ fontSize: '20px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span>{getTrendIcon(stats.trend) === 'up' ? 'up' : getTrendIcon(stats.trend) === 'down' ? 'down' : 'stable'}</span>
            <span style={{ fontSize: '16px', textTransform: 'capitalize' }}>{stats.trend}</span>
          </div>
        </div>
      </div>
      
      {/* Main Chart */}
      <div style={{
        background: '#f9fafb',
        borderRadius: '8px',
        padding: '20px',
        marginBottom: '24px'
      }}>
        <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', margin: '0 0 16px 0' }}>
          {selectedChart === 'line' ? 'Attention Trend (24 Hours)' : 
           selectedChart === 'bar' ? 'Weekly Performance' : 
           'Engagement Distribution'}
        </h3>
        <canvas
          ref={canvasRef}
          style={{
            width: '100%',
            height: '300px',
            background: 'white',
            borderRadius: '4px'
          }}
        />
      </div>
      
      {/* Additional Charts Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr)', gap: '16px' }}>
        {/* Gaze Distribution */}
        <div style={{
          background: '#f9fafb',
          borderRadius: '8px',
          padding: '16px'
        }}>
          <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', margin: '0 0 12px 0' }}>
            Gaze Direction Distribution
          </h4>
          <div style={{ spaceY: '8px' }}>
            {Object.entries(gazeData).map(([direction, percentage]) => (
              <div key={direction} style={{ marginBottom: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span style={{ fontSize: '12px', color: '#6b7280' }}>{direction}</span>
                  <span style={{ fontSize: '12px', fontWeight: '600', color: '#374151' }}>{percentage}%</span>
                </div>
                <div style={{
                  height: '6px',
                  background: '#e5e7eb',
                  borderRadius: '3px',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    height: '100%',
                    width: `${percentage}%`,
                    background: direction === 'Center' ? '#10b981' : '#3b82f6',
                    borderRadius: '3px',
                    transition: 'width 0.3s ease'
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Session Summary */}
        <div style={{
          background: '#f9fafb',
          borderRadius: '8px',
          padding: '16px'
        }}>
          <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', margin: '0 0 12px 0' }}>
            Session Summary
          </h4>
          <div style={{ spaceY: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontSize: '12px', color: '#6b7280' }}>Total Sessions</span>
              <span style={{ fontSize: '12px', fontWeight: '600', color: '#374151' }}>12</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontSize: '12px', color: '#6b7280' }}>Study Time</span>
              <span style={{ fontSize: '12px', fontWeight: '600', color: '#374151' }}>4h 32m</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontSize: '12px', color: '#6b7280' }}>Focus Time</span>
              <span style={{ fontSize: '12px', fontWeight: '600', color: '#374151' }}>3h 15m</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontSize: '12px', color: '#6b7280' }}>Breaks Taken</span>
              <span style={{ fontSize: '12px', fontWeight: '600', color: '#374151' }}>8</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '12px', color: '#6b7280' }}>Productivity</span>
              <span style={{ fontSize: '12px', fontWeight: '600', color: '#10b981' }}>72%</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Export Options */}
      <div style={{
        marginTop: '24px',
        padding: '16px',
        background: '#f3f4f6',
        borderRadius: '8px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
          <div style={{ fontSize: '14px', fontWeight: '600', color: '#374151' }}>Export Reports</div>
          <div style={{ fontSize: '12px', color: '#6b7280' }}>Download your attention data</div>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button style={{
            padding: '8px 16px',
            background: 'white',
            color: '#374151',
            border: '1px solid #d1d5db',
            borderRadius: '6px',
            fontSize: '12px',
            fontWeight: '500',
            cursor: 'pointer'
          }}>
            Export PDF
          </button>
          <button style={{
            padding: '8px 16px',
            background: '#3b82f6',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            fontSize: '12px',
            fontWeight: '500',
            cursor: 'pointer'
          }}>
            Export CSV
          </button>
        </div>
      </div>
    </div>
  )
}

export default ReportsGraphs
