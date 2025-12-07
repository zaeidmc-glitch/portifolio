'use client'

import { motion } from 'framer-motion'
import ImageHolder from './ImageHolder'

interface ProjectCardProps {
  title: string
  description: string
  image?: string
  tags?: string[]
  link?: string
  delay?: number
}

export default function ProjectCard({ 
  title, 
  description, 
  image, 
  tags = [], 
  link,
  delay = 0 
}: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -5 }}
      className="group"
    >
      <div className="bg-dark-surface border border-dark-border rounded-lg overflow-hidden hover:border-neon-cyan transition-all duration-300 hover:shadow-lg hover:shadow-neon-cyan/20">
        <ImageHolder 
          src={image} 
          alt={title}
          placeholder={!image}
          className="h-48"
        />
        <div className="p-6">
          <h3 className="text-xl font-semibold mb-2 text-neon-cyan group-hover:glow-text transition-all">
            {title}
          </h3>
          <p className="text-gray-400 mb-4 text-sm leading-relaxed">
            {description}
          </p>
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1 text-xs bg-dark-bg border border-neon-cyan/30 text-neon-cyan rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
          {link && (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-neon-cyan hover:text-neon-cyan/80 text-sm font-medium transition-colors"
            >
              View Project
              <svg
                className="w-4 h-4 ml-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
          )}
        </div>
      </div>
    </motion.div>
  )
}

