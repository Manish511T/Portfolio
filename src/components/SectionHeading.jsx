import React from 'react'
import { motion } from 'framer-motion'

/**
 * Section Heading Component with gradient text
 * @param {string} title - Main heading text
 * @param {string} subtitle - Optional subtitle text
 * @param {object} animation - Framer Motion animation variant
 */
const SectionHeading = ({ 
  title, 
  subtitle = '', 
  animation = {} 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center mb-12"
    >
      <h2 className="text-4xl md:text-5xl font-bold mb-4">
        <span className="text-gradient">{title}</span>
      </h2>
      {subtitle && (
        <p className="text-lg text-gray-600 dark:text-gray-400">
          {subtitle}
        </p>
      )}
      {/* Decorative Line */}
      <motion.div
        animate={{ width: [0, 100, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="h-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mt-6 mx-auto"
        style={{ width: '100px' }}
      />
    </motion.div>
  )
}

export default SectionHeading
