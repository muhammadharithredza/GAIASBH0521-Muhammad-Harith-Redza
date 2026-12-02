// Exercise 3 (Option 2): my own chat frontend for the diabetes RAG chatbot - sends each question to the Exercise 2 FastAPI GET /ask endpoint
// Start the backend first: week 9/backend/9.2_Introduction-to-RAG/exercise02_9.2 -> uvicorn main:app --reload
import { useEffect, useRef, useState } from 'react'
import axios from 'axios'
import './DiabetesChatbot.css'

const API_URL = 'http://localhost:8000'

const SUGGESTIONS = [
  'What is the difference between type 1 and type 2 diabetes?',
  'What medications are used to treat diabetes?',
  'What are the early symptoms of diabetes?',
  'How can I lower my risk of type 2 diabetes?',
]

const WELCOME = {
  id: 0,
  role: 'bot',
  text: "Hi! I answer questions using a diabetes guide (diabetes.pdf). Ask me anything about it, or pick a suggestion below.",
  pages: [],
}

function getErrorMessage(err) {
  if (!err.response) return 'Cannot reach the server. Is the FastAPI app running on port 8000?'
  if (err.response.status === 422) return 'Please type a longer question (at least 3 characters).'
  const detail = err.response.data?.detail
  return typeof detail === 'string' ? detail : 'Something went wrong. Please try again.'
}

function ChatMessage({ message }) {
  return (
    <div className={`message ${message.role}`}>
      <div className="bubble">
        <p>{message.text}</p>
        {message.pages.length > 0 && (
          <span className="sources">Sources: page {message.pages.join(', ')}</span>
        )}
      </div>
    </div>
  )
}

function DiabetesChatbot() {
  const [messages, setMessages] = useState([WELCOME])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const nextId = useRef(1)
  const bottomRef = useRef(null)

  // Scroll to the newest message whenever the list changes or the typing indicator appears
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const addMessage = (role, text, pages = []) => {
    const message = { id: nextId.current, role, text, pages }
    nextId.current += 1
    setMessages((prev) => [...prev, message])
  }

  const sendQuestion = async (question) => {
    const trimmed = question.trim()
    if (!trimmed || loading) return

    addMessage('user', trimmed)
    setInput('')
    setLoading(true)
    try {
      const response = await axios.get(`${API_URL}/ask`, { params: { question: trimmed } })
      addMessage('bot', response.data.answer, response.data.pages)
    } catch (err) {
      addMessage('error', getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    sendQuestion(input)
  }

  const handleClear = () => {
    setMessages([WELCOME])
    setInput('')
  }

  return (
    <div className="chatbot">
      <header>
        <div>
          <h1>Diabetes Assistant</h1>
          <span>RAG chatbot: MongoDB Atlas + Gemini</span>
        </div>
        <button type="button" className="clear" onClick={handleClear} disabled={loading}>
          New chat
        </button>
      </header>

      <div className="messages">
        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} />
        ))}
        {loading && (
          <div className="message bot">
            <div className="bubble typing">
              <span></span><span></span><span></span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {messages.length === 1 && (
        <div className="suggestions">
          {SUGGESTIONS.map((suggestion) => (
            <button key={suggestion} type="button" onClick={() => sendQuestion(suggestion)} disabled={loading}>
              {suggestion}
            </button>
          ))}
        </div>
      )}

      <form className="composer" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Ask a question about diabetes..."
          value={input}
          maxLength={500}
          onChange={(e) => setInput(e.target.value)}
          disabled={loading}
        />
        <button type="submit" disabled={loading || !input.trim()}>
          Send
        </button>
      </form>
      <small className="disclaimer">Answers come only from the document and are not medical advice.</small>
    </div>
  )
}

export default DiabetesChatbot
