import React, { useState } from 'react'
import { motion } from 'framer-motion'

const CoverLetterDisplay = ({ coverLetter, matchScore, onRefine }) => {
  const [showRefine, setShowRefine] = useState(false)
  const [feedback, setFeedback] = useState('')
  const [isRefining, setIsRefining] = useState(false)

  const handleRefine = async () => {
    if (!feedback.trim()) return

    setIsRefining(true)
    try {
      await onRefine(feedback)
      setFeedback('')
      setShowRefine(false)
    } finally {
      setIsRefining(false)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(coverLetter)
    alert('Cover letter copied to clipboard!')
  }

  const handleDownload = () => {
    const element = document.createElement('a')
    const file = new Blob([coverLetter], { type: 'text/plain' })
    element.href = URL.createObjectURL(file)
    element.download = 'cover-letter.txt'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-4xl mx-auto space-y-4"
    >
      {/* Match Score */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="glass p-4 rounded-lg"
      >
        <div className="flex items-center justify-between">
          <span className="text-lg font-semibold gradient-text">Match Score</span>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 100 }}
            className="text-3xl font-bold text-cyan-400"
          >
            {matchScore.toFixed(1)}%
          </motion.div>
        </div>
        <div className="w-full bg-gray-800 rounded-full h-2 mt-2 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${matchScore}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="h-full bg-gradient-to-r from-cyan-500 to-purple-600"
          />
        </div>
      </motion.div>

      {/* Cover Letter Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="glass p-8 rounded-lg"
      >
        <div className="prose prose-invert max-w-none">
          <div className="whitespace-pre-wrap leading-relaxed text-gray-200">
            {coverLetter}
          </div>
        </div>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="flex gap-4 flex-wrap justify-center"
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleCopy}
          className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg font-semibold hover:shadow-lg transition-all"
        >
          📋 Copy
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleDownload}
          className="px-6 py-2 bg-gradient-to-r from-green-500 to-cyan-600 rounded-lg font-semibold hover:shadow-lg transition-all"
        >
          ⬇️ Download
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowRefine(!showRefine)}
          className="px-6 py-2 bg-gradient-to-r from-pink-500 to-orange-600 rounded-lg font-semibold hover:shadow-lg transition-all"
        >
          ✏️ Refine
        </motion.button>
      </motion.div>

      {/* Refine Section */}
      {showRefine && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="glass p-6 rounded-lg"
        >
          <h4 className="text-lg font-semibold mb-3 gradient-text">Provide Feedback</h4>
          <textarea
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="What would you like to improve? (e.g., Make it more concise, Add more about achievements, etc.)"
            className="w-full h-24 p-4 bg-gray-900 border border-purple-500 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-300 resize-none mb-3"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleRefine}
            disabled={isRefining || !feedback.trim()}
            className="w-full px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50"
          >
            {isRefining ? 'Refining...' : 'Apply Feedback'}
          </motion.button>
        </motion.div>
      )}
    </motion.div>
  )
}

export default CoverLetterDisplay
