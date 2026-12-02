// Exercise 1 (frontend): Food Image Analyzer UI - choose or drop a food photo, preview it, send it to POST /analyze-image and show the analysis
// Start the backend first: week 8/backend/8.4_Generative-AI-and-LLM_part-6 -> python exercise01_8.4.py
import { useState } from 'react'
import axios from 'axios'
import './FoodImageAnalyzer.css'

const API_URL = 'http://localhost:8000'
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp']
const MAX_SIZE = 10_000_000

function getErrorMessage(err) {
  if (!err.response) return 'Cannot reach the server. Is the FastAPI app running on port 8000?'
  const detail = err.response.data?.detail
  return typeof detail === 'string' ? detail : 'Something went wrong. Please try again.'
}

function ImagePicker({ previewUrl, fileName, onFileChosen, disabled }) {
  const [dragging, setDragging] = useState(false)

  const handleDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    if (!disabled && e.dataTransfer.files.length > 0) onFileChosen(e.dataTransfer.files[0])
  }

  return (
    <label
      className={`drop-zone ${dragging ? 'dragging' : ''}`}
      onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
    >
      <input
        type="file"
        accept={ALLOWED_TYPES.join(',')}
        disabled={disabled}
        onChange={(e) => e.target.files.length > 0 && onFileChosen(e.target.files[0])}
      />
      {previewUrl ? (
        <>
          <img src={previewUrl} alt="Selected food" />
          <span className="file-name">{fileName} (click to change)</span>
        </>
      ) : (
        <span className="hint">Click to choose a food photo or nutrition label,<br />or drag and drop it here (JPEG, PNG or WEBP, max 10MB)</span>
      )}
    </label>
  )
}

function AnalysisResult({ loading, analysis }) {
  if (loading) return <p className="placeholder">Analyzing your meal... this can take a few seconds.</p>
  if (!analysis) return <p className="placeholder">The nutritional analysis will appear here.</p>
  return <pre className="analysis">{analysis}</pre>
}

function FoodImageAnalyzer() {
  const [file, setFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState('')
  const [analysis, setAnalysis] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleFileChosen = (chosen) => {
    setAnalysis('')
    if (!ALLOWED_TYPES.includes(chosen.type)) {
      setError('Only JPEG, PNG and WEBP images are allowed.')
      return
    }
    if (chosen.size > MAX_SIZE) {
      setError('File too large. Maximum size is 10MB.')
      return
    }
    setError('')
    if (previewUrl) URL.revokeObjectURL(previewUrl)   // free the old preview
    setFile(chosen)
    setPreviewUrl(URL.createObjectURL(chosen))
  }

  const handleAnalyze = async () => {
    if (!file) {
      setError('Please choose an image first.')
      return
    }
    // The file goes in a multipart form under the name "file", matching UploadFile = File(...) in FastAPI
    const formData = new FormData()
    formData.append('file', file)

    setLoading(true)
    setError('')
    setAnalysis('')
    try {
      const response = await axios.post(`${API_URL}/analyze-image`, formData)
      setAnalysis(response.data.analysis)
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  const handleClear = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setFile(null)
    setPreviewUrl('')
    setAnalysis('')
    setError('')
  }

  return (
    <div className="food-analyzer">
      <h1>Food Image Analyzer</h1>
      <p className="subtitle">Upload a meal photo or a nutrition label to get a nutrition table, health assessment and tips.</p>

      <div className="columns">
        <div className="panel">
          <ImagePicker previewUrl={previewUrl} fileName={file?.name} onFileChosen={handleFileChosen} disabled={loading} />
          {error && <p className="error" role="alert">{error}</p>}
          <div className="buttons">
            <button type="button" onClick={handleAnalyze} disabled={loading || !file}>
              {loading ? 'Analyzing...' : 'Analyze'}
            </button>
            <button type="button" className="secondary" onClick={handleClear} disabled={loading}>
              Clear
            </button>
          </div>
        </div>

        <div className="panel result-panel">
          <h2>Analysis</h2>
          <AnalysisResult loading={loading} analysis={analysis} />
          <small className="note">AI estimates only. Not medical advice.</small>
        </div>
      </div>
    </div>
  )
}

export default FoodImageAnalyzer
