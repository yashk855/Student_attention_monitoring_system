import { useState, useEffect } from 'react'

const StudyGoals = ({ attentionData, sessionHistory }) => {
  const [goals, setGoals] = useState([])
  const [newGoal, setNewGoal] = useState('')
  const [selectedType, setSelectedType] = useState('daily')
  const [showAddForm, setShowAddForm] = useState(false)
  
  useEffect(() => {
    // Load sample goals
    const sampleGoals = [
      {
        id: 1,
        title: 'Complete React Hooks Tutorial',
        type: 'daily',
        target: 120, // minutes
        current: 85,
        unit: 'minutes',
        deadline: new Date(Date.now() + 86400000), // tomorrow
        priority: 'high',
        completed: false
      },
      {
        id: 2,
        title: 'Maintain 80%+ Focus Average',
        type: 'weekly',
        target: 80,
        current: 75,
        unit: 'percent',
        deadline: new Date(Date.now() + 604800000), // next week
        priority: 'medium',
        completed: false
      },
      {
        id: 3,
        title: 'Finish 5 Study Sessions',
        type: 'daily',
        target: 5,
        current: 3,
        unit: 'sessions',
        deadline: new Date(Date.now() + 86400000),
        priority: 'high',
        completed: false
      },
      {
        id: 4,
        title: 'Review All Notes',
        type: 'monthly',
        target: 100,
        current: 45,
        unit: 'percent',
        deadline: new Date(Date.now() + 2592000000), // next month
        priority: 'low',
        completed: false
      }
    ]
    setGoals(sampleGoals)
  }, [])
  
  const goalTypes = {
    daily: { name: 'Daily', color: '#ef4444', icon: 'calendar' },
    weekly: { name: 'Weekly', color: '#3b82f6', icon: 'calendar-week' },
    monthly: { name: 'Monthly', color: '#8b5cf6', icon: 'calendar-month' },
    longterm: { name: 'Long-term', color: '#10b981', icon: 'infinity' }
  }
  
  const priorities = {
    high: { name: 'High', color: '#ef4444' },
    medium: { name: 'Medium', color: '#f59e0b' },
    low: { name: 'Low', color: '#10b981' }
  }
  
  const addGoal = () => {
    if (newGoal.trim()) {
      const goal = {
        id: Date.now(),
        title: newGoal,
        type: selectedType,
        target: selectedType === 'daily' ? 60 : selectedType === 'weekly' ? 300 : 1200,
        current: 0,
        unit: 'minutes',
        deadline: new Date(Date.now() + (selectedType === 'daily' ? 86400000 : selectedType === 'weekly' ? 604800000 : 2592000000)),
        priority: 'medium',
        completed: false
      }
      setGoals([goal, ...goals])
      setNewGoal('')
      setShowAddForm(false)
    }
  }
  
  const updateGoalProgress = (id, increment) => {
    setGoals(goals.map(goal => {
      if (goal.id === id) {
        const newCurrent = Math.min(goal.current + increment, goal.target)
        return {
          ...goal,
          current: newCurrent,
          completed: newCurrent >= goal.target
        }
      }
      return goal
    }))
  }
  
  const deleteGoal = (id) => {
    setGoals(goals.filter(goal => goal.id !== id))
  }
  
  const toggleGoalComplete = (id) => {
    setGoals(goals.map(goal => 
      goal.id === id ? { ...goal, completed: !goal.completed } : goal
    ))
  }
  
  const getProgressPercentage = (goal) => {
    return Math.min((goal.current / goal.target) * 100, 100)
  }
  
  const getProgressColor = (percentage) => {
    if (percentage >= 80) return '#10b981'
    if (percentage >= 50) return '#f59e0b'
    return '#ef4444'
  }
  
  const formatDeadline = (deadline) => {
    const now = new Date()
    const diff = deadline - now
    const days = Math.floor(diff / 86400000)
    const hours = Math.floor((diff % 86400000) / 3600000)
    
    if (days > 0) return `${days}d ${hours}h`
    if (hours > 0) return `${hours}h`
    return 'Due soon'
  }
  
  const filteredGoals = goals.filter(goal => goal.type === selectedType || selectedType === 'all')
  
  const stats = {
    total: goals.length,
    completed: goals.filter(g => g.completed).length,
    inProgress: goals.filter(g => !g.completed && g.current > 0).length,
    notStarted: goals.filter(g => g.current === 0).length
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
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#1f2937', margin: '0 0 8px 0' }}>
            Study Goals
          </h3>
          <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>
            Set and track your learning objectives
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          style={{
            padding: '8px 16px',
            background: '#3b82f6',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/>
          </svg>
          Add Goal
        </button>
      </div>
      
      {/* Add Goal Form */}
      {showAddForm && (
        <div style={{
          background: '#f9fafb',
          borderRadius: '8px',
          padding: '16px',
          marginBottom: '24px'
        }}>
          <div style={{ marginBottom: '12px' }}>
            <input
              type="text"
              value={newGoal}
              onChange={(e) => setNewGoal(e.target.value)}
              placeholder="Enter your goal..."
              style={{
                width: '100%',
                padding: '12px',
                border: '1px solid #e5e7eb',
                borderRadius: '6px',
                fontSize: '14px',
                marginBottom: '12px'
              }}
            />
            
            <div style={{ display: 'flex', gap: '12px' }}>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                style={{
                  flex: 1,
                  padding: '8px 12px',
                  border: '1px solid #e5e7eb',
                  borderRadius: '6px',
                  fontSize: '14px',
                  background: 'white'
                }}
              >
                {Object.entries(goalTypes).map(([key, type]) => (
                  <option key={key} value={key}>{type.name} Goal</option>
                ))}
              </select>
              
              <button
                onClick={addGoal}
                style={{
                  padding: '8px 16px',
                  background: '#10b981',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: 'pointer'
                }}
              >
                Add Goal
              </button>
              
              <button
                onClick={() => setShowAddForm(false)}
                style={{
                  padding: '8px 16px',
                  background: '#6b7280',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Stats Overview */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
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
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{stats.total}</div>
          <div style={{ fontSize: '12px', opacity: 0.9 }}>Total Goals</div>
        </div>
        
        <div style={{
          background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
          borderRadius: '8px',
          padding: '16px',
          color: 'white',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{stats.completed}</div>
          <div style={{ fontSize: '12px', opacity: 0.9 }}>Completed</div>
        </div>
        
        <div style={{
          background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
          borderRadius: '8px',
          padding: '16px',
          color: 'white',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{stats.inProgress}</div>
          <div style={{ fontSize: '12px', opacity: 0.9 }}>In Progress</div>
        </div>
        
        <div style={{
          background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
          borderRadius: '8px',
          padding: '16px',
          color: '#374151',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{stats.notStarted}</div>
          <div style={{ fontSize: '12px', opacity: 0.9 }}>Not Started</div>
        </div>
      </div>
      
      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', borderBottom: '1px solid #e5e7eb' }}>
        <button
          onClick={() => setSelectedType('all')}
          style={{
            padding: '8px 16px',
            background: selectedType === 'all' ? '#3b82f6' : 'transparent',
            color: selectedType === 'all' ? 'white' : '#374151',
            border: 'none',
            borderRadius: '6px 6px 0 0',
            fontSize: '14px',
            fontWeight: '500',
            cursor: 'pointer'
          }}
        >
          All Goals
        </button>
        {Object.entries(goalTypes).map(([key, type]) => (
          <button
            key={key}
            onClick={() => setSelectedType(key)}
            style={{
              padding: '8px 16px',
              background: selectedType === key ? type.color : 'transparent',
              color: selectedType === key ? 'white' : '#374151',
              border: 'none',
              borderRadius: '6px 6px 0 0',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer'
            }}
          >
            {type.name}
          </button>
        ))}
      </div>
      
      {/* Goals List */}
      <div style={{ spaceY: '16px' }}>
        {filteredGoals.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '40px',
            color: '#6b7280'
          }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>target</div>
            <p>No goals found. Start setting your learning objectives!</p>
          </div>
        ) : (
          filteredGoals.map(goal => {
            const progress = getProgressPercentage(goal)
            const progressColor = getProgressColor(progress)
            const typeConfig = goalTypes[goal.type]
            const priorityConfig = priorities[goal.priority]
            
            return (
              <div
                key={goal.id}
                style={{
                  background: goal.completed ? '#f0fdf4' : '#f9fafb',
                  borderRadius: '8px',
                  padding: '16px',
                  border: `1px solid ${goal.completed ? '#10b98130' : '#e5e7eb'}`,
                  borderLeft: `4px solid ${typeConfig.color}`
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <input
                        type="checkbox"
                        checked={goal.completed}
                        onChange={() => toggleGoalComplete(goal.id)}
                        style={{ cursor: 'pointer' }}
                      />
                      <h4 style={{ 
                        fontSize: '16px', 
                        fontWeight: '600', 
                        color: goal.completed ? '#10b981' : '#1f2937',
                        margin: 0,
                        textDecoration: goal.completed ? 'line-through' : 'none'
                      }}>
                        {goal.title}
                      </h4>
                    </div>
                    
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                      <span style={{
                        fontSize: '12px',
                        padding: '2px 8px',
                        background: `${typeConfig.color}20`,
                        color: typeConfig.color,
                        borderRadius: '4px',
                        fontWeight: '500'
                      }}>
                        {typeConfig.name}
                      </span>
                      
                      <span style={{
                        fontSize: '12px',
                        padding: '2px 8px',
                        background: `${priorityConfig.color}20`,
                        color: priorityConfig.color,
                        borderRadius: '4px',
                        fontWeight: '500'
                      }}>
                        {priorityConfig.name}
                      </span>
                      
                      <span style={{ fontSize: '12px', color: '#6b7280' }}>
                        Due: {formatDeadline(goal.deadline)}
                      </span>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      onClick={() => updateGoalProgress(goal.id, 10)}
                      style={{
                        padding: '4px 8px',
                        background: '#10b981',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        fontSize: '12px',
                        cursor: 'pointer'
                      }}
                    >
                      +10
                    </button>
                    <button
                      onClick={() => deleteGoal(goal.id)}
                      style={{
                        padding: '4px 8px',
                        background: '#ef4444',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        fontSize: '12px',
                        cursor: 'pointer'
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
                
                {/* Progress Bar */}
                <div style={{ marginBottom: '8px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span style={{ fontSize: '12px', color: '#6b7280' }}>
                      Progress: {goal.current} / {goal.target} {goal.unit}
                    </span>
                    <span style={{ fontSize: '12px', fontWeight: '600', color: progressColor }}>
                      {progress.toFixed(1)}%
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
                      width: `${progress}%`,
                      background: progressColor,
                      borderRadius: '4px',
                      transition: 'width 0.3s ease'
                    }} />
                  </div>
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}

export default StudyGoals
