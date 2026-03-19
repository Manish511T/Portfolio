import React from 'react'
import { motion } from 'framer-motion'

/**
 * Floating Background Elements Component
 */
const FloatingElements = () => {
  const elements = Array.from({ length: 5 }, (_, i) => i)

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {elements.map((el) => (
        <motion.div
          key={el}
          className="absolute w-72 h-72 rounded-full opacity-20"
          style={{
            background: `linear-gradient(135deg, ${
              el % 2 === 0
                ? 'rgba(59, 130, 246, 0.3)'
                : 'rgba(139, 92, 246, 0.3)'
            })`,
            filter: 'blur(40px)',
            top: `${el * 15}%`,
            left: `${el * 20}%`,
          }}
          animate={{
            x: [0, 100, 0],
            y: [0, 100, 0],
          }}
          transition={{
            duration: 20 + el * 5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}

export default FloatingElements
