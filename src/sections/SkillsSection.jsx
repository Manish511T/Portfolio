import React from 'react'
import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import SkillBadge from '../components/SkillBadge'
import { skillsData } from '../utils/data'
import { staggerContainer } from '../utils/animations'

/**
 * Skills Section with categorized skills
 */
const SkillsSection = () => {
  return (
    <section id="skills" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="Skills & Expertise"
          subtitle="Technologies and tools I work with"
        />

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-12 mt-12"
        >
          {skillsData.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="glass-effect p-8 rounded-xl"
            >
              {/* Category Title */}
              <h3 className="text-xl font-bold text-gradient mb-6">
                {category.category}
              </h3>

              {/* Skills Grid */}
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIdx) => (
                  <SkillBadge key={skillIdx} skill={skill} index={skillIdx} />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Skills Visualization */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="grid md:grid-cols-3 gap-6 mt-16"
        >
          {[
            { title: 'Frontend Development', level: 95, color: 'from-blue-500 to-blue-600' },
            { title: 'UI/UX Design', level: 88, color: 'from-purple-500 to-purple-600' },
            { title: 'Performance Optimization', level: 92, color: 'from-pink-500 to-pink-600' }
          ].map((skill, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-effect p-6 rounded-xl"
            >
              <p className="font-semibold text-gray-900 dark:text-white mb-4">
                {skill.title}
              </p>
              
              {/* Progress Bar */}
              <div className="w-full h-2 bg-gray-300 dark:bg-gray-600 rounded-full overflow-hidden">
                <motion.div
                  className={`h-full bg-gradient-to-r ${skill.color}`}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 }}
                />
              </div>
              
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                {skill.level}% Proficiency
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default SkillsSection
