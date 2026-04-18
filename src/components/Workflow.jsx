import { motion } from 'framer-motion'
import { Video, Settings, Brain, BarChart3, Monitor, ArrowRight } from 'lucide-react'

const Workflow = () => {
  const workflowSteps = [
    {
      icon: <Video className="h-12 w-12" />,
      title: "Classroom Video Input",
      description: "Live camera feed or pre-recorded classroom video is captured and fed into the system",
      details: ["HD Camera Setup", "Real-time Streaming", "Multiple Angles"]
    },
    {
      icon: <Settings className="h-12 w-12" />,
      title: "Preprocessing",
      description: "Video frames are processed, enhanced, and prepared for AI analysis",
      details: ["Noise Reduction", "Frame Normalization", "Quality Enhancement"]
    },
    {
      icon: <Brain className="h-12 w-12" />,
      title: "AI Processing",
      description: "Advanced algorithms detect faces, track gaze, and analyze behavior patterns",
      details: ["Face Detection", "Gaze Tracking", "Behavior Analysis"]
    },
    {
      icon: <BarChart3 className="h-12 w-12" />,
      title: "Attention Analysis",
      description: "AI models classify attention levels and engagement patterns for each student",
      details: ["Attention Scoring", "Pattern Recognition", "Trend Analysis"]
    },
    {
      icon: <Monitor className="h-12 w-12" />,
      title: "Analytics Dashboard",
      description: "Comprehensive dashboard displays real-time insights and detailed reports",
      details: ["Real-time Metrics", "Historical Data", "Actionable Insights"]
    }
  ]

  return (
    <section id="workflow" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="gradient-text">System Workflow</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Our system follows a sophisticated pipeline that transforms raw classroom video into actionable insights through multiple stages of AI processing and analysis.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-primary-200 via-primary-400 to-primary-200 transform -translate-y-1/2 z-0"></div>
          
          <div className="grid lg:grid-cols-5 gap-8 relative z-10">
            {workflowSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                {/* Step Number */}
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold shadow-lg">
                  {index + 1}
                </div>

                {/* Arrow for desktop */}
                {index < workflowSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-20">
                    <ArrowRight className="h-6 w-6 text-primary-600" />
                  </div>
                )}

                <div className="glass-card rounded-xl p-6 h-full hover:shadow-xl transition-all duration-300 group">
                  <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl flex items-center justify-center text-primary-600 group-hover:scale-110 transition-transform duration-300">
                    {step.icon}
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-3 text-center">{step.title}</h3>
                  <p className="text-sm text-gray-600 mb-4 text-center">{step.description}</p>
                  <div className="space-y-2">
                    {step.details.map((detail, detailIndex) => (
                      <div key={detailIndex} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-primary-400 rounded-full flex-shrink-0"></div>
                        <span className="text-xs text-gray-600">{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <div className="glass-card rounded-2xl p-8 bg-gradient-to-r from-primary-50 to-blue-50">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Technical Architecture</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-lg font-semibold text-gray-800 mb-4">Input Processing</h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Video className="h-5 w-5 text-primary-600" />
                    <span className="text-gray-700">Video Capture (30 fps)</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Settings className="h-5 w-5 text-primary-600" />
                    <span className="text-gray-700">Frame Enhancement</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Brain className="h-5 w-5 text-primary-600" />
                    <span className="text-gray-700">Face Detection (98% accuracy)</span>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-800 mb-4">AI Analysis</h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Brain className="h-5 w-5 text-primary-600" />
                    <span className="text-gray-700">Gaze Tracking Algorithm</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <BarChart3 className="h-5 w-5 text-primary-600" />
                    <span className="text-gray-700">Attention Classification</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Monitor className="h-5 w-5 text-primary-600" />
                    <span className="text-gray-700">Real-time Dashboard Updates</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Workflow
