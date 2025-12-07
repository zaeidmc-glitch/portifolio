'use client'

import AnimatedSection from './AnimatedSection'

export default function About() {
  return (
    <section id="about" className="section-padding bg-dark-surface/50">
      <div className="container mx-auto max-w-6xl">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-gradient">About Me</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-neon-cyan to-neon-purple mx-auto"></div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="max-w-4xl mx-auto">
            <div className="bg-dark-surface border border-dark-border rounded-lg p-8 md:p-12 hover:border-neon-cyan/50 transition-all duration-300">
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                I'm <span className="text-neon-cyan font-semibold">Dark</span>, a passionate reverse engineer 
                and developer with a deep fascination for understanding how things work under the hood. 
                With experience in hacking games and software, I've spent the last 1-2 years diving deep 
                into reverse engineering, constantly learning and pushing the boundaries of what's possible.
              </p>
              
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                My journey spans multiple domains—from low-level programming in Assembly and Binary to 
                high-level development in Python, JavaScript, and C++. I'm a fast learner when it comes 
                to computer languages, always eager to pick up new tools and techniques.
              </p>

              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                Beyond code, I've spent 2 years honing my skills in graphic design using Photoshop and 
                After Effects, creating visual experiences that complement my technical work. I'm online 
                most of the time, always exploring, learning, and building.
              </p>

              <div className="mt-8 pt-8 border-t border-dark-border">
                <p className="text-neon-purple text-sm font-semibold uppercase tracking-wider mb-2">
                  Status
                </p>
                <p className="text-gray-400">
                  <span className="inline-block w-2 h-2 bg-neon-cyan rounded-full mr-2 animate-pulse"></span>
                  Online most of the time • Available for projects
                </p>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}

