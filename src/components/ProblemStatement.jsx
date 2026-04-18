import { motion } from 'framer-motion'
import { AlertTriangle, Users, BookOpen, TrendingDown } from 'lucide-react'

const ProblemStatement = () => {
  const problems = [
    {
      icon: <AlertTriangle className="h-8 w-8" />,
      title: "No Real-time Feedback",
      description: "Traditional teaching methods lack immediate feedback mechanisms, making it difficult for educators to adjust their teaching style dynamically."
    },
    {
      icon: <TrendingDown className="h-8 w-8" />,
      title: "Limited Engagement Metrics",
      description: "Schools rely solely on attendance records and exam scores, missing crucial data about actual classroom engagement and attention levels."
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "One-size-fits-all Approach",
      description: "Without individual attention data, teachers cannot identify students who need extra help or customize their teaching approach."
    },
    {
      icon: <BookOpen className="h-8 w-8" />,
      title: "Delayed Intervention",
      description: "By the time poor performance is identified through exams, valuable learning time has already been lost."
    }
  ]

  return (
    <section id="problem" className="section-padding bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="gradient-text">Problem Statement</span>
          </h2>
          <div className="max-w-3xl mx-auto">
            <p className="text-lg text-gray-600 mb-6">
              In today's educational landscape, teachers face significant challenges in understanding and measuring student engagement effectively. The traditional methods of assessing student attention and participation are often inadequate, leading to missed opportunities for intervention and improvement.
            </p>
            <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-lg text-left">
              <p className="text-red-800 font-medium">
                <strong>Key Challenge:</strong> How can educators accurately measure and respond to student attention levels in real-time to create more effective learning environments?
              </p>
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-card rounded-xl p-6 border-l-4 border-red-400"
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600">
                  {problem.icon}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">{problem.title}</h3>
                  <p className="text-gray-600">{problem.description}</p>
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
          className="mt-12 text-center"
        >
          <div className="glass-card rounded-2xl p-8 max-w-4xl mx-auto bg-gradient-to-r from-red-50 to-orange-50">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">The Impact</h3>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-red-600 mb-2">65%</div>
                <p className="text-gray-600">of students lose focus during lectures</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-red-600 mb-2">40%</div>
                <p className="text-gray-600">reduction in learning efficiency without engagement tracking</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-red-600 mb-2">3-6 months</div>
                <p className="text-gray-600">delay in identifying at-risk students</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ProblemStatement
