'use client'

import AnimatedSection from './AnimatedSection'
import { motion } from 'framer-motion'

const skillCategories = [
  {
    title: 'Programming Languages',
    skills: ['C++', 'Python', 'JavaScript', 'Binary', 'Assembly'],
    colorClass: 'text-neon-cyan',
    bgColorClass: 'bg-neon-cyan',
  },
  {
    title: 'Specialized Skills',
    skills: ['Reverse Engineering', 'Game Hacking', 'Software Hacking', 'Fast Learner'],
    colorClass: 'text-neon-purple',
    bgColorClass: 'bg-neon-purple',
  },
  {
    title: 'Design & Creative',
    skills: ['Photoshop', 'After Effects', 'Graphic Design'],
    colorClass: 'text-neon-pink',
    bgColorClass: 'bg-neon-pink',
  },
]

export default function Skills() {
  return (
    <section id="skills" className="section-padding">
      <div className="container mx-auto max-w-6xl">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-gradient">Skills & Expertise</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-neon-cyan to-neon-purple mx-auto"></div>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <AnimatedSection key={category.title} delay={categoryIndex * 0.2}>
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-dark-surface border border-dark-border rounded-lg p-6 hover:border-neon-cyan/50 transition-all duration-300 h-full"
              >
                <h3 className={`text-2xl font-semibold mb-6 ${category.colorClass}`}>
                  {category.title}
                </h3>
                <div className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: categoryIndex * 0.2 + skillIndex * 0.1 }}
                      className="flex items-center"
                    >
                      <span className={`w-2 h-2 ${category.bgColorClass} rounded-full mr-3`}></span>
                      <span className="text-gray-300">{skill}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.6}>
          <div className="mt-16 text-center">
            <div className="inline-block bg-dark-surface border border-dark-border rounded-lg p-6">
              <p className="text-gray-400 mb-2">Experience Level</p>
              <div className="flex items-center justify-center gap-2">
                <div className="text-neon-cyan font-bold text-2xl">1-2 Years</div>
                <span className="text-gray-500">in Reverse Engineering</span>
              </div>
              <div className="flex items-center justify-center gap-2 mt-2">
                <div className="text-neon-purple font-bold text-2xl">2 Years</div>
                <span className="text-gray-500">in Graphic Design</span>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}

