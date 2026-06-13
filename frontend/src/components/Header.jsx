import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const Header = () => {
  const words = ['Cover Letter', 'Generator', 'Agent']
  const [displayedWords, setDisplayedWords] = useState([])

  useEffect(() => {
    setDisplayedWords([])
    const timeouts = []
    let delay = 0
    words.forEach((word) => {
      const timer = setTimeout(() => {
        setDisplayedWords((prev) => [...prev, word])
      }, delay)
      timeouts.push(timer)
      delay += 300
    })
    return () => {
      timeouts.forEach(clearTimeout)
    }
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="text-center space-y-4 py-12"
    >
      <motion.h1 className="text-5xl md:text-7xl font-bold tracking-tight">
        <span className="inline-flex flex-wrap justify-center gap-x-4 md:gap-x-6 mb-2">
          {displayedWords.map((word, idx) => (
            <motion.span
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="gradient-text"
            >
              {word}
            </motion.span>
          ))}
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
      >
        Paste a job description → AI reads your CV → writes a personalized cover letter in seconds
      </motion.p>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="flex justify-center gap-4 flex-wrap pt-4"
      >
        <div className="px-4 py-2 glass rounded-full text-sm">
          🚀 Powered by AI
        </div>
        <div className="px-4 py-2 glass rounded-full text-sm">
          ⚡ Instant Generation
        </div>
        <div className="px-4 py-2 glass rounded-full text-sm">
          ✨ Personalized
        </div>
      </motion.div>
    </motion.div>
  )
}

export default Header
