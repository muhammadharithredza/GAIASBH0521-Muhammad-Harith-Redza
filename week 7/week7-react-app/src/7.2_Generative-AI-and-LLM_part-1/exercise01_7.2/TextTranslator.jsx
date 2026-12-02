// Exercise 1 (frontend): Text Translator UI - pick two languages, type text, and call the FastAPI POST /translate endpoint with axios
// Start the backend first: week 7/backend/7.2_Generative-AI-and-LLM_part-1/exercise01_7.2 -> uvicorn main:app --reload
import { useState } from 'react'
import axios from 'axios'
import './TextTranslator.css'

const API_URL = 'http://localhost:8000'

const LANGUAGES = [
  'English', 'Malay', 'Chinese', 'Tamil', 'German', 'French',
  'Spanish', 'Italian', 'Portuguese', 'Japanese', 'Korean', 'Arabic',
]

// FastAPI sends `detail` as a string for our own errors and as a list for validation (422) errors
function getErrorMessage(err) {
  if (!err.response) return 'Cannot reach the server. Is uvicorn running on port 8000?'
  const detail = err.response.data?.detail
  if (typeof detail === 'string') return detail
  if (Array.isArray(detail)) return 'Please check your input and try again.'
  return 'Something went wrong. Please try again.'
}

function LanguageSelect({ id, label, value, onChange }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
        {LANGUAGES.map((lang) => (
          <option key={lang} value={lang}>{lang}</option>
        ))}
      </select>
    </div>
  )
}

function TextTranslator() {
  const [inputLanguage, setInputLanguage] = useState('English')
  const [outputLanguage, setOutputLanguage] = useState('German')
  const [inputText, setInputText] = useState('')
  const [translatedText, setTranslatedText] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleTranslate = async () => {
    if (!inputText.trim()) {
      setError('Please enter some text to translate.')
      return
    }
    if (inputLanguage === outputLanguage) {
      setError('Choose two different languages.')
      return
    }

    setLoading(true)
    setError('')
    setTranslatedText('')
    try {
      const response = await axios.post(`${API_URL}/translate`, {
        input_language: inputLanguage,
        output_language: outputLanguage,
        text_input: inputText,
      })
      setTranslatedText(response.data.translated_text)
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  // Swap the languages and move the translation into the input box
  const handleSwap = () => {
    setInputLanguage(outputLanguage)
    setOutputLanguage(inputLanguage)
    if (translatedText) {
      setInputText(translatedText)
      setTranslatedText('')
    }
  }

  return (
    <div className="translator">
      <h1>Text Translator</h1>

      <div className="grid">
        <LanguageSelect id="input-language" label="Input Language" value={inputLanguage} onChange={setInputLanguage} />
        <LanguageSelect id="output-language" label="Output Language" value={outputLanguage} onChange={setOutputLanguage} />

        <div className="field">
          <label htmlFor="input-text">Enter text to translate</label>
          <textarea
            id="input-text"
            rows={8}
            maxLength={2000}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />
          <small>{inputText.length}/2000</small>
        </div>

        <div className="field">
          <label htmlFor="output-text">Translation</label>
          <textarea id="output-text" rows={8} value={translatedText} readOnly />
        </div>
      </div>

      {error && <p className="error" role="alert">{error}</p>}

      <div className="actions">
        <button type="button" className="secondary" onClick={handleSwap} disabled={loading}>
          Swap
        </button>
        <button type="button" onClick={handleTranslate} disabled={loading}>
          {loading ? 'Translating...' : 'Translate'}
        </button>
      </div>
    </div>
  )
}

export default TextTranslator
