import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const RevealText = ({ text, delay = 0 }) => {
  const words = text.split(' ')

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      transition={{
        staggerChildren: 0.05,
        delayChildren: delay,
      }}
      className="flex flex-wrap gap-2"
    >
      {words.map((word, idx) => (
        <motion.span
          key={idx}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: {
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.5,
                ease: 'easeOut',
              },
            },
          }}
          className="word-reveal"
        >
          {word}
        </motion.span>
      ))}
    </motion.div>
  )
}

export default RevealText
