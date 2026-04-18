import { motion } from 'framer-motion'
import { Video, Brain, Eye, BarChart3, CheckCircle } from 'lucide-react'

const Solution = () => {
  const solutionSteps = [
    {
      icon: <Video className="h-8 w-8" />,
      title: "AI Video Analysis",
      description: "Advanced computer vision algorithms process classroom video feeds in real-time, detecting student presence and basic engagement indicators."
    },
    {
      icon: <Eye className="h-8 w-8" />,
      title: "Gaze Tracking",
      description: "Sophisticated eye-tracking technology monitors where students are looking, determining their focus on the teacher, board, or materials."
    },
    {
      icon: <Brain className="h-8 w-8" />,
      title: "Behavior Classification",
      description: "Machine learning models analyze body language, posture, and interaction patterns to classify attention levels and engagement states."
    },
    {
      icon: <BarChart3 className="h-8 w-8" />,
      title: "Analytics Dashboard",
      description: "Comprehensive dashboards provide real-time insights, trends, and actionable recommendations for educators."
    }
  ]

  const benefits = [
    "Real-time attention monitoring",
    "Individual student insights",
    "Classroom engagement trends",
    "Early intervention alerts",
    "Data-driven teaching strategies",
    "Improved learning outcomes"
  ]

  return (
    <section id="solution" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="gradient-text">Proposed Solution</span>
          </h2>
          <div className="max-w-3xl mx-auto">
            <p className="text-lg text-gray-600 mb-6">
              Our solution leverages cutting-edge artificial intelligence to transform classroom engagement monitoring. By integrating multiple AI technologies, we provide educators with unprecedented insights into student attention and participation patterns.
            </p>
            <div className="bg-green-50 border-l-4 border-green-400 p-4 rounded-lg text-left">
              <p className="text-green-800 font-medium">
                <strong>Innovation:</strong> A comprehensive AI-powered system that combines video analysis, gaze tracking, and behavior modeling to deliver real-time classroom analytics.
              </p>
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {solutionSteps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="relative"
            >
              <div className="glass-card rounded-xl p-6 h-full">
                <div className="absolute top-4 right-4 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  {index + 1}
                </div>
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center text-green-600">
                  {step.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3 text-center">{step.title}</h3>
                <p className="text-gray-600 text-center">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8"
        >
          <div className="glass-card rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Key Benefits</h3>
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card rounded-2xl p-8 bg-gradient-to-br from-primary-50 to-blue-50">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Technology Stack</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <span className="text-gray-700">Computer Vision</span>
                <span className="text-primary-600 font-medium">OpenCV, YOLO</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <span className="text-gray-700">Machine Learning</span>
                <span className="text-primary-600 font-medium">TensorFlow, PyTorch</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <span className="text-gray-700">Eye Tracking</span>
                <span className="text-primary-600 font-medium">Custom Algorithms</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-gray-700">Data Processing</span>
                <span className="text-primary-600 font-medium">Real-time Pipeline</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Solution
