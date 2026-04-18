import { useState, useEffect } from 'react'
import CameraAttentionDetector from './CameraAttentionDetector'
import ReportsGraphs from './ReportsGraphs'
import StudyTimer from './StudyTimer'
import StudyNotes from './StudyNotes'
import StudyGoals from './StudyGoals'
import GazeTracker from './GazeTracker'
import EnhancedLogo from './EnhancedLogo'

const SimpleComplete = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [showCameraDetector, setShowCameraDetector] = useState(false)
  const [showReports, setShowReports] = useState(false)
  const [showTimer, setShowTimer] = useState(false)
  const [showNotes, setShowNotes] = useState(false)
  const [showGoals, setShowGoals] = useState(false)
  const [showGazeTracker, setShowGazeTracker] = useState(false)
  const [showTipsModal, setShowTipsModal] = useState(false)
  const [selectedTips, setSelectedTips] = useState([])
  const [attentionData, setAttentionData] = useState(null)
  
  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMenuOpen && !event.target.closest('.features-dropdown')) {
        setIsMenuOpen(false)
      }
    }
    
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isMenuOpen])

  // Tips data for different resources
  const tipsData = {
    "Focus & Concentration": [
      { title: "Pomodoro Technique", desc: "Study for 25 minutes, then take a 5-minute break. After 4 cycles, take a longer 15-30 minute break.", icon: "tomato" },
      { title: "Mindfulness Meditation", desc: "Practice 5-10 minutes of mindfulness before studying to improve focus and reduce anxiety.", icon: "meditation" },
      { title: "Eliminate Distractions", desc: "Turn off notifications, close unnecessary tabs, and create a dedicated study space.", icon: "shield" },
      { title: "Single-Tasking", desc: "Focus on one subject at a time rather than multitasking for better retention.", icon: "target" },
      { title: "Active Learning", desc: "Engage with material through questions, summaries, and teaching concepts to others.", icon: "brain" }
    ],
    "Time Management": [
      { title: "Time Blocking", desc: "Schedule specific blocks of time for different subjects and activities.", icon: "calendar" },
      { title: "Priority Matrix", desc: "Use Eisenhower Matrix to categorize tasks by urgency and importance.", icon: "grid" },
      { title: "Study Scheduling", desc: "Create a weekly study schedule and stick to it consistently.", icon: "schedule" },
      { title: "Break Management", desc: "Plan strategic breaks to maintain energy and prevent burnout.", icon: "coffee" },
      { title: "Deadline Planning", desc: "Break large assignments into smaller tasks with mini-deadlines.", icon: "deadline" }
    ],
    "Note Taking Methods": [
      { title: "Cornell Method", desc: "Divide notes into main points, cues, and summary sections for effective review.", icon: "cornell" },
      { title: "Mind Mapping", desc: "Create visual diagrams to connect ideas and show relationships.", icon: "map" },
      { title: "Outline Method", desc: "Use hierarchical structure with main topics and sub-points for organization.", icon: "outline" },
      { title: "Chart Method", desc: "Use columns and rows to organize information by categories.", icon: "chart" },
      { title: "Digital Note Apps", desc: "Use apps like Notion, Evernote, or OneNote for organized digital notes.", icon: "digital" }
    ],
    "Memory Improvement": [
      { title: "Spaced Repetition", desc: "Review material at increasing intervals (1 day, 3 days, 1 week, etc.)", icon: "repeat" },
      { title: "Active Recall", desc: "Test yourself frequently instead of just re-reading material.", icon: "recall" },
      { title: "Visualization", desc: "Create mental images or stories to remember complex information.", icon: "image" },
      { title: "Mnemonics", desc: "Use acronyms, rhymes, or phrases to remember lists or concepts.", icon: "mnemonic" },
      { title: "Chunking", desc: "Break large amounts of information into smaller, manageable chunks.", icon: "chunk" },
      { title: "Association", desc: "Connect new information to things you already know.", icon: "link" },
      { title: "Teach Others", desc: "Explain concepts to someone else to reinforce your understanding.", icon: "teach" }
    ],
    "Study Environment": [
      { title: "Optimal Lighting", desc: "Use bright, natural lighting or daylight bulbs to reduce eye strain.", icon: "light" },
      { title: "Noise Control", desc: "Use noise-canceling headphones or study in quiet environments.", icon: "volume" },
      { title: "Ergonomic Setup", desc: "Ensure proper chair height, desk position, and screen distance.", icon: "chair" },
      { title: "Temperature Control", desc: "Keep room temperature between 68-72°F for optimal concentration.", icon: "temp" },
      { title: "Digital Detox", desc: "Remove phones and other distractions from your study area.", icon: "phone" }
    ],
    "Exam Preparation": [
      { title: "Study Planning", desc: "Create a study schedule starting 2-3 weeks before exams.", icon: "plan" },
      { title: "Practice Tests", desc: "Take timed practice exams to simulate real test conditions.", icon: "test" },
      { title: "Stress Management", desc: "Use deep breathing, exercise, and proper sleep to reduce anxiety.", icon: "stress" },
      { title: "Review Strategy", desc: "Focus on weak areas and review most frequently tested topics.", icon: "review" },
      { title: "Test Day Routine", desc: "Prepare everything the night before and get adequate sleep.", icon: "routine" }
    ]
  }

  const showResourceTips = (resourceTitle) => {
    setSelectedTips(tipsData[resourceTitle] || [])
    setShowTipsModal(true)
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(to bottom right, #eff6ff, #ffffff, #eff6ff)' }}>
      {/* Navbar */}
      <nav style={{ 
        position: 'fixed', 
        top: 0, 
        width: '100%', 
        background: 'rgba(255, 255, 255, 0.9)', 
        backdropFilter: 'blur(10px)',
        zIndex: 50,
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        padding: '0 20px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '64px', maxWidth: '1200px', margin: '0 auto' }}>
          <EnhancedLogo size={32} variant="gradient" />
          <div style={{ display: 'flex', gap: '32px' }}>
            {['Home', 'About', 'Features', 'Workflow', 'Resources'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                style={{ color: '#374151', textDecoration: 'none', fontWeight: '500' }}
              >
                {item}
              </a>
            ))}
            
            {/* Features Dropdown */}
            <div style={{ position: 'relative' }} className="features-dropdown">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                style={{
                  padding: '8px 16px',
                  background: 'linear-gradient(to right, #6366f1, #4f46e5)',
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
                  <path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z"/>
                </svg>
                Features
                <svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M7 10l5 5 5-5z"/>
                </svg>
              </button>
              
              {isMenuOpen && (
                <div style={{
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  marginTop: '8px',
                  background: 'white',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                  border: '1px solid #e5e7eb',
                  minWidth: '200px',
                  zIndex: 1000
                }}>
                  {[
                    { name: 'Timer', icon: 'timer', color: '#ef4444', action: () => setShowTimer(true) },
                    { name: 'Notes', icon: 'edit', color: '#8b5cf6', action: () => setShowNotes(true) },
                    { name: 'Goals', icon: 'target', color: '#f59e0b', action: () => setShowGoals(true) },
                    { name: 'Gaze', icon: 'eye', color: '#06b6d4', action: () => setShowGazeTracker(true) },
                    { name: 'Reports', icon: 'chart', color: '#10b981', action: () => setShowReports(true) }
                  ].map((feature) => (
                    <button
                      key={feature.name}
                      onClick={() => {
                        feature.action()
                        setIsMenuOpen(false)
                      }}
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        background: 'transparent',
                        border: 'none',
                        borderBottom: '1px solid #f3f4f6',
                        color: '#374151',
                        fontSize: '14px',
                        fontWeight: '500',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        transition: 'background-color 0.2s'
                      }}
                      onMouseEnter={(e) => e.target.style.backgroundColor = '#f9fafb'}
                      onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                    >
                      <div style={{
                        width: '24px',
                        height: '24px',
                        background: feature.color,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontSize: '12px'
                      }}>
                        {feature.name[0]}
                      </div>
                      <span>{feature.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
            
            {/* Keep only 2 most important buttons visible */}
            <button
              onClick={() => setShowCameraDetector(true)}
              style={{
                padding: '8px 16px',
                background: 'linear-gradient(to right, #3b82f6, #2563eb)',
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
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
              Camera
            </button>
            
            <button
              onClick={() => setShowReports(true)}
              style={{
                padding: '8px 16px',
                background: 'linear-gradient(to right, #10b981, #059669)',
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
                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/>
              </svg>
              Reports
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        padding: '80px 20px',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ marginBottom: '24px' }}>
            <div style={{ 
              height: '48px', 
              width: '48px', 
              background: '#dbeafe', 
              borderRadius: '50%', 
              margin: '0 auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <div style={{ height: '24px', width: '24px', background: '#3b82f6', borderRadius: '4px' }}></div>
            </div>
          </div>
          
          <h1 style={{ 
            fontSize: 'clamp(36px, 8vw, 72px)', 
            fontWeight: 'bold', 
            marginBottom: '24px',
            lineHeight: 1.2
          }}>
            <span style={{ color: '#3b82f6' }}>
              Student Class Attention
            </span>
            <br />
            <span style={{ color: '#3b82f6' }}>
              Analysis System
            </span>
            <br />
            <span style={{ fontSize: 'clamp(28px, 6vw, 48px)', color: '#374151' }}>using AI</span>
          </h1>
          
          <p style={{ 
            fontSize: 'clamp(18px, 3vw, 24px)', 
            color: '#4b5563', 
            marginBottom: '32px', 
            maxWidth: '800px', 
            margin: '0 auto 32px'
          }}>
            Real-time AI-powered classroom engagement monitoring for enhanced learning experiences
          </p>

          {/* Attention Score Display */}
          {attentionData && (
            <div style={{
              background: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(10px)',
              borderRadius: '16px',
              padding: '24px',
              maxWidth: '600px',
              margin: '0 auto 32px',
              boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}>
              <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1f2937', marginBottom: '16px', textAlign: 'center' }}>
                Current Attention Analysis
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '16px' }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '32px', fontWeight: 'bold', color: attentionData.score > 60 ? '#10b981' : attentionData.score > 40 ? '#f59e0b' : '#ef4444' }}>
                    {attentionData.score}%
                  </div>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Attention Score</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#3b82f6' }}>
                    {attentionData.gazeDirection}
                  </div>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Gaze Direction</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#8b5cf6' }}>
                    {attentionData.engagement}
                  </div>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Engagement</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#10b981' }}>
                    {attentionData.faces}
                  </div>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Faces</div>
                </div>
              </div>
            </div>
          )}

          <div style={{ 
            background: 'rgba(255, 255, 255, 0.9)', 
            backdropFilter: 'blur(10px)', 
            borderRadius: '16px', 
            padding: '24px', 
            maxWidth: '600px', 
            margin: '0 auto 48px',
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
          }}>
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>Study Resources</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
              {[
                { title: 'Focus Techniques', icon: 'target', color: '#ef4444', desc: 'Improve concentration' },
                { title: 'Time Management', icon: 'clock', color: '#3b82f6', desc: 'Optimize study time' },
                { title: 'Note Taking', icon: 'book', color: '#10b981', desc: 'Effective methods' },
                { title: 'Memory Tips', icon: 'brain', color: '#8b5cf6', desc: 'Better retention' }
              ].map((resource, index) => (
                <div key={index} style={{ textAlign: 'center', padding: '16px', background: '#f9fafb', borderRadius: '12px', transition: 'transform 0.2s' }}
                onMouseEnter={(e) => e.target.style.transform = 'translateY(-4px)'}
                onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                >
                  <div style={{ 
                    width: '48px', 
                    height: '48px', 
                    margin: '0 auto 12px', 
                    background: resource.color, 
                    borderRadius: '50%', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    color: 'white', 
                    fontSize: '20px',
                    fontWeight: '600' 
                  }}>
                    {resource.title[0]}
                  </div>
                  <h4 style={{ fontSize: '14px', color: '#1f2937', fontWeight: '600', margin: '0 0 4px 0' }}>{resource.title}</h4>
                  <p style={{ fontSize: '12px', color: '#6b7280', margin: 0 }}>{resource.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a
              href="#about"
              style={{ 
                display: 'inline-flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                padding: '16px 32px', 
                background: '#3b82f6', 
                color: 'white', 
                borderRadius: '8px', 
                fontWeight: '600', 
                textDecoration: 'none',
                boxShadow: '0 4px 6px rgba(59, 130, 246, 0.3)'
              }}
            >
              View Project →
            </a>
            <a
              href="#workflow"
              style={{ 
                display: 'inline-flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                padding: '16px 32px', 
                background: 'white', 
                color: '#3b82f6', 
                border: '2px solid #3b82f6', 
                borderRadius: '8px', 
                fontWeight: '600', 
                textDecoration: 'none'
              }}
            >
              Explore System
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" style={{ padding: '80px 20px', background: 'white' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(32px, 6vw, 56px)', fontWeight: 'bold', marginBottom: '24px', color: '#3b82f6' }}>
            About the Project
          </h2>
          <p style={{ fontSize: '18px', color: '#4b5563', maxWidth: '800px', margin: '0 auto 48px', lineHeight: 1.6 }}>
            The Student Class Attention Analysis System is an innovative AI-powered solution designed to revolutionize classroom engagement monitoring. 
            By leveraging cutting-edge computer vision and machine learning technologies, our system provides educators with real-time insights into 
            student attention levels, enabling more effective teaching strategies.
          </p>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
            {[
              { title: "Video Analysis", desc: "AI processes classroom video feeds to detect student engagement patterns" },
              { title: "Gaze Tracking", desc: "Advanced eye-tracking technology monitors student focus and attention" },
              { title: "Behavior Analysis", desc: "Machine learning models classify various attention behaviors and patterns" },
              { title: "Real-time Insights", desc: "Generate comprehensive analytics and reports for educators" }
            ].map((item, index) => (
              <div key={index} style={{
                background: 'rgba(255, 255, 255, 0.8)',
                backdropFilter: 'blur(10px)',
                borderRadius: '12px',
                padding: '24px',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
              }}>
                <div style={{ 
                  width: '64px', 
                  height: '64px', 
                  margin: '0 auto 16px', 
                  background: 'linear-gradient(to bottom right, #dbeafe, #bfdbfe)', 
                  borderRadius: '12px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center'
                }}>
                  <div style={{ width: '32px', height: '32px', background: '#3b82f6', borderRadius: '4px' }}></div>
                </div>
                <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>{item.title}</h3>
                <p style={{ color: '#4b5563' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" style={{ padding: '80px 20px', background: '#f9fafb' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(32px, 6vw, 56px)', fontWeight: 'bold', marginBottom: '24px', color: '#3b82f6' }}>
            Key Features
          </h2>
          <p style={{ fontSize: '18px', color: '#4b5563', maxWidth: '800px', margin: '0 auto 48px' }}>
            Our comprehensive system offers a wide range of features designed to provide educators with actionable insights.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
            {[
              { title: "Real-time Attention Tracking", color: "#3b82f6" },
              { title: "Engagement Analytics Dashboard", color: "#10b981" },
              { title: "Student Behavior Classification", color: "#8b5cf6" },
              { title: "Visual Reports and Graphs", color: "#f97316" },
              { title: "Early Intervention Alerts", color: "#ef4444" },
              { title: "Performance Trend Analysis", color: "#14b8a6" }
            ].map((feature, index) => (
              <div key={index} style={{
                background: 'rgba(255, 255, 255, 0.8)',
                backdropFilter: 'blur(10px)',
                borderRadius: '12px',
                padding: '32px',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
              }}>
                <div style={{ 
                  width: '80px', 
                  height: '80px', 
                  margin: '0 auto 24px', 
                  background: `linear-gradient(to bottom right, ${feature.color}88, ${feature.color})`, 
                  borderRadius: '16px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center'
                }}>
                  <div style={{ width: '40px', height: '40px', background: 'white', borderRadius: '8px' }}></div>
                </div>
                <h3 style={{ fontSize: '22px', fontWeight: 'bold', color: '#1f2937', marginBottom: '16px' }}>{feature.title}</h3>
                <p style={{ color: '#4b5563', lineHeight: 1.6 }}>
                  Advanced AI-powered features designed to enhance classroom engagement and learning outcomes.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section id="resources" style={{ padding: '80px 20px', background: 'white' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(32px, 6vw, 56px)', fontWeight: 'bold', marginBottom: '24px', color: '#3b82f6' }}>
            Study Resources & Guides
          </h2>
          <p style={{ fontSize: '18px', color: '#4b5563', maxWidth: '800px', margin: '0 auto 48px' }}>
            Comprehensive resources to help students improve focus, manage time effectively, and optimize their learning experience.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
            {[
              {
                title: "Focus & Concentration",
                desc: "Learn proven techniques to improve focus and maintain concentration during study sessions.",
                icon: "target",
                color: "#ef4444",
                features: ["Pomodoro Technique", "Mindfulness Exercises", "Distraction Management", "Environment Setup"]
              },
              {
                title: "Time Management",
                desc: "Master time management strategies to balance study, work, and personal life effectively.",
                icon: "clock",
                color: "#3b82f6",
                features: ["Study Scheduling", "Priority Setting", "Break Planning", "Deadline Management"]
              },
              {
                title: "Note Taking Methods",
                desc: "Discover effective note-taking techniques to enhance learning and retention.",
                icon: "book",
                color: "#10b981",
                features: ["Cornell Method", "Mind Mapping", "Digital Notes", "Review Systems"]
              },
              {
                title: "Memory Improvement",
                desc: "Explore scientifically-backed methods to improve memory and information retention.",
                icon: "brain",
                color: "#8b5cf6",
                features: ["Spaced Repetition", "Active Recall", "Visualization", "Association Techniques"]
              },
              {
                title: "Study Environment",
                desc: "Create the perfect study environment to maximize productivity and minimize distractions.",
                icon: "home",
                color: "#f59e0b",
                features: ["Lighting Setup", "Noise Control", "Ergonomics", "Digital Detox"]
              },
              {
                title: "Exam Preparation",
                desc: "Strategic approaches to prepare for exams and perform at your best when it matters most.",
                icon: "award",
                color: "#06b6d4",
                features: ["Study Planning", "Practice Tests", "Stress Management", "Test-Day Strategies"]
              }
            ].map((resource, index) => (
              <div key={index} style={{
                background: 'rgba(255, 255, 255, 0.8)',
                backdropFilter: 'blur(10px)',
                borderRadius: '12px',
                padding: '32px',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
                transition: 'transform 0.3s ease'
              }}
              onMouseEnter={(e) => e.target.style.transform = 'translateY(-8px)'}
              onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
              >
                <div style={{ 
                  width: '96px', 
                  height: '96px', 
                  margin: '0 auto 24px', 
                  background: `linear-gradient(to bottom right, ${resource.color}, ${resource.color}dd)`, 
                  borderRadius: '50%', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  color: 'white', 
                  fontSize: '32px', 
                  fontWeight: 'bold'
                }}>
                  {resource.title[0]}
                </div>
                
                <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#1f2937', marginBottom: '12px' }}>{resource.title}</h3>
                <p style={{ color: resource.color, fontWeight: '500', marginBottom: '16px', fontSize: '14px' }}>
                  {resource.desc}
                </p>
                
                <div style={{ textAlign: 'left', marginBottom: '20px' }}>
                  <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>Key Topics:</h4>
                  <ul style={{ margin: 0, paddingLeft: '20px' }}>
                    {resource.features.map((feature, idx) => (
                      <li key={idx} style={{ color: '#4b5563', fontSize: '13px', marginBottom: '4px' }}>{feature}</li>
                    ))}
                  </ul>
                </div>
                
                <button 
                  onClick={() => showResourceTips(resource.title)}
                  style={{
                    width: '100%',
                    padding: '12px 24px',
                    background: resource.color,
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                  onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                  onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                >
                  View Tips
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ 
        background: 'linear-gradient(to bottom right, #1f2937, #111827)', 
        color: 'white', 
        padding: '60px 20px 40px',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
            <EnhancedLogo size={32} variant="professional" />
          </div>
          <p style={{ color: '#9ca3af', marginBottom: '24px' }}>
            Transforming education through AI-powered classroom engagement analysis and real-time attention monitoring.
          </p>
          
          <div style={{ marginBottom: '32px' }}>
            <p style={{ color: '#9ca3af', marginBottom: '8px' }}>
              <strong>MIT ADT University</strong>
            </p>
            <p style={{ color: '#9ca3af' }}>
              Department of Computer Science & Engineering
            </p>
            <p style={{ color: '#9ca3af', fontSize: '14px', marginTop: '8px' }}>
              Rajbaug, Loni Kalbhor, Pune - 412201, Maharashtra
            </p>
          </div>

          <div style={{ borderTop: '1px solid #374151', paddingTop: '24px' }}>
            <p style={{ color: '#6b7280', fontSize: '14px' }}>
              © {new Date().getFullYear()} Student Class Attention Analysis System. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Camera Attention Detector Modal */}
      {showCameraDetector && (
        <CameraAttentionDetector
          onClose={() => setShowCameraDetector(false)}
          onAttentionUpdate={(data) => setAttentionData(data)}
        />
      )}

      {/* Study Timer Modal */}
      {showTimer && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '20px'
        }}>
          <div style={{
            background: 'white',
            borderRadius: '16px',
            width: '100%',
            maxWidth: '500px',
            position: 'relative'
          }}>
            {/* Close Button */}
            <button
              onClick={() => setShowTimer(false)}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: '#f3f4f6',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 1001
              }}
            >
              <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Timer Content */}
            <div style={{ padding: '40px' }}>
              <StudyTimer 
                attentionScore={attentionData?.score || 75}
                onSessionComplete={(session) => console.log('Session completed:', session)}
              />
            </div>
          </div>
        </div>
      )}

      {/* Study Notes Modal */}
      {showNotes && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '20px'
        }}>
          <div style={{
            background: 'white',
            borderRadius: '16px',
            width: '100%',
            maxWidth: '700px',
            maxHeight: '90vh',
            overflow: 'auto',
            position: 'relative'
          }}>
            {/* Close Button */}
            <button
              onClick={() => setShowNotes(false)}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: '#f3f4f6',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 1001
              }}
            >
              <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Notes Content */}
            <div style={{ padding: '40px' }}>
              <StudyNotes 
                attentionScore={attentionData?.score || 75}
                sessionData={[]}
              />
            </div>
          </div>
        </div>
      )}

      {/* Study Goals Modal */}
      {showGoals && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '20px'
        }}>
          <div style={{
            background: 'white',
            borderRadius: '16px',
            width: '100%',
            maxWidth: '900px',
            maxHeight: '90vh',
            overflow: 'auto',
            position: 'relative'
          }}>
            {/* Close Button */}
            <button
              onClick={() => setShowGoals(false)}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: '#f3f4f6',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 1001
              }}
            >
              <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Goals Content */}
            <div style={{ padding: '40px' }}>
              <StudyGoals 
                attentionData={attentionData}
                sessionHistory={[]}
              />
            </div>
          </div>
        </div>
      )}

      {/* Gaze Tracker Modal */}
      {showGazeTracker && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '20px'
        }}>
          <div style={{
            background: 'white',
            borderRadius: '16px',
            width: '100%',
            maxWidth: '900px',
            maxHeight: '90vh',
            overflow: 'auto',
            position: 'relative'
          }}>
            {/* Close Button */}
            <button
              onClick={() => setShowGazeTracker(false)}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: '#f3f4f6',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 1001
              }}
            >
              <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Gaze Tracker Content */}
            <div style={{ padding: '40px' }}>
              <GazeTracker 
                attentionScore={attentionData?.score || 75}
                onGazeData={(data) => console.log('Gaze data:', data)}
                isActive={showCameraDetector || showGazeTracker}
              />
            </div>
          </div>
        </div>
      )}

      {/* Tips Modal */}
      {showTipsModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '20px'
        }}>
          <div style={{
            background: 'white',
            borderRadius: '16px',
            width: '100%',
            maxWidth: '800px',
            maxHeight: '90vh',
            overflow: 'auto',
            position: 'relative'
          }}>
            {/* Close Button */}
            <button
              onClick={() => setShowTipsModal(false)}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: '#f3f4f6',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 1001
              }}
            >
              <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Tips Content */}
            <div style={{ padding: '40px' }}>
              <h2 style={{ fontSize: '28px', fontWeight: 'bold', color: '#1f2937', margin: '0 0 8px 0' }}>
                Study Tips & Techniques
              </h2>
              <p style={{ fontSize: '16px', color: '#6b7280', margin: '0 0 32px 0' }}>
                Evidence-based strategies to improve your learning and retention
              </p>

              <div style={{ display: 'grid', gap: '20px' }}>
                {selectedTips.map((tip, index) => (
                  <div
                    key={index}
                    style={{
                      background: '#f9fafb',
                      borderRadius: '12px',
                      padding: '20px',
                      border: '1px solid #e5e7eb',
                      borderLeft: '4px solid #8b5cf6',
                      transition: 'transform 0.2s'
                    }}
                    onMouseEnter={(e) => e.target.style.transform = 'translateX(4px)'}
                    onMouseLeave={(e) => e.target.style.transform = 'translateX(0)'}
                  >
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                      <div style={{
                        width: '48px',
                        height: '48px',
                        background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontSize: '20px',
                        fontWeight: 'bold',
                        flexShrink: 0
                      }}>
                        {tip.title[0]}
                      </div>
                      
                      <div style={{ flex: 1 }}>
                        <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1f2937', margin: '0 0 8px 0' }}>
                          {tip.title}
                        </h3>
                        <p style={{ fontSize: '14px', color: '#4b5563', lineHeight: '1.6', margin: 0 }}>
                          {tip.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {selectedTips.length === 0 && (
                <div style={{
                  textAlign: 'center',
                  padding: '60px 20px',
                  color: '#6b7280'
                }}>
                  <div style={{ fontSize: '48px', marginBottom: '16px' }}>lightbulb</div>
                  <p style={{ fontSize: '16px' }}>No tips available for this resource yet.</p>
                </div>
              )}

              <div style={{
                marginTop: '32px',
                padding: '20px',
                background: '#f0f9ff',
                borderRadius: '8px',
                border: '1px solid #bae6fd'
              }}>
                <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#0369a1', margin: '0 0 8px 0' }}>
                  Pro Tip
                </h4>
                <p style={{ fontSize: '14px', color: '#0c4a6e', margin: 0, lineHeight: '1.6' }}>
                  Combine multiple techniques for better results. For example, use spaced repetition with active recall and visualization for maximum memory retention.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reports & Graphs Modal */}
      {showReports && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '20px'
        }}>
          <div style={{
            background: 'white',
            borderRadius: '16px',
            width: '100%',
            maxWidth: '1200px',
            maxHeight: '90vh',
            overflow: 'auto',
            position: 'relative'
          }}>
            {/* Close Button */}
            <button
              onClick={() => setShowReports(false)}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: '#f3f4f6',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 1001
              }}
            >
              <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Reports Content */}
            <div style={{ padding: '40px' }}>
              <ReportsGraphs attentionData={attentionData} />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default SimpleComplete
