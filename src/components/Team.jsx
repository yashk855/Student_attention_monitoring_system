import { motion } from 'framer-motion'
import { User, Mail, Github, Linkedin } from 'lucide-react'

const Team = () => {
  const teamMembers = [
    {
      name: "Yash Kshirsagar",
      role: "Project Lead & AI Engineer",
      avatar: "YK",
      email: "yash.kshirsagar@mituniversity.edu",
      description: "Leading the AI/ML development and computer vision implementation with expertise in deep learning algorithms."
    },
    {
      name: "Rohan Navgale",
      role: "Full Stack Developer",
      avatar: "RN",
      email: "rohan.navgale@mituniversity.edu",
      description: "Developing the web application and dashboard with focus on real-time data visualization and user experience."
    },
    {
      name: "Tushant Patil",
      role: "Data Scientist",
      avatar: "TP",
      email: "tushant.patil@mituniversity.edu",
      description: "Specializing in data analysis, statistical modeling, and attention pattern recognition algorithms."
    },
    {
      name: "Anushka Raut",
      role: "UI/UX Designer & Researcher",
      avatar: "AR",
      email: "anushka.raut@mituniversity.edu",
      description: "Designing intuitive interfaces and conducting user research to ensure optimal system usability."
    }
  ]

  return (
    <section id="team" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="gradient-text">Meet Our Team</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            A dedicated team of Computer Science engineering students passionate about leveraging AI to transform educational technology and improve learning outcomes.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <div className="glass-card rounded-xl p-6 h-full text-center hover:shadow-xl transition-all duration-300">
                <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-white text-2xl font-bold group-hover:scale-110 transition-transform duration-300">
                  {member.avatar}
                </div>
                
                <h3 className="text-xl font-bold text-gray-800 mb-2">{member.name}</h3>
                <p className="text-primary-600 font-medium mb-4">{member.role}</p>
                
                <p className="text-gray-600 text-sm mb-6 leading-relaxed">{member.description}</p>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-center space-x-2 text-gray-500 hover:text-primary-600 transition-colors duration-200">
                    <Mail className="h-4 w-4" />
                    <span className="text-xs">{member.email}</span>
                  </div>
                  
                  <div className="flex justify-center space-x-3">
                    <button className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-primary-100 hover:text-primary-600 transition-colors duration-200">
                      <Github className="h-4 w-4" />
                    </button>
                    <button className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-primary-100 hover:text-primary-600 transition-colors duration-200">
                      <Linkedin className="h-4 w-4" />
                    </button>
                  </div>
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
          className="mt-16"
        >
          <div className="glass-card rounded-2xl p-8 bg-gradient-to-r from-primary-50 to-blue-50">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Faculty Guide</h3>
            <div className="flex items-center space-x-6 max-w-2xl mx-auto">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                FG
              </div>
              <div>
                <h4 className="text-xl font-bold text-gray-800">Dr. Sarah Johnson</h4>
                <p className="text-gray-600">Professor, Computer Science & Engineering</p>
                <p className="text-sm text-gray-500 mt-2">Specializing in Artificial Intelligence and Educational Technology</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Team
