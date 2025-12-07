'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

interface ImageHolderProps {
  src?: string
  alt: string
  className?: string
  placeholder?: boolean
}

export default function ImageHolder({ 
  src, 
  alt, 
  className = '', 
  placeholder = false 
}: ImageHolderProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
      className={`relative overflow-hidden rounded-lg border border-dark-border border-glow ${className}`}
    >
      {src && !placeholder ? (
        <Image
          src={src}
          alt={alt}
          width={600}
          height={400}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-64 bg-dark-surface flex items-center justify-center">
          <div className="text-center">
            <div className="text-neon-cyan text-4xl mb-2">📷</div>
            <p className="text-gray-400 text-sm">Image Placeholder</p>
            <p className="text-gray-500 text-xs mt-1">Upload your image here</p>
          </div>
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
    </motion.div>
  )
}

