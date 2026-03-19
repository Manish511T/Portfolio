import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle } from 'lucide-react'

/**
 * Experience Timeline Item Component
 * @param {object} item - Experience data
 * @param {number} index - Index for staggered animation
 * @param {boolean} isLeft - Position on timeline
 */
const TimelineItem = ({ item, index, isLeft }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.2, duration: 0.6 }}
      className={`flex gap-4 md:gap-10 items-start ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}
    >
      {/* Timeline Content */}
      <div className={`flex-1 ${isLeft ? 'md:text-right' : 'md:text-left'}`}>
        <motion.div
          whileHover={{ x: isLeft ? -10 : 10 }}
          className="glass-effect p-6 rounded-xl"
        >
          <div className="flex items-center gap-2 mb-2 justify-start md:justify-start">
            <CheckCircle size={20} className="text-blue-500 flex-shrink-0" />
            <p className="text-sm font-semibold text-blue-500 uppercase tracking-wider">
              {item.year}
            </p>
          </div>
          
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
            {item.position}
          </h3>
          
          <p className="text-purple-500 dark:text-purple-400 font-medium mb-2">
            {item.company}
          </p>
          
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            {item.description}
          </p>
        </motion.div>
      </div>

      {/* Timeline Dot */}
      <div className="hidden md:flex flex-col items-center">
        <motion.div
          animate={{ scale: [1, 1.5, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-4 h-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex-shrink-0"
        />
      </div>
    </motion.div>
  )
}

export default TimelineItem
