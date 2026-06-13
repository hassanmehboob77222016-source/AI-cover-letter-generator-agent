import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Grid Background */}
      <div className="grid-bg"></div>

      {/* Animated Glowing Orbs */}
      <motion.div
        className="absolute w-96 h-96 rounded-full glow-orb"
        style={{
          background: 'radial-gradient(circle, rgba(147, 112, 219, 0.3), transparent)',
          top: '-10%',
          right: '-5%',
        }}
        animate={{
          x: [0, 50, 0],
          y: [0, -50, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="absolute w-80 h-80 rounded-full glow-orb"
        style={{
          background: 'radial-gradient(circle, rgba(0, 212, 255, 0.2), transparent)',
          bottom: '-5%',
          left: '-10%',
        }}
        animate={{
          x: [0, -50, 0],
          y: [0, 50, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="absolute w-72 h-72 rounded-full glow-orb"
        style={{
          background: 'radial-gradient(circle, rgba(255, 0, 110, 0.15), transparent)',
          top: '50%',
          right: '10%',
        }}
        animate={{
          x: [0, -30, 0],
          y: [0, 40, 0],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </div>
  )
}

export default AnimatedBackground
