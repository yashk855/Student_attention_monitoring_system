import { motion } from 'framer-motion'
import { Brain, Mail, Phone, MapPin, Github, Linkedin, Twitter } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Features', href: '#features' },
    { name: 'Workflow', href: '#workflow' },
    { name: 'Team', href: '#team' }
  ]

  const contactInfo = [
    {
      icon: <Mail className="h-5 w-5" />,
      text: 'info@attentionai.mituniversity.edu'
    },
    {
      icon: <Phone className="h-5 w-5" />,
      text: '+91 20 1234 5678'
    },
    {
      icon: <MapPin className="h-5 w-5" />,
      text: 'MIT ADT University, Pune, India'
    }
  ]

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="md:col-span-1"
          >
            <div className="flex items-center space-x-2 mb-4">
              <Brain className="h-8 w-8 text-primary-400" />
              <span className="font-bold text-xl">AttentionAI</span>
            </div>
            <p className="text-gray-300 mb-4">
              Transforming education through AI-powered classroom engagement analysis and real-time attention monitoring.
            </p>
            <div className="flex space-x-3">
              <button className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center text-gray-300 hover:bg-primary-600 hover:text-white transition-colors duration-200">
                <Github className="h-5 w-5" />
              </button>
              <button className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center text-gray-300 hover:bg-primary-600 hover:text-white transition-colors duration-200">
                <Linkedin className="h-5 w-5" />
              </button>
              <button className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center text-gray-300 hover:bg-primary-600 hover:text-white transition-colors duration-200">
                <Twitter className="h-5 w-5" />
              </button>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-primary-400 transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="text-primary-400">
                    {info.icon}
                  </div>
                  <span className="text-gray-300 text-sm">{info.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Institution Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-4">Institution</h3>
            <div className="space-y-2">
              <p className="text-gray-300">
                <strong>MIT ADT University</strong>
              </p>
              <p className="text-gray-300">
                Department of Computer Science & Engineering
              </p>
              <p className="text-gray-300 text-sm mt-3">
                Rajbaug, Loni Kalbhor, <br />
                Pune - 412201, Maharashtra
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="border-t border-gray-700 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © {currentYear} Student Class Attention Analysis System. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors duration-200">
                Terms of Service
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
