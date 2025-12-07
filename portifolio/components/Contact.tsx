'use client'

import AnimatedSection from './AnimatedSection'
import { motion } from 'framer-motion'

export default function Contact() {
  return (
    <section id="contact" className="section-padding">
      <div className="container mx-auto max-w-4xl">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-gradient">Get In Touch</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-neon-cyan to-neon-purple mx-auto"></div>
            <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
              I'm always interested in new projects and collaborations. 
              Whether it's reverse engineering, development, or design work, let's connect.
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="bg-dark-surface border border-dark-border rounded-lg p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-center p-6 bg-dark-bg rounded-lg border border-dark-border hover:border-neon-cyan transition-all duration-300"
              >
                <div className="text-4xl mb-4">📧</div>
                <h3 className="text-neon-cyan font-semibold mb-2">Email</h3>
                <p className="text-gray-400 text-sm">Available for inquiries</p>
                <a
                  href="mailto:your-email@example.com"
                  className="text-neon-cyan hover:text-neon-cyan/80 text-sm mt-2 inline-block"
                >
                  your-email@example.com
                </a>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-center p-6 bg-dark-bg rounded-lg border border-dark-border hover:border-neon-purple transition-all duration-300"
              >
                <div className="text-4xl mb-4">💬</div>
                <h3 className="text-neon-purple font-semibold mb-2">Discord / Telegram</h3>
                <p className="text-gray-400 text-sm">Direct messaging available</p>
                <p className="text-gray-500 text-sm mt-2">Add your handle here</p>
              </motion.div>
            </div>

            <div className="text-center pt-8 border-t border-dark-border">
              <p className="text-gray-400 mb-4">
                <span className="inline-block w-2 h-2 bg-neon-cyan rounded-full mr-2 animate-pulse"></span>
                Online most of the time
              </p>
              <p className="text-gray-500 text-sm">
                Response time: Usually within 24 hours
              </p>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.4}>
          <div className="mt-12 text-center">
            <div className="flex justify-center gap-6">
              {/* Add your social links here */}
              <motion.a
                href="#"
                whileHover={{ scale: 1.2, y: -5 }}
                className="text-gray-400 hover:text-neon-cyan transition-colors"
                aria-label="GitHub"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.2, y: -5 }}
                className="text-gray-400 hover:text-neon-purple transition-colors"
                aria-label="Twitter"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.2, y: -5 }}
                className="text-gray-400 hover:text-neon-pink transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </motion.a>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}

