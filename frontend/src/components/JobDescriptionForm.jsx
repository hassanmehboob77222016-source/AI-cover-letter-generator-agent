import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { api } from '../utils/api'

const JobDescriptionForm = ({ onSubmit, isLoading }) => {
  const [jobDescription, setJobDescription] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [jobTitle, setJobTitle] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async () => {
    if (!jobDescription.trim()) {
      setError('Please enter a job description')
      return
    }

    setError('')
    onSubmit({
      jobDescription,
      companyName,
      jobTitle,
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-2xl mx-auto space-y-4"
    >
      <div className="glass p-6 rounded-lg">
        <h3 className="text-xl font-semibold mb-4 gradient-text">Job Details</h3>

        {/* Company Name */}
        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">Company Name (Optional)</label>
          <input
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="e.g., Google, Microsoft..."
            className="w-full px-4 py-2 bg-gray-900 border border-purple-500 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-300"
          />
        </div>

        {/* Job Title */}
        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">Job Title (Optional)</label>
          <input
            type="text"
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
            placeholder="e.g., Senior Software Engineer..."
            className="w-full px-4 py-2 bg-gray-900 border border-purple-500 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-300"
          />
        </div>

        {/* Job Description */}
        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">Job Description *</label>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the complete job description here..."
            className="w-full h-56 p-4 bg-gray-900 border border-purple-500 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-300 resize-none"
          />
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-3 bg-red-500 bg-opacity-20 border border-red-500 rounded text-red-300 text-sm mb-4"
          >
            {error}
          </motion.div>
        )}

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSubmit}
          disabled={isLoading || !jobDescription.trim()}
          className="w-full px-4 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50"
        >
          {isLoading ? (
            <span className="flex items-center justify-center">
              <span className="spinner mr-2">⏳</span>
              Generating Cover Letter...
            </span>
          ) : (
            'Generate Cover Letter'
          )}
        </motion.button>
      </div>
    </motion.div>
  )
}

export default JobDescriptionForm
