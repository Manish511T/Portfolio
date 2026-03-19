import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Download } from 'lucide-react'
import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa'
import Button from '../components/Button'
import { fadeInUp, staggerContainer, staggerItem } from '../utils/animations'
import {RESUME_URL} from "../utils/constant" 




const HeroSection = () => {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center pt-20 px-4 relative overflow-hidden"
    >
      {/* Gradient Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
      </div>

      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="max-w-4xl mx-auto text-center"
      >
        {/* Name */}
        <motion.div variants={staggerItem}>
          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            <span className="text-gradient">Manish</span>
            <span className="text-gray-900 dark:text-white"> Thakur</span>
          </h1>
        </motion.div>

        {/* Tagline with animated text */}
        <motion.div variants={staggerItem}>
          <div className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-6">
            <span className="block mb-2">MERN Stack Developer & Full Stack Engineer</span>
            <motion.span
              className="text-gradient font-semibold"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Building beautiful, performant web experiences
            </motion.span>
          </div>
        </motion.div>

        {/* Description */}
        <motion.p variants={staggerItem} className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg mb-8">
          I create stunning, interactive web applications with modern technologies.
          Specializing in React, animations, and delivering exceptional user experiences.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={staggerItem}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
        >
          <motion.a href="#projects" whileHover={{ scale: 1.05 }}>
            <Button className="flex items-center gap-2 justify-center w-full sm:w-auto">
              View My Work
              <ArrowRight size={20} />
            </Button>
          </motion.a>
          <motion.a
            href={RESUME_URL}
            download
            whileHover={{ scale: 1.05 }}
          >
            <Button variant="outline" className="flex items-center gap-2 justify-center w-full sm:w-auto">
              <Download size={20} />
              Download Resume
            </Button>
          </motion.a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          variants={staggerItem}
          className="flex gap-6 justify-center"
        >
          {[
            { name: 'GitHub', icon: FaGithub, url: 'https://github.com/Manish511T', hoverColor: 'hover:text-gray-900 dark:hover:text-white' },
            { name: 'LinkedIn', icon: FaLinkedin, url: 'https://www.linkedin.com/in/manish-kumar-thakur-554036278/', hoverColor: 'hover:text-blue-600 dark:hover:text-blue-400' },
            { name: 'Instagram', icon: FaInstagram, url: 'https://www.instagram.com/thakur_manish511/', hoverColor: 'hover:text-pink-500 dark:hover:text-pink-400' }
          ].map((social) => {
            const Icon = social.icon
            return (
              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5, scale: 1.1 }}
                className={`w-12 h-12 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-gray-700 dark:text-white ${social.hoverColor} transition-colors`}
                title={social.name}
              >
                <Icon size={20} />
              </motion.a>
            )
          })}
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mt-16 flex justify-center"
        >
          <div className="text-gray-600 dark:text-gray-400 text-sm">
            ↓ Scroll to explore
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default HeroSection
