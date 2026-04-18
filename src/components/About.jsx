import { motion } from 'framer-motion'
import { Camera, BrainCircuit, ChartBar, Eye } from 'lucide-react'

const About = () => {
  const features = [
    {
      icon: <Camera className="h-8 w-8" />,
      title: "Video Analysis",
      description: "AI processes classroom video feeds to detect student engagement patterns"
    },
    {
      icon: <Eye className="h-8 w-8" />,
      title: "Gaze Tracking",
      description: "Advanced eye-tracking technology monitors student focus and attention"
    },
    {
      icon: <BrainCircuit className="h-8 w-8" />,
      title: "Behavior Analysis",
      description: "Machine learning models classify various attention behaviors and patterns"
    },
    {
      icon: <ChartBar className="h-8 w-8" />,
      title: "Real-time Insights",
      description: "Generate comprehensive analytics and reports for educators"
    }
  ]

  return (
    <section id="about" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="gradient-text">About the Project</span>
          </h2>
          <div className="max-w-3xl mx-auto">
            <p className="text-lg text-gray-600 mb-6">
              The Student Class Attention Analysis System is an innovative AI-powered solution designed to revolutionize classroom engagement monitoring. By leveraging cutting-edge computer vision and machine learning technologies, our system provides educators with real-time insights into student attention levels, enabling more effective teaching strategies.
            </p>
            <p className="text-lg text-gray-600">
              Through sophisticated video analysis, gaze tracking, and behavior classification algorithms, the system automatically detects and analyzes various indicators of student engagement, from eye contact and posture to participation patterns. This data is transformed into actionable insights through intuitive dashboards and comprehensive reports.
            </p>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="glass-card rounded-xl p-6 text-center group cursor-pointer"
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center text-primary-600 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
