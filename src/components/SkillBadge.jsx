import React from 'react'
import { motion } from 'framer-motion'

/**
 * Skill Badge Component
 * @param {string} skill - Skill name
 * @param {number} index - Index for staggered animation
 */
const SkillBadge = ({ skill, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ scale: 1.1, y: -5 }}
      className="group relative"
    >
      <div className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 dark:border-purple-500/30 text-gray-800 dark:text-white font-medium text-sm cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20">
        {skill}
      </div>
      
      {/* Glow Effect */}
      <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 opacity-0 group-hover:opacity-20 blur-lg transition-opacity duration-300 -z-10" />
    </motion.div>
  )
}

export default SkillBadge
