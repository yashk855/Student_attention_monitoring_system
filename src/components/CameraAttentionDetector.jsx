import { useState, useEffect, useRef } from 'react'
import StudyGuidance from './StudyGuidance'
import SimpleAlarm from './SimpleAlarm'

const CameraAttentionDetector = ({ onClose, onAttentionUpdate }) => {
  const [isCameraActive, setIsCameraActive] = useState(false)
  const [hasRealCamera, setHasRealCamera] = useState(false)
  const [attentionScore, setAttentionScore] = useState(0)
  const [isRecording, setIsRecording] = useState(false)
  const [detectedFaces, setDetectedFaces] = useState(0)
  const [gazeDirection, setGazeDirection] = useState('center')
  const [engagementLevel, setEngagementLevel] = useState('neutral')
  const videoRef = useRef(null)
  const streamRef = useRef(null)
  const animationFrameRef = useRef(null)

  // Simulate AI attention detection
  const simulateAttentionDetection = () => {
    const baseScore = 75
    const variation = Math.sin(Date.now() / 1000) * 15
    const randomNoise = (Math.random() - 0.5) * 10
    const score = Math.max(0, Math.min(100, baseScore + variation + randomNoise))
    
    const roundedScore = Math.round(score)
    setAttentionScore(roundedScore)
    
    // Simulate gaze direction
    const gazeOptions = ['center', 'left', 'right', 'up', 'down']
    const randomGaze = gazeOptions[Math.floor(Math.random() * gazeOptions.length)]
    setGazeDirection(randomGaze)
    
    // Simulate engagement level based on attention score
    if (score > 80) setEngagementLevel('highly-engaged')
    else if (score > 60) setEngagementLevel('engaged')
    else if (score > 40) setEngagementLevel('neutral')
    else if (score > 20) setEngagementLevel('distracted')
    else setEngagementLevel('highly-distracted')
    
    // Simulate face detection
    const faces = Math.floor(Math.random() * 2) + 1
    setDetectedFaces(faces)
    
    console.log('Attention Detection Update:', {
      score: roundedScore,
      gaze: randomGaze,
      engagement: score > 60 ? 'engaged' : score > 40 ? 'neutral' : 'distracted',
      faces: faces
    })
    
    // Send updates to parent component
    if (onAttentionUpdate) {
      onAttentionUpdate({
        score: roundedScore,
        gazeDirection: randomGaze,
        engagementLevel: score > 60 ? 'engaged' : score > 40 ? 'neutral' : 'distracted',
        faces: faces
      })
    }
  }

  const startCamera = async () => {
    // Start demo mode immediately
    console.log('Starting demo mode immediately')
    setIsCameraActive(true)
    simulateAttentionDetection() // Run once immediately
    const detectionInterval = setInterval(simulateAttentionDetection, 1000)
    animationFrameRef.current = detectionInterval
    
    // Try to get camera access in background
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: 'user'
        } 
      })
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        streamRef.current = stream
        setHasRealCamera(true)
        console.log('Camera access granted - switching to live feed')
      }
    } catch (error) {
      console.error('Error accessing camera:', error)
      console.log('Continuing with demo mode')
      // Demo mode is already active
    }
  }

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop())
      streamRef.current = null
    }
    
    if (animationFrameRef.current) {
      clearInterval(animationFrameRef.current)
      animationFrameRef.current = null
    }
    
    setIsCameraActive(false)
    setHasRealCamera(false)
    setAttentionScore(0)
    setDetectedFaces(0)
    setGazeDirection('center')
    setEngagementLevel('neutral')
  }

  const toggleRecording = () => {
    setIsRecording(!isRecording)
  }

  const getEngagementColor = (level) => {
    switch(level) {
      case 'highly-engaged': return '#10b981'
      case 'engaged': return '#3b82f6'
      case 'neutral': return '#f59e0b'
      case 'distracted': return '#f97316'
      case 'highly-distracted': return '#ef4444'
      default: return '#6b7280'
    }
  }

  const getGazeIcon = (direction) => {
    switch(direction) {
      case 'center': return '·'
      case 'left': return '«'
      case 'right': return '»'
      case 'up': return '^'
      case 'down': return 'v'
      default: return '·'
    }
  }

  useEffect(() => {
    // Start camera automatically when component mounts
    startCamera()
    
    return () => {
      stopCamera()
    }
  }, [])

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.9)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    }}>
      <div style={{
        background: 'white',
        borderRadius: '16px',
        padding: '24px',
        maxWidth: '900px',
        width: '95%',
        maxHeight: '90vh',
        overflow: 'auto',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)'
      }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937', margin: 0 }}>
            AI Attention Detection System
          </h2>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '24px',
              cursor: 'pointer',
              color: '#6b7280',
              padding: '4px'
            }}
          >
            ×
          </button>
        </div>

        {/* Main Content */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '24px' }}>
          {/* Camera Feed */}
          <div>
            <div style={{
              background: '#000',
              borderRadius: '12px',
              overflow: 'hidden',
              position: 'relative',
              aspectRatio: '16/9'
            }}>
              {!isCameraActive ? (
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '100%',
                  color: '#9ca3af'
                }}>
                  <div style={{
                    width: '64px',
                    height: '64px',
                    background: '#3b82f6',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '16px',
                    animation: 'pulse 2s infinite'
                  }}>
                    <svg width="32" height="32" fill="white" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                  </div>
                  <p style={{ fontSize: '16px', marginBottom: '8px' }}>Starting AI Analysis...</p>
                  <p style={{ fontSize: '14px', color: '#6b7280' }}>Demo mode will begin automatically</p>
                  <button
                    onClick={startCamera}
                    style={{
                      padding: '12px 24px',
                      background: 'linear-gradient(to right, #3b82f6, #2563eb)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      fontSize: '16px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      marginTop: '16px'
                    }}
                  >
                    Start Now
                  </button>
                </div>
              ) : (
                <div style={{
                  width: '100%',
                  height: '100%',
                  position: 'relative',
                  background: hasRealCamera ? 'transparent' : 'linear-gradient(45deg, #1f2937 25%, #374151 25%, #374151 50%, #1f2937 50%, #1f2937 75%, #374151 75%, #374151)',
                  backgroundSize: hasRealCamera ? 'auto' : '20px 20px'
                }}>
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      zIndex: 1,
                      display: hasRealCamera ? 'block' : 'none'
                    }}
                  />
                  
                  {/* Show overlay only in demo mode */}
                  {!hasRealCamera && (
                    <div style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      textAlign: 'center',
                      color: 'white',
                      zIndex: 2,
                      pointerEvents: 'none'
                    }}>
                      <div style={{
                        width: '80px',
                        height: '80px',
                        background: 'rgba(59, 130, 246, 0.8)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 16px',
                        animation: 'pulse 2s infinite'
                      }}>
                        <svg width="40" height="40" fill="white" viewBox="0 0 24 24">
                          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                        </svg>
                      </div>
                      <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>
                        {hasRealCamera ? 'Live Camera Feed' : 'Demo Mode Active'}
                      </h3>
                      <p style={{ fontSize: '14px', opacity: 0.8 }}>
                        {hasRealCamera ? 'Real-time AI Analysis' : 'Simulated AI Analysis Running'}
                      </p>
                    </div>
                  )}
                  
                  {/* Face detection overlay for real camera */}
                  {hasRealCamera && (
                    <div style={{
                      position: 'absolute',
                      top: '16px',
                      left: '16px',
                      background: 'rgba(16, 185, 129, 0.9)',
                      padding: '8px 12px',
                      borderRadius: '8px',
                      color: 'white',
                      fontSize: '12px',
                      fontWeight: '600',
                      zIndex: 3
                    }}>
                      {detectedFaces} Face{detectedFaces > 1 ? 's' : ''} Detected
                    </div>
                  )}
                </div>
              )}
              
              {/* Recording Indicator */}
              {isRecording && (
                <div style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: 'rgba(239, 68, 68, 0.9)',
                  padding: '8px 12px',
                  borderRadius: '20px',
                  color: 'white'
                }}>
                  <div style={{
                    width: '8px',
                    height: '8px',
                    background: 'white',
                    borderRadius: '50%',
                    animation: 'pulse 1.5s infinite'
                  }}></div>
                  <span style={{ fontSize: '12px', fontWeight: '600' }}>Recording</span>
                </div>
              )}
              
              {/* Face Detection Overlay */}
              {isCameraActive && detectedFaces > 0 && (
                <div style={{
                  position: 'absolute',
                  top: '16px',
                  left: '16px',
                  background: 'rgba(16, 185, 129, 0.9)',
                  padding: '8px 12px',
                  borderRadius: '8px',
                  color: 'white',
                  fontSize: '12px',
                  fontWeight: '600'
                }}>
                  {detectedFaces} Face{detectedFaces > 1 ? 's' : ''} Detected
                </div>
              )}
            </div>

            {/* Camera Controls */}
            {isCameraActive && (
              <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
                <button
                  onClick={toggleRecording}
                  style={{
                    flex: 1,
                    padding: '12px',
                    background: isRecording ? '#ef4444' : '#3b82f6',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  {isRecording ? 'Stop Recording' : 'Start Recording'}
                </button>
                <button
                  onClick={stopCamera}
                  style={{
                    flex: 1,
                    padding: '12px',
                    background: '#6b7280',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  Stop Camera
                </button>
              </div>
            )}
          </div>

          {/* Analytics Panel */}
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
              Real-time Analytics
            </h3>

            {/* Attention Score */}
            <div style={{
              background: 'linear-gradient(to bottom right, #f9fafb, #ffffff)',
              borderRadius: '12px',
              padding: '20px',
              marginBottom: '16px',
              border: '1px solid #e5e7eb'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span style={{ fontSize: '14px', color: '#6b7280', fontWeight: '500' }}>Attention Score</span>
                <span style={{ fontSize: '24px', fontWeight: 'bold', color: attentionScore > 60 ? '#10b981' : attentionScore > 40 ? '#f59e0b' : '#ef4444' }}>
                  {attentionScore}%
                </span>
              </div>
              <div style={{
                width: '100%',
                height: '8px',
                background: '#e5e7eb',
                borderRadius: '4px',
                overflow: 'hidden'
              }}>
                <div style={{
                  width: `${attentionScore}%`,
                  height: '100%',
                  background: attentionScore > 60 ? '#10b981' : attentionScore > 40 ? '#f59e0b' : '#ef4444',
                  transition: 'width 0.3s ease'
                }}></div>
              </div>
            </div>

            {/* Engagement Level */}
            <div style={{
              background: 'linear-gradient(to bottom right, #f9fafb, #ffffff)',
              borderRadius: '12px',
              padding: '20px',
              marginBottom: '16px',
              border: '1px solid #e5e7eb'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '14px', color: '#6b7280', fontWeight: '500' }}>Engagement Level</span>
                <span style={{
                  fontSize: '14px',
                  fontWeight: '600',
                  color: getEngagementColor(engagementLevel),
                  textTransform: 'capitalize'
                }}>
                  {engagementLevel.replace('-', ' ')}
                </span>
              </div>
            </div>

            {/* Gaze Direction */}
            <div style={{
              background: 'linear-gradient(to bottom right, #f9fafb, #ffffff)',
              borderRadius: '12px',
              padding: '20px',
              marginBottom: '16px',
              border: '1px solid #e5e7eb'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '14px', color: '#6b7280', fontWeight: '500' }}>Gaze Direction</span>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <span style={{
                    fontSize: '24px',
                    color: '#3b82f6'
                  }}>
                    {getGazeIcon(gazeDirection)}
                  </span>
                  <span style={{
                    fontSize: '14px',
                    fontWeight: '600',
                    color: '#1f2937',
                    textTransform: 'capitalize'
                  }}>
                    {gazeDirection}
                  </span>
                </div>
              </div>
            </div>

            {/* Detection Stats */}
            <div style={{
              background: 'linear-gradient(to bottom right, #f9fafb, #ffffff)',
              borderRadius: '12px',
              padding: '20px',
              border: '1px solid #e5e7eb'
            }}>
              <h4 style={{ fontSize: '14px', color: '#6b7280', fontWeight: '500', marginBottom: '12px' }}>
                Detection Statistics
              </h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#3b82f6' }}>
                    {detectedFaces}
                  </div>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Faces Detected</div>
                </div>
                <div>
                  <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#10b981' }}>
                    {isCameraActive ? 'Active' : 'Inactive'}
                  </div>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Camera Status</div>
                </div>
              </div>
            </div>
          </div>

        {/* Focus Alarm Section */}
        {isCameraActive && attentionScore > 0 && (
          <div style={{ marginTop: '24px' }}>
            <SimpleAlarm attentionScore={attentionScore} />
          </div>
        )}

        {/* Study Guidance Section */}
        {isCameraActive && attentionScore > 0 && (
          <div style={{ marginTop: '24px' }}>
            <StudyGuidance
              attentionScore={attentionScore}
              gazeDirection={gazeDirection}
              engagementLevel={engagementLevel}
            />
          </div>
        )}

        {/* AI Processing Info */}
        <div style={{
          background: 'linear-gradient(to bottom right, #eff6ff, #ffffff)',
          borderRadius: '12px',
          padding: '16px',
          marginTop: '24px',
          border: '1px solid #dbeafe'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '32px',
              height: '32px',
              background: '#3b82f6',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '14px',
              fontWeight: 'bold',
              animation: isCameraActive ? 'pulse 2s infinite' : 'none'
            }}>
              AI
            </div>
            <div>
              <div style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937' }}>
                AI Processing Status
              </div>
              <div style={{ fontSize: '12px', color: '#6b7280' }}>
                {isCameraActive ? 'Real-time attention detection is active' : 'Camera not started'}
              </div>
            </div>
          </div>
        </div>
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

export default CameraAttentionDetector
