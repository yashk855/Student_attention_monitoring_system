import { useState } from 'react'
import { ArrowRight, Users, Brain, Eye, Camera, BrainCircuit, ChartBar, Activity, BarChart3, FileText, AlertCircle, TrendingUp, Video, Settings, Monitor, CheckCircle, DollarSign, Zap, User, Mail, Github, Linkedin, Twitter, MapPin, Phone, Menu, X } from 'lucide-react'

const CompleteWebsite = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const teamMembers = [
    'Yash Kshirsagar',
    'Rohan Navgale', 
    'Tushant Patil',
    'Anushka Raut'
  ]

  const navItems = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Problem', href: '#problem' },
    { name: 'Solution', href: '#solution' },
    { name: 'Features', href: '#features' },
    { name: 'Workflow', href: '#workflow' },
    { name: 'Team', href: '#team' },
  ]

  const features = [
    {
      icon: <Activity style={{width: '40px', height: '40px'}} />,
      title: "Real-time Attention Tracking",
      description: "Monitor student engagement levels live during classroom sessions with instant feedback on attention patterns.",
      color: "#3b82f6"
    },
    {
      icon: <BarChart3 style={{width: '40px', height: '40px'}} />,
      title: "Engagement Analytics Dashboard",
      description: "Comprehensive visual analytics showing attention trends, peak engagement times, and classroom participation metrics.",
      color: "#10b981"
    },
    {
      icon: <Users style={{width: '40px', height: '40px'}} />,
      title: "Student Behavior Classification",
      description: "AI-powered classification of student behaviors including focused, distracted, confused, and engaged states.",
      color: "#8b5cf6"
    },
    {
      icon: <FileText style={{width: '40px', height: '40px'}} />,
      title: "Visual Reports and Graphs",
      description: "Generate detailed reports with interactive charts and graphs for parent-teacher meetings and administrative reviews.",
      color: "#f97316"
    },
    {
      icon: <AlertCircle style={{width: '40px', height: '40px'}} />,
      title: "Early Intervention Alerts",
      description: "Automatic notifications when students show consistent disengagement patterns, enabling timely support.",
      color: "#ef4444"
    },
    {
      icon: <TrendingUp style={{width: '40px', height: '40px'}} />,
      title: "Performance Trend Analysis",
      description: "Track improvement over time and correlate attention patterns with academic performance metrics.",
      color: "#14b8a6"
    }
  ]

  const workflowSteps = [
    {
      icon: <Video style={{width: '48px', height: '48px'}} />,
      title: "Classroom Video Input",
      description: "Live camera feed or pre-recorded classroom video is captured and fed into the system"
    },
    {
      icon: <Settings style={{width: '48px', height: '48px'}} />,
      title: "Preprocessing",
      description: "Video frames are processed, enhanced, and prepared for AI analysis"
    },
    {
      icon: <Brain style={{width: '48px', height: '48px'}} />,
      title: "AI Processing",
      description: "Advanced algorithms detect faces, track gaze, and analyze behavior patterns"
    },
    {
      icon: <BarChart3 style={{width: '48px', height: '48px'}} />,
      title: "Attention Analysis",
      description: "AI models classify attention levels and engagement patterns for each student"
    },
    {
      icon: <Monitor style={{width: '48px', height: '48px'}} />,
      title: "Analytics Dashboard",
      description: "Comprehensive dashboard displays real-time insights and detailed reports"
    }
  ]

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
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '64px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Brain style={{ height: '32px', width: '32px', color: '#3b82f6' }} />
              <span style={{ fontWeight: 'bold', fontSize: '20px', background: 'linear-gradient(to right, #3b82f6, #1d4ed8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                AttentionAI
              </span>
            </div>

            <div style={{ display: 'none', md: 'flex', gap: '32px' }}>
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  style={{ color: '#374151', textDecoration: 'none', fontWeight: '500', transition: 'color 0.2s' }}
                  onMouseEnter={(e) => e.target.style.color = '#3b82f6'}
                  onMouseLeave={(e) => e.target.style.color = '#374151'}
                >
                  {item.name}
                </a>
              ))}
            </div>

            <button
              style={{ display: 'none', md: 'block' }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X style={{ height: '24px', width: '24px' }} /> : <Menu style={{ height: '24px', width: '24px' }} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        padding: '80px 20px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ 
          position: 'absolute', 
          inset: 0, 
          background: 'linear-gradient(to bottom right, rgba(219, 234, 254, 0.2), transparent, rgba(219, 234, 254, 0.2))' 
        }} />
        
        <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
            <div style={{ padding: '16px', background: '#dbeafe', borderRadius: '50%' }}>
              <Brain style={{ height: '48px', width: '48px', color: '#3b82f6' }} />
            </div>
          </div>
          
          <h1 style={{ 
            fontSize: 'clamp(36px, 8vw, 72px)', 
            fontWeight: 'bold', 
            marginBottom: '24px',
            lineHeight: 1.2
          }}>
            <span style={{ background: 'linear-gradient(to right, #3b82f6, #1d4ed8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Student Class Attention
            </span>
            <br />
            <span style={{ background: 'linear-gradient(to right, #3b82f6, #1d4ed8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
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

          <div style={{ 
            background: 'rgba(255, 255, 255, 0.8)', 
            backdropFilter: 'blur(10px)', 
            borderRadius: '16px', 
            padding: '24px', 
            maxWidth: '600px', 
            margin: '0 auto 48px',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
              <Users style={{ height: '24px', width: '24px', color: '#3b82f6', marginRight: '8px' }} />
              <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1f2937' }}>Project Team</h3>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
              {teamMembers.map((member, index) => (
                <div key={index} style={{ textAlign: 'center' }}>
                  <div style={{ 
                    width: '64px', 
                    height: '64px', 
                    margin: '0 auto 8px', 
                    background: 'linear-gradient(to bottom right, #60a5fa, #3b82f6)', 
                    borderRadius: '50%', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    color: 'white', 
                    fontWeight: '600' 
                  }}>
                    {member.split(' ').map(n => n[0]).join('')}
                  </div>
                  <p style={{ fontSize: '14px', color: '#374151', fontWeight: '500' }}>{member}</p>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', sm: 'flex-row', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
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
                transition: 'all 0.3s',
                boxShadow: '0 4px 6px rgba(59, 130, 246, 0.3)'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = '#2563eb'
                e.target.style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={(e) => {
                e.target.style.background = '#3b82f6'
                e.target.style.transform = 'translateY(0)'
              }}
            >
              View Project
              <ArrowRight style={{ marginLeft: '8px', height: '20px', width: '20px' }} />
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
                textDecoration: 'none',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = '#eff6ff'
                e.target.style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'white'
                e.target.style.transform = 'translateY(0)'
              }}
            >
              Explore System
              <Eye style={{ marginLeft: '8px', height: '20px', width: '20px' }} />
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" style={{ padding: '80px 20px', background: 'white' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <h2 style={{ fontSize: 'clamp(32px, 6vw, 56px)', fontWeight: 'bold', marginBottom: '24px' }}>
              <span style={{ background: 'linear-gradient(to right, #3b82f6, #1d4ed8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                About the Project
              </span>
            </h2>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
              <p style={{ fontSize: '18px', color: '#4b5563', marginBottom: '24px', lineHeight: 1.6 }}>
                The Student Class Attention Analysis System is an innovative AI-powered solution designed to revolutionize classroom engagement monitoring. By leveraging cutting-edge computer vision and machine learning technologies, our system provides educators with real-time insights into student attention levels, enabling more effective teaching strategies.
              </p>
              <p style={{ fontSize: '18px', color: '#4b5563', lineHeight: 1.6 }}>
                Through sophisticated video analysis, gaze tracking, and behavior classification algorithms, the system automatically detects and analyzes various indicators of student engagement, from eye contact and posture to participation patterns. This data is transformed into actionable insights through intuitive dashboards and comprehensive reports.
              </p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
            {[
              { icon: <Camera />, title: "Video Analysis", desc: "AI processes classroom video feeds to detect student engagement patterns" },
              { icon: <Eye />, title: "Gaze Tracking", desc: "Advanced eye-tracking technology monitors student focus and attention" },
              { icon: <BrainCircuit />, title: "Behavior Analysis", desc: "Machine learning models classify various attention behaviors and patterns" },
              { icon: <ChartBar />, title: "Real-time Insights", desc: "Generate comprehensive analytics and reports for educators" }
            ].map((item, index) => (
              <div key={index} style={{
                background: 'rgba(255, 255, 255, 0.8)',
                backdropFilter: 'blur(10px)',
                borderRadius: '12px',
                padding: '24px',
                textAlign: 'center',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
                transition: 'transform 0.3s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-8px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={{ 
                  width: '64px', 
                  height: '64px', 
                  margin: '0 auto 16px', 
                  background: 'linear-gradient(to bottom right, #dbeafe, #bfdbfe)', 
                  borderRadius: '12px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  color: '#3b82f6'
                }}>
                  {item.icon}
                </div>
                <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>{item.title}</h3>
                <p style={{ color: '#4b5563' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" style={{ padding: '80px 20px', background: 'linear-gradient(to bottom right, #f9fafb, #ffffff)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <h2 style={{ fontSize: 'clamp(32px, 6vw, 56px)', fontWeight: 'bold', marginBottom: '24px' }}>
              <span style={{ background: 'linear-gradient(to right, #3b82f6, #1d4ed8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Key Features
              </span>
            </h2>
            <p style={{ fontSize: '18px', color: '#4b5563', maxWidth: '800px', margin: '0 auto' }}>
              Our comprehensive system offers a wide range of features designed to provide educators with actionable insights and tools to enhance classroom engagement and learning outcomes.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
            {features.map((feature, index) => (
              <div key={index} style={{
                background: 'rgba(255, 255, 255, 0.8)',
                backdropFilter: 'blur(10px)',
                borderRadius: '12px',
                padding: '32px',
                textAlign: 'center',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-12px)'
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.1)'
              }}
              >
                <div style={{ 
                  width: '80px', 
                  height: '80px', 
                  margin: '0 auto 24px', 
                  background: `linear-gradient(to bottom right, ${feature.color}88, ${feature.color})`, 
                  borderRadius: '16px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  color: 'white',
                  transition: 'transform 0.3s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                  {feature.icon}
                </div>
                <h3 style={{ fontSize: '22px', fontWeight: 'bold', color: '#1f2937', marginBottom: '16px' }}>{feature.title}</h3>
                <p style={{ color: '#4b5563', lineHeight: 1.6 }}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section id="workflow" style={{ padding: '80px 20px', background: 'white' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <h2 style={{ fontSize: 'clamp(32px, 6vw, 56px)', fontWeight: 'bold', marginBottom: '24px' }}>
              <span style={{ background: 'linear-gradient(to right, #3b82f6, #1d4ed8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                System Workflow
              </span>
            </h2>
            <p style={{ fontSize: '18px', color: '#4b5563', maxWidth: '800px', margin: '0 auto' }}>
              Our system follows a sophisticated pipeline that transforms raw classroom video into actionable insights through multiple stages of AI processing and analysis.
            </p>
          </div>

          <div style={{ position: 'relative' }}>
            <div style={{ 
              position: 'absolute', 
              top: '50%', 
              left: 0, 
              right: 0, 
              height: '2px', 
              background: 'linear-gradient(to right, #93c5fd, #3b82f6, #93c5fd)', 
              transform: 'translateY(-50%)',
              zIndex: 0,
              display: 'none',
              lg: 'block'
            }}></div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', lg: 'grid-template-columns: repeat(5, 1fr)', gap: '32px', position: 'relative', zIndex: 10 }}>
              {workflowSteps.map((step, index) => (
                <div key={index} style={{ position: 'relative' }}>
                  <div style={{
                    position: 'absolute',
                    top: '-16px',
                    right: '-16px',
                    width: '32px',
                    height: '32px',
                    background: '#3b82f6',
                    color: 'white',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                  }}>
                    {index + 1}
                  </div>

                  <div style={{
                    background: 'rgba(255, 255, 255, 0.8)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '12px',
                    padding: '24px',
                    height: '100%',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
                    transition: 'all 0.3s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)'}
                  onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.1)'}
                  >
                    <div style={{ 
                      width: '80px', 
                      height: '80px', 
                      margin: '0 auto 24px', 
                      background: 'linear-gradient(to bottom right, #dbeafe, #bfdbfe)', 
                      borderRadius: '16px', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center', 
                      color: '#3b82f6'
                    }}>
                      {step.icon}
                    </div>
                    <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1f2937', marginBottom: '12px', textAlign: 'center' }}>{step.title}</h3>
                    <p style={{ color: '#4b5563', textAlign: 'center', fontSize: '14px' }}>{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" style={{ padding: '80px 20px', background: 'white' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <h2 style={{ fontSize: 'clamp(32px, 6vw, 56px)', fontWeight: 'bold', marginBottom: '24px' }}>
              <span style={{ background: 'linear-gradient(to right, #3b82f6, #1d4ed8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Meet Our Team
              </span>
            </h2>
            <p style={{ fontSize: '18px', color: '#4b5563', maxWidth: '800px', margin: '0 auto' }}>
              A dedicated team of Computer Science engineering students passionate about leveraging AI to transform educational technology and improve learning outcomes.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '32px' }}>
            {[
              {
                name: "Yash Kshirsagar",
                role: "Project Lead & AI Engineer",
                avatar: "YK",
                description: "Leading the AI/ML development and computer vision implementation with expertise in deep learning algorithms."
              },
              {
                name: "Rohan Navgale",
                role: "Full Stack Developer",
                avatar: "RN",
                description: "Developing the web application and dashboard with focus on real-time data visualization and user experience."
              },
              {
                name: "Tushant Patil",
                role: "Data Scientist",
                avatar: "TP",
                description: "Specializing in data analysis, statistical modeling, and attention pattern recognition algorithms."
              },
              {
                name: "Anushka Raut",
                role: "UI/UX Designer & Researcher",
                avatar: "AR",
                description: "Designing intuitive interfaces and conducting user research to ensure optimal system usability."
              }
            ].map((member, index) => (
              <div key={index} style={{
                background: 'rgba(255, 255, 255, 0.8)',
                backdropFilter: 'blur(10px)',
                borderRadius: '12px',
                padding: '32px',
                textAlign: 'center',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-8px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={{ 
                  width: '96px', 
                  height: '96px', 
                  margin: '0 auto 24px', 
                  background: 'linear-gradient(to bottom right, #60a5fa, #3b82f6)', 
                  borderRadius: '50%', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  color: 'white', 
                  fontSize: '32px', 
                  fontWeight: 'bold',
                  transition: 'transform 0.3s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                  {member.avatar}
                </div>
                
                <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#1f2937', marginBottom: '8px' }}>{member.name}</h3>
                <p style={{ color: '#3b82f6', fontWeight: '500', marginBottom: '16px' }}>{member.role}</p>
                
                <p style={{ color: '#4b5563', fontSize: '14px', lineHeight: 1.6, marginBottom: '24px' }}>{member.description}</p>
                
                <div style={{ display: 'flex', justifyContent: 'center', gap: '12px' }}>
                  <button style={{
                    width: '32px',
                    height: '32px',
                    background: '#f3f4f6',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#6b7280',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#dbeafe'
                    e.currentTarget.style.color = '#3b82f6'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = '#f3f4f6'
                    e.currentTarget.style.color = '#6b7280'
                  }}
                  >
                    <Github style={{ height: '16px', width: '16px' }} />
                  </button>
                  <button style={{
                    width: '32px',
                    height: '32px',
                    background: '#f3f4f6',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#6b7280',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#dbeafe'
                    e.currentTarget.style.color = '#3b82f6'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = '#f3f4f6'
                    e.currentTarget.style.color = '#6b7280'
                  }}
                  >
                    <Linkedin style={{ height: '16px', width: '16px' }} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ 
        background: 'linear-gradient(to bottom right, #1f2937, #111827)', 
        color: 'white', 
        padding: '80px 20px 40px'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '48px', marginBottom: '48px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                <Brain style={{ height: '32px', width: '32px', color: '#60a5fa' }} />
                <span style={{ fontWeight: 'bold', fontSize: '20px' }}>AttentionAI</span>
              </div>
              <p style={{ color: '#9ca3af', marginBottom: '16px' }}>
                Transforming education through AI-powered classroom engagement analysis and real-time attention monitoring.
              </p>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button style={{
                  width: '40px',
                  height: '40px',
                  background: '#374151',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#9ca3af',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#3b82f6'
                  e.currentTarget.style.color = 'white'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#374151'
                  e.currentTarget.style.color = '#9ca3af'
                }}
                >
                  <Github style={{ height: '20px', width: '20px' }} />
                </button>
                <button style={{
                  width: '40px',
                  height: '40px',
                  background: '#374151',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#9ca3af',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#3b82f6'
                  e.currentTarget.style.color = 'white'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#374151'
                  e.currentTarget.style.color = '#9ca3af'
                }}
                >
                  <Linkedin style={{ height: '20px', width: '20px' }} />
                </button>
                <button style={{
                  width: '40px',
                  height: '40px',
                  background: '#374151',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#9ca3af',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#3b82f6'
                  e.currentTarget.style.color = 'white'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#374151'
                  e.currentTarget.style.color = '#9ca3af'
                }}
                >
                  <Twitter style={{ height: '20px', width: '20px' }} />
                </button>
              </div>
            </div>

            <div>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>Quick Links</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {navItems.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    style={{ color: '#9ca3af', textDecoration: 'none', transition: 'color 0.2s' }}
                    onMouseEnter={(e) => e.target.style.color = '#60a5fa'}
                    onMouseLeave={(e) => e.target.style.color = '#9ca3af'}
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>Contact Us</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Mail style={{ height: '20px', width: '20px', color: '#60a5fa' }} />
                  <span style={{ color: '#9ca3af', fontSize: '14px' }}>info@attentionai.mituniversity.edu</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Phone style={{ height: '20px', width: '20px', color: '#60a5fa' }} />
                  <span style={{ color: '#9ca3af', fontSize: '14px' }}>+91 20 1234 5678</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <MapPin style={{ height: '20px', width: '20px', color: '#60a5fa' }} />
                  <span style={{ color: '#9ca3af', fontSize: '14px' }}>MIT ADT University, Pune, India</span>
                </div>
              </div>
            </div>

            <div>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>Institution</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <p style={{ color: '#9ca3af' }}>
                  <strong>MIT ADT University</strong>
                </p>
                <p style={{ color: '#9ca3af' }}>
                  Department of Computer Science & Engineering
                </p>
                <p style={{ color: '#9ca3af', fontSize: '14px', marginTop: '12px' }}>
                  Rajbaug, Loni Kalbhor, <br />
                  Pune - 412201, Maharashtra
                </p>
              </div>
            </div>
          </div>

          <div style={{ borderTop: '1px solid #374151', paddingTop: '32px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', md: 'flex-row', justifyContent: 'space-between', alignItems: 'center' }}>
              <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '16px', md: 'marginBottom: 0' }}>
                © {new Date().getFullYear()} Student Class Attention Analysis System. All rights reserved.
              </p>
              <div style={{ display: 'flex', gap: '24px', fontSize: '14px' }}>
                <a href="#" style={{ color: '#6b7280', textDecoration: 'none', transition: 'color 0.2s' }}
                  onMouseEnter={(e) => e.target.style.color = '#60a5fa'}
                  onMouseLeave={(e) => e.target.style.color = '#6b7280'}
                >
                  Privacy Policy
                </a>
                <a href="#" style={{ color: '#6b7280', textDecoration: 'none', transition: 'color 0.2s' }}
                  onMouseEnter={(e) => e.target.style.color = '#60a5fa'}
                  onMouseLeave={(e) => e.target.style.color = '#6b7280'}
                >
                  Terms of Service
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default CompleteWebsite
