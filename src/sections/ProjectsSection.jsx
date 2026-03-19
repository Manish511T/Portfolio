import React from 'react'
import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'
import { projectsData } from '../utils/data'
import { staggerContainer, staggerItem } from '../utils/animations'
import Button from '../components/Button'

/**
 * Projects Section with dynamic project cards
 */
const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20 px-4 bg-gray-50 dark:bg-slate-800/50">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="Featured Projects"
          subtitle="Showcasing my best work and creative solutions"
        />

        {/* Projects Grid */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8 mt-12"
        >
          {projectsData.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </motion.div>

        {/* View More Button */}
        <motion.div
          variants={staggerItem}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex justify-center mt-12"
        >
          <Button
            onClick={() => window.open('https://github.com/Manish511T', '_blank')}
            className="flex items-center gap-2"
          >
            View All Projects on GitHub →
          </Button>
        </motion.div>

        {/* Project Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 pt-12 border-t border-gray-200 dark:border-gray-700"
        >
          {[
            { number: '20+', label: 'Projects' },
            { number: '50+', label: 'Technologies' },
            { number: '100%', label: 'Responsive' },
            { number: '99.9%', label: 'Performance Score' }
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="text-center"
            >
              <p className="text-3xl font-bold text-gradient">{stat.number}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default ProjectsSection
