import React from 'react'
import { motion } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'
import { hoverScale } from '../utils/animations'

/**
 * Project Card Component with GitHub and Live Links
 * @param {object} project - Project data
 * @param {number} index - Index for staggered animation
 */
const ProjectCard = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="group glass-effect p-6 rounded-xl overflow-hidden cursor-pointer card-hover"
    >
      {/* Project Image/Icon */}
      <motion.div
        className="mb-4 text-6xl text-center bg-gradient-to-br from-blue-400 to-purple-500 bg-clip-text text-transparent"
        whileHover={{ scale: 1.2, rotate: 5 }}
      >
        {project.image}
      </motion.div>

      {/* Project Title */}
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
        {project.title}
      </h3>

      {/* Project Description */}
      <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
        {project.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {project.tags.map((tag, idx) => (
          <span
            key={idx}
            className="text-xs bg-blue-500/20 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="flex gap-3 pt-4 border-t border-white/10">
        <motion.a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          {...hoverScale}
          className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors flex-1 justify-center"
        >
          <Github size={18} />
          <span className="text-sm font-medium">Code</span>
        </motion.a>
        <motion.a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          {...hoverScale}
          className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-purple-500 dark:hover:text-purple-400 transition-colors flex-1 justify-center"
        >
          <ExternalLink size={18} />
          <span className="text-sm font-medium">Live</span>
        </motion.a>
      </div>
    </motion.div>
  )
}

export default ProjectCard
