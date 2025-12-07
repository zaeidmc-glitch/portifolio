'use client'

import AnimatedSection from './AnimatedSection'
import ProjectCard from './ProjectCard'

const projects = [
  {
    title: 'Project One',
    description: 'A reverse engineering project demonstrating deep analysis and understanding of software internals. This project showcases advanced techniques in binary analysis and code manipulation.',
    tags: ['Reverse Engineering', 'C++', 'Binary Analysis'],
    image: undefined, // Placeholder - add image path later
  },
  {
    title: 'Project Two',
    description: 'Game hacking tool with custom injection methods and memory manipulation. Built with low-level programming techniques for maximum efficiency.',
    tags: ['Game Hacking', 'Assembly', 'C++'],
    image: undefined,
  },
  {
    title: 'Project Three',
    description: 'Graphic design portfolio showcasing motion graphics and visual effects created with After Effects. Combines technical skills with creative vision.',
    tags: ['After Effects', 'Design', 'Motion Graphics'],
    image: undefined,
  },
  {
    title: 'Project Four',
    description: 'Software analysis tool built with Python for automated reverse engineering workflows. Streamlines the process of binary analysis and pattern recognition.',
    tags: ['Python', 'Automation', 'Reverse Engineering'],
    image: undefined,
  },
]

export default function Projects() {
  return (
    <section id="work" className="section-padding bg-dark-surface/50">
      <div className="container mx-auto max-w-6xl">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-gradient">My Work</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-neon-cyan to-neon-purple mx-auto"></div>
            <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
              A collection of projects spanning reverse engineering, hacking, development, and design.
              Click on any project to learn more.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              title={project.title}
              description={project.description}
              image={project.image}
              tags={project.tags}
              delay={index * 0.1}
            />
          ))}
        </div>

        <AnimatedSection delay={0.4}>
          <div className="mt-12 text-center">
            <p className="text-gray-400 mb-4">
              More projects coming soon. Check back regularly for updates.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}

