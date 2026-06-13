import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const apiClient = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const api = {
  // Health check
  healthCheck: () => apiClient.get('/health'),

  // Analyze CV and job description
  analyzeCVAndJob: (cvText, jobDescription) =>
    apiClient.post('/api/analyze', {
      cv_text: cvText,
      job_description: jobDescription,
    }),

  // Generate cover letter
  generateCoverLetter: (cvText, jobDescription, companyName = null, jobTitle = null) =>
    apiClient.post('/api/generate', {
      cv_text: cvText,
      job_description: jobDescription,
      company_name: companyName,
      job_title: jobTitle,
    }),

  // Refine cover letter
  refineCoverLetter: (coverLetter, feedback) =>
    apiClient.post('/api/refine', {
      cover_letter: coverLetter,
      feedback: feedback,
    }),

  // Upload CV file
  uploadCV: (file) => {
    const formData = new FormData()
    formData.append('file', file)
    return apiClient.post('/api/upload-cv', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
  },
}

export default apiClient
