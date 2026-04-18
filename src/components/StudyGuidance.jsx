const StudyGuidance = ({ attentionScore, gazeDirection, engagementLevel }) => {
  const getGuidanceLevel = (score) => {
    if (score >= 80) return 'excellent'
    if (score >= 60) return 'good'
    if (score >= 40) return 'moderate'
    if (score >= 20) return 'low'
    return 'critical'
  }

  const getGuidanceData = (level) => {
    const guidanceMap = {
      excellent: {
        color: '#10b981',
        title: 'Excellent Focus! Keep It Up!',
        message: 'You\'re performing at your peak. Maintain this momentum.',
        tips: [
          'Take a 5-minute break every 25-30 minutes',
          'Stay hydrated and maintain good posture',
          'Continue with your current study strategy',
          'Consider rewarding yourself after achieving goals'
        ],
        nextSteps: [
          'Set challenging but achievable goals',
          'Teach someone else what you\'ve learned',
          'Apply concepts to real-world problems'
        ]
      },
      good: {
        color: '#3b82f6',
        title: 'Good Focus! Room for Improvement',
        message: 'You\'re doing well, but there\'s potential to reach excellence.',
        tips: [
          'Eliminate distractions in your environment',
          'Use the Pomodoro Technique (25 min study, 5 min break)',
          'Practice active recall instead of passive reading',
          'Ensure adequate lighting and comfortable seating'
        ],
        nextSteps: [
          'Try studying in shorter, focused sessions',
          'Use mind maps to connect concepts',
          'Practice explaining concepts out loud'
        ]
      },
      moderate: {
        color: '#f59e0b',
        title: 'Moderate Focus - Time to Refocus',
        message: 'Your attention is wavering. Let\'s implement some focus strategies.',
        tips: [
          'Put your phone in another room',
          'Use noise-canceling headphones or white noise',
          'Break down large tasks into smaller chunks',
          'Set specific, measurable goals for each session'
        ],
        nextSteps: [
          'Try the 2-minute rule: start with just 2 minutes',
          'Change your study environment',
          'Use accountability apps or study partners',
          'Practice mindfulness for 5 minutes before studying'
        ]
      },
      low: {
        color: '#f97316',
        title: 'Low Focus - Immediate Action Needed',
        message: 'Your concentration is significantly low. Let\'s address this urgently.',
        tips: [
          'Take a 10-minute break and walk around',
          'Check if you\'re hungry, tired, or stressed',
          'Remove all electronic distractions',
          'Try studying at a different time of day'
        ],
        nextSteps: [
          'Address basic needs: sleep, food, water',
          'Consider studying in a library or quiet space',
          'Use focus apps that block distracting websites',
          'Break tasks into 15-minute micro-sessions'
        ]
      },
      critical: {
        color: '#ef4444',
        title: 'Critical - Reset Required',
        message: 'Your focus level is critically low. Immediate intervention needed.',
        tips: [
          'Stop studying and take a 20-minute break',
          'Check for physical discomfort or health issues',
          'Consider if the subject is too difficult right now',
          'Evaluate your mental and emotional state'
        ],
        nextSteps: [
          'Get some fresh air and exercise',
          'Talk to a friend or family member about your struggles',
          'Consider seeking academic support or tutoring',
          'Reassess your study schedule and goals'
        ]
      }
    }
    return guidanceMap[level]
  }

  const getGazeGuidance = (gaze) => {
    const gazeMap = {
      center: 'Great! You\'re maintaining good eye contact with your study material.',
      left: 'Your gaze is drifting left. Ensure your study materials are centered.',
      right: 'Your gaze is drifting right. Reposition your materials to center.',
      up: 'Looking up often might indicate distraction. Focus on your materials.',
      down: 'Looking down might indicate fatigue. Consider a short break.'
    }
    return gazeMap[gaze] || gazeMap.center
  }

  const guidanceLevel = getGuidanceLevel(attentionScore)
  const guidanceData = getGuidanceData(guidanceLevel)

  return (
    <div style={{
      background: 'linear-gradient(to bottom right, #f9fafb, #ffffff)',
      borderRadius: '12px',
      padding: '24px',
      border: `2px solid ${guidanceData.color}20`,
      boxShadow: `0 4px 6px ${guidanceData.color}20`
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
        <div style={{
          width: '48px',
          height: '48px',
          background: guidanceData.color,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginRight: '16px'
        }}>
          <svg width="24" height="24" fill="white" viewBox="0 0 24 24">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
        </div>
        <div>
          <h3 style={{ 
            fontSize: '20px', 
            fontWeight: 'bold', 
            color: guidanceData.color,
            margin: '0 0 4px 0'
          }}>
            {guidanceData.title}
          </h3>
          <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>
            {guidanceData.message}
          </p>
        </div>
      </div>

      {/* Current Status */}
      <div style={{
        background: 'white',
        borderRadius: '8px',
        padding: '16px',
        marginBottom: '20px',
        border: '1px solid #e5e7eb'
      }}>
        <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
          Current Assessment
        </h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr)', gap: '12px' }}>
          <div>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: guidanceData.color }}>
              {attentionScore}%
            </div>
            <div style={{ fontSize: '12px', color: '#6b7280' }}>Attention Score</div>
          </div>
          <div>
            <div style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', textTransform: 'capitalize' }}>
              {gazeDirection}
            </div>
            <div style={{ fontSize: '12px', color: '#6b7280' }}>Gaze Direction</div>
          </div>
          <div>
            <div style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', textTransform: 'capitalize' }}>
              {engagementLevel}
            </div>
            <div style={{ fontSize: '12px', color: '#6b7280' }}>Engagement</div>
          </div>
        </div>
        <div style={{ marginTop: '12px', padding: '8px 12px', background: `${guidanceData.color}10`, borderRadius: '6px' }}>
          <p style={{ fontSize: '13px', color: guidanceData.color, margin: 0 }}>
            <strong>Gaze Analysis:</strong> {getGazeGuidance(gazeDirection)}
          </p>
        </div>
      </div>

      {/* Immediate Tips */}
      <div style={{ marginBottom: '20px' }}>
        <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
          Immediate Focus Tips
        </h4>
        <div style={{ spaceY: '8px' }}>
          {guidanceData.tips.map((tip, index) => (
            <div key={index} style={{
              display: 'flex',
              alignItems: 'flex-start',
              padding: '12px',
              background: 'white',
              borderRadius: '8px',
              border: '1px solid #e5e7eb',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = `${guidanceData.color}10`
              e.currentTarget.style.borderColor = guidanceData.color
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'white'
              e.currentTarget.style.borderColor = '#e5e7eb'
            }}
            >
              <div style={{
                width: '24px',
                height: '24px',
                background: guidanceData.color,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: '12px',
                flexShrink: 0,
                color: 'white',
                fontSize: '12px',
                fontWeight: 'bold'
              }}>
                {index + 1}
              </div>
              <p style={{ fontSize: '14px', color: '#374151', margin: 0, lineHeight: 1.5 }}>
                {tip}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Next Steps */}
      <div>
        <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
          Recommended Next Steps
        </h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr)', gap: '12px' }}>
          {guidanceData.nextSteps.map((step, index) => (
            <div key={index} style={{
              padding: '12px',
              background: `${guidanceData.color}10`,
              borderRadius: '8px',
              border: `1px solid ${guidanceData.color}30`,
              borderLeft: `4px solid ${guidanceData.color}`
            }}>
              <p style={{ fontSize: '13px', color: '#374151', margin: 0, fontWeight: '500' }}>
                {step}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Motivational Quote */}
      <div style={{
        marginTop: '20px',
        padding: '16px',
        background: `${guidanceData.color}5`,
        borderRadius: '8px',
        borderLeft: `4px solid ${guidanceData.color}`,
        fontStyle: 'italic'
      }}>
        <p style={{ fontSize: '14px', color: '#4b5563', margin: 0 }}>
          "{guidanceLevel === 'excellent' ? 'Success is the sum of small efforts repeated day in and day out.' :
            guidanceLevel === 'good' ? 'The expert in anything was once a beginner.' :
            guidanceLevel === 'moderate' ? 'Focus on progress, not perfection.' :
            guidanceLevel === 'low' ? 'Every expert was once a disaster. Don\'t give up!' :
            'The only way to do great work is to love what you do.'}"
        </p>
      </div>
    </div>
  )
}

export default StudyGuidance
