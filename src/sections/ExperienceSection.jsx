import React from 'react'
import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import TimelineItem from '../components/TimelineItem'
import { experienceData } from '../utils/data'

/**
 * Experience Section with timeline
 */
const ExperienceSection = () => {
  return (
    <section id="experience" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          title="Experience"
          subtitle="My professional journey and key achievements"
        />

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 space-y-12"
        >
          {/* Vertical Line */}
          <div className="hidden md:block absolute left-1/2 top-0 w-1 h-full bg-gradient-to-b from-blue-500 to-purple-600 transform -translate-x-1/2" style={{ height: 'auto' }} />

          {experienceData.map((item, index) => (
            <TimelineItem
              key={index}
              item={item}
              index={index}
              isLeft={index % 2 === 0}
            />
          ))}
        </motion.div>

        {/* Timeline Decorative Elements */}
        <motion.div
          animate={{
            y: [0, 20, 0],
          }}
          transition={{ duration: 3, repeat: Infinity }}
          className="mt-16 text-center"
        >
          <div className="inline-block glass-effect p-6 rounded-xl">
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Currently open to exciting new opportunities
            </p>
            <p className="text-lg font-semibold text-gradient mt-2">
              Let's work together →
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ExperienceSection
