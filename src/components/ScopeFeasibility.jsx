import { motion } from 'framer-motion'
import { CheckCircle, DollarSign, Zap, Shield, TrendingUp, Users, Brain } from 'lucide-react'

const ScopeFeasibility = () => {
  const scopeItems = [
    {
      icon: <Brain className="h-8 w-8" />,
      title: "AI-based Classroom Analytics",
      description: "Advanced machine learning algorithms provide accurate attention analysis with 95%+ accuracy rates.",
      color: "from-blue-400 to-blue-600"
    },
    {
      icon: <DollarSign className="h-8 w-8" />,
      title: "Low-cost Implementation",
      description: "Utilizes standard webcams and open-source technologies, making it affordable for educational institutions.",
      color: "from-green-400 to-green-600"
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Easy College Deployment",
      description: "Cloud-based architecture ensures quick setup and minimal IT infrastructure requirements.",
      color: "from-purple-400 to-purple-600"
    }
  ]

  const feasibilityPoints = [
    {
      title: "Technical Feasibility",
      points: [
        "Proven computer vision technologies",
        "Scalable cloud infrastructure",
        "Real-time processing capabilities"
      ],
      icon: <CheckCircle className="h-5 w-5" />
    },
    {
      title: "Economic Viability",
      points: [
        "Low hardware requirements",
        "Subscription-based pricing model",
        "ROI within 6-12 months"
      ],
      icon: <DollarSign className="h-5 w-5" />
    },
    {
      title: "Educational Impact",
      points: [
        "Improved learning outcomes",
        "Early intervention capabilities",
        "Data-driven teaching strategies"
      ],
      icon: <TrendingUp className="h-5 w-5" />
    }
  ]

  const stats = [
    { number: "95%", label: "Accuracy Rate" },
    { number: "50%", label: "Cost Reduction" },
    { number: "3x", label: "Faster Implementation" },
    { number: "24/7", label: "Monitoring" }
  ]

  return (
    <section id="scope" className="section-padding bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="gradient-text">Scope & Feasibility</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Our system is designed with practical implementation in mind, ensuring it's both technically feasible and economically viable for educational institutions of all sizes.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {scopeItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="group"
            >
              <div className="glass-card rounded-xl p-6 h-full text-center">
                <div className={`w-20 h-20 mx-auto mb-6 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300`}>
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {feasibilityPoints.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index === 0 ? -30 : index === 2 ? 30 : 0, y: 30 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="glass-card rounded-xl p-6 h-full">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-600">
                    {section.icon}
                  </div>
                  <h3 className="text-lg font-bold text-gray-800">{section.title}</h3>
                </div>
                <div className="space-y-3">
                  {section.points.map((point, pointIndex) => (
                    <div key={pointIndex} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-primary-400 rounded-full flex-shrink-0"></div>
                      <span className="text-gray-600">{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="glass-card rounded-2xl p-8 bg-gradient-to-r from-primary-50 to-blue-50">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Key Metrics & Projections</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">{stat.number}</div>
                  <p className="text-gray-600 text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-8 p-6 bg-white rounded-xl">
              <h4 className="text-lg font-semibold text-gray-800 mb-4">Implementation Timeline</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Phase 1: Pilot Testing</span>
                  <span className="text-primary-600 font-medium">2-3 months</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Phase 2: Beta Deployment</span>
                  <span className="text-primary-600 font-medium">4-6 months</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Phase 3: Full Rollout</span>
                  <span className="text-primary-600 font-medium">6-9 months</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ScopeFeasibility
