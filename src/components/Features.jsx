import { motion } from 'framer-motion'
import { Activity, BarChart3, Users, FileText, AlertCircle, TrendingUp } from 'lucide-react'

const Features = () => {
  const features = [
    {
      icon: <Activity className="h-10 w-10" />,
      title: "Real-time Attention Tracking",
      description: "Monitor student engagement levels live during classroom sessions with instant feedback on attention patterns.",
      color: "from-blue-400 to-blue-600"
    },
    {
      icon: <BarChart3 className="h-10 w-10" />,
      title: "Engagement Analytics Dashboard",
      description: "Comprehensive visual analytics showing attention trends, peak engagement times, and classroom participation metrics.",
      color: "from-green-400 to-green-600"
    },
    {
      icon: <Users className="h-10 w-10" />,
      title: "Student Behavior Classification",
      description: "AI-powered classification of student behaviors including focused, distracted, confused, and engaged states.",
      color: "from-purple-400 to-purple-600"
    },
    {
      icon: <FileText className="h-10 w-10" />,
      title: "Visual Reports and Graphs",
      description: "Generate detailed reports with interactive charts and graphs for parent-teacher meetings and administrative reviews.",
      color: "from-orange-400 to-orange-600"
    },
    {
      icon: <AlertCircle className="h-10 w-10" />,
      title: "Early Intervention Alerts",
      description: "Automatic notifications when students show consistent disengagement patterns, enabling timely support.",
      color: "from-red-400 to-red-600"
    },
    {
      icon: <TrendingUp className="h-10 w-10" />,
      title: "Performance Trend Analysis",
      description: "Track improvement over time and correlate attention patterns with academic performance metrics.",
      color: "from-teal-400 to-teal-600"
    }
  ]

  return (
    <section id="features" className="section-padding bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="gradient-text">Key Features</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Our comprehensive system offers a wide range of features designed to provide educators with actionable insights and tools to enhance classroom engagement and learning outcomes.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ 
                y: -10,
                boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
              }}
              className="group"
            >
              <div className="glass-card rounded-xl p-6 h-full border border-gray-100 hover:border-primary-200 transition-all duration-300">
                <div className={`w-20 h-20 mx-auto mb-6 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">{feature.title}</h3>
                <p className="text-gray-600 text-center leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <div className="glass-card rounded-2xl p-8 bg-gradient-to-r from-primary-50 to-blue-50">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Dashboard Preview</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-gray-600">Attention Rate</span>
                  <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded">+12%</span>
                </div>
                <div className="text-2xl font-bold text-gray-800">87%</div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{width: '87%'}}></div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-gray-600">Engaged Students</span>
                  <span className="text-xs text-blue-600 bg-blue-100 px-2 py-1 rounded">Active</span>
                </div>
                <div className="text-2xl font-bold text-gray-800">24/28</div>
                <div className="flex space-x-1 mt-2">
                  {[...Array(28)].map((_, i) => (
                    <div key={i} className={`h-2 flex-1 rounded ${i < 24 ? 'bg-blue-500' : 'bg-gray-300'}`}></div>
                  ))}
                </div>
              </div>
              
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-gray-600">Focus Time</span>
                  <span className="text-xs text-purple-600 bg-purple-100 px-2 py-1 rounded">Avg</span>
                </div>
                <div className="text-2xl font-bold text-gray-800">42m</div>
                <div className="text-xs text-gray-500 mt-2">Out of 50 minutes</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Features
