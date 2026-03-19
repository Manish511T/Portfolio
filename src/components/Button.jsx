import React from 'react'
import { motion } from 'framer-motion'
import { hoverScale } from '../utils/animations'

/**
 * Reusable Button Component with gradient background
 * @param {string} children - Button text
 * @param {string} className - Additional CSS classes
 * @param {function} onClick - Click handler
 * @param {string} variant - 'primary' | 'secondary' | 'outline'
 */
const Button = ({ 
  children, 
  className = '', 
  onClick, 
  variant = 'primary',
  ...props 
}) => {
  const variants = {
    primary: 'bg-gradient-to-r from-blue-500 to-purple-600 text-white',
    secondary: 'bg-gray-700 text-white hover:bg-gray-800',
    outline: 'border-2 border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white'
  }

  return (
    <motion.button
      {...hoverScale}
      onClick={onClick}
      className={`
        font-semibold py-3 px-8 rounded-lg transition-all duration-300
        ${variants[variant]}
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.button>
  )
}

export default Button
