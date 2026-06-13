import React, { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { api } from '../utils/api'

const CVUploadForm = ({ onCVLoaded }) => {
  const [cvText, setCVText] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const fileInputRef = useRef(null)

  const handleFileUpload = async (event) => {
    const file = event.target.files[0]
    if (!file) return

    setIsLoading(true)
    setError('')

    try {
      const response = await api.uploadCV(file)
      setCVText(response.data.cv_text)
      onCVLoaded(response.data.cv_text)
    } catch (err) {
      setError(err.response?.data?.detail || 'Error uploading CV. Please try again.')
      console.error('Upload error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleTextChange = (e) => {
    setCVText(e.target.value)
  }

  const handleSubmit = () => {
    if (cvText.trim()) {
      onCVLoaded(cvText)
    } else {
      setError('Please enter or upload your CV')
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-2xl mx-auto space-y-4"
    >
      <div className="glass p-6 rounded-lg">
        <h3 className="text-xl font-semibold mb-4 gradient-text">Your CV</h3>

        {/* File Upload */}
        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">Upload CV (TXT format)</label>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept=".txt"
            className="hidden"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => fileInputRef.current?.click()}
            disabled={isLoading}
            className="w-full px-4 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50"
          >
            {isLoading ? 'Uploading...' : 'Choose File'}
          </motion.button>
        </div>

        {/* Or paste text */}
        <div className="relative mb-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-purple-400 opacity-30"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-gradient-to-b from-blue-900 to-purple-900">Or paste your CV below</span>
          </div>
        </div>

        <textarea
          value={cvText}
          onChange={handleTextChange}
          placeholder="Paste your CV text here..."
          className="w-full h-48 p-4 bg-gray-900 border border-purple-500 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-300 resize-none"
        />

        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-3 p-3 bg-red-500 bg-opacity-20 border border-red-500 rounded text-red-300 text-sm"
          >
            {error}
          </motion.div>
        )}

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSubmit}
          disabled={!cvText.trim()}
          className="w-full mt-4 px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50"
        >
          Proceed with CV
        </motion.button>
      </div>
    </motion.div>
  )
}

export default CVUploadForm
