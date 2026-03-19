import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { fadeInLeft, fadeInRight } from "../utils/animations";

/**
 * About Me Section
 */
const AboutSection = () => {
  const stats = [
    { number: "3rd", label: "Year BCA Student" },
    { number: "15+", label: "Academic Projects" },
    { number: "3+", label: "freelance projects" },
    { number: "100%", label: "Learning Dedication" },
  ];

  return (
    <section id="about" className="py-20 px-4 bg-gray-50 dark:bg-slate-800/50">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="About Me"
          subtitle="Get to know more about my journey and expertise"
        />

        <div className="grid md:grid-cols-2 gap-12 items-center mt-12">
          {/* Left Side - Image/Illustration */}
          <motion.div
            variants={fadeInLeft}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 p-1 flex items-center justify-center overflow-hidden">
              {/* Profile Image */}
              <img
                src="/profile_img1.png"
                alt="Manish Thakur - MERN Stack Developer"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>

            {/* Floating Cards */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-5 -right-5 px-4 py-2 rounded-lg 
             bg-white/70 dark:bg-white/10 backdrop-blur-md 
             border border-black/5 dark:border-white/10 shadow-sm"
            >
              <p className="text-xs font-medium text-gray-900 dark:text-white">
                MERN Developer
              </p>
              <p className="text-[11px] text-gray-600 dark:text-gray-400">
                Building scalable apps
              </p>
            </motion.div>
          </motion.div>

          {/* Right Side - Content */}
          <motion.div
            variants={fadeInRight}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mb-6">
              I'm a final-year BCA student and a builder at heart, focused on
              full-stack web development with the MERN stack.
            </p>

            <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mb-6">
              I love creating interactive, high-performance applications that
              combine clean backend architecture with engaging frontend
              experiences. My toolkit includes React, Node.js, Express, MongoDB,
              and Tailwind CSS — but my real strength lies in problem-solving
              and turning ideas into working products.
            </p>

            <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mb-8">
              From academic projects to self-initiated builds and open-source
              contributions, I’m constantly learning, experimenting, and
              improving. I enjoy working on challenging problems and
              collaborating with people who push me to grow.
            </p>
            <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mb-8">
              I'm currently seeking opportunities to build impactful products,
              gain industry experience, and evolve as a developer.
            </p>

            {/* Stats - Grid */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-effect p-4 rounded-lg text-center"
                >
                  <p className="text-3xl font-bold text-gradient">
                    {stat.number}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
