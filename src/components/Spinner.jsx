import React from 'react'
import { motion } from 'framer-motion'

/**
 * Loading Spinner Component
 */
const Spinner = () => {
  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      className="w-8 h-8 border-3 border-blue-500 border-t-transparent rounded-full"
    />
  )
}

export default Spinner
