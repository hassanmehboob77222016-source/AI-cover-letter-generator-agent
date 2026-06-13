import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Header from './components/Header'
import AnimatedBackground from './components/AnimatedBackground'
import CVUploadForm from './components/CVUploadForm'
import JobDescriptionForm from './components/JobDescriptionForm'
import CoverLetterDisplay from './components/CoverLetterDisplay'
import { api } from './utils/api'
import './index.css'

function App() {
  const [step, setStep] = useState('welcome') // welcome, cv, job, result
  const [cvText, setCVText] = useState('')
  const [coverLetter, setCoverLetter] = useState('')
  const [matchScore, setMatchScore] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleCVLoaded = (cv) => {
    setCVText(cv)
    setStep('job')
    setError('')
  }

  const handleJobSubmit = async (jobData) => {
    if (!cvText.trim() || !jobData.jobDescription.trim()) {
      setError('Please provide both CV and job description')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      const response = await api.generateCoverLetter(
        cvText,
        jobData.jobDescription,
        jobData.companyName || null,
        jobData.jobTitle || null
      )

      setCoverLetter(response.data.cover_letter)
      setMatchScore(response.data.match_score)
      setStep('result')
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        'Error generating cover letter. Please try again.'
      )
      console.error('Generation error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleRefine = async (feedback) => {
    setIsLoading(true)
    try {
      const response = await api.refineCoverLetter(coverLetter, feedback)
      setCoverLetter(response.data.cover_letter)
    } catch (err) {
      setError('Error refining cover letter. Please try again.')
      console.error('Refinement error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const resetApp = () => {
    setStep('welcome')
    setCVText('')
    setCoverLetter('')
    setMatchScore(0)
    setError('')
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      <AnimatedBackground />

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation */}
        <motion.nav
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex justify-between items-center py-6 border-b border-purple-500 border-opacity-20"
        >
          <motion.div
            whileHover={{ scale: 1.1 }}
            onClick={resetApp}
            className="cursor-pointer text-2xl font-bold gradient-text"
          >
            ✨ CoverLetter AI
          </motion.div>
          <div className="text-sm text-gray-400">
            Step {step === 'welcome' ? 1 : step === 'cv' ? 1 : step === 'job' ? 2 : 3} of 3
          </div>
        </motion.nav>

        {/* Content Area */}
        <motion.div className="py-12">
          <AnimatePresence mode="wait">
            {step === 'welcome' && (
              <motion.div
                key="welcome"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <Header />
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 2 }}
                  className="flex justify-center mt-16"
                >
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setStep('cv')}
                    className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg font-bold text-lg hover:shadow-2xl transition-all"
                  >
                    Get Started 🚀
                  </motion.button>
                </motion.div>
              </motion.div>
            )}

            {step === 'cv' && (
              <motion.div
                key="cv"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <CVUploadForm onCVLoaded={handleCVLoaded} />
              </motion.div>
            )}

            {step === 'job' && (
              <motion.div
                key="job"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <JobDescriptionForm onSubmit={handleJobSubmit} isLoading={isLoading} />
              </motion.div>
            )}

            {step === 'result' && (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <CoverLetterDisplay
                  coverLetter={coverLetter}
                  matchScore={matchScore}
                  onRefine={handleRefine}
                />
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="flex justify-center gap-4 mt-8"
                >
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setStep('job')}
                    className="px-6 py-2 glass rounded-lg font-semibold hover:bg-opacity-20 transition-all"
                  >
                    ← Back
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={resetApp}
                    className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg font-semibold hover:shadow-lg transition-all"
                  >
                    Create New →
                  </motion.button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Error Display */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="fixed bottom-6 right-6 max-w-md p-4 glass rounded-lg border border-red-500 text-red-300"
            >
              {error}
              <button
                onClick={() => setError('')}
                className="float-right text-red-300 hover:text-red-100"
              >
                ✕
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-20 py-8 border-t border-purple-500 border-opacity-20 text-center text-gray-400 text-sm"
        >
          <p>
            Built with ❤️ using FastAPI, LangChain, LangGraph, and Groq AI | v1.0.0
          </p>
        </motion.footer>
      </div>
    </div>
  )
}

export default App
