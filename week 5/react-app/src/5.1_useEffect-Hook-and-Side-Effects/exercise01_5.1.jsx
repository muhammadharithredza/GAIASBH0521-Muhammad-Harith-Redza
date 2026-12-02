// Exercise 1: Live Chat Simulator - auto messages every few seconds, interval cleanup on unmount, online/offline status, scroll to bottom, typing indicator with cleanup
import { useState, useEffect, useRef } from 'react'

const botNames = ['Aisyah', 'Daniel', 'Mei Ling', 'Arjun']
const botLines = [
  'Hello everyone!',
  'Has anyone finished the useEffect exercise?',
  'Remember to clean up your intervals.',
  'Lunch at 1pm?',
  'The API is working now.',
  'Nice work on the demo!',
]

function ChatSimulator() {
  const [messages, setMessages] = useState([])
  const [typingUser, setTypingUser] = useState(null)
  const [isOnline, setIsOnline] = useState(navigator.onLine)
  const [input, setInput] = useState('')
  const chatEndRef = useRef(null) // points at an empty div at the bottom of the chat

  // Online / offline status
  useEffect(() => {
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  // Auto-generate messages every 3 seconds while online
  useEffect(() => {
    if (!isOnline) return // no new messages while offline

    let typingTimeout // stores the typing timeout so it can be cleared

    const interval = setInterval(() => {
      const name = botNames[Math.floor(Math.random() * botNames.length)]
      const text = botLines[Math.floor(Math.random() * botLines.length)]

      // Show "typing..." for 1 second, then add the message
      setTypingUser(name)
      typingTimeout = setTimeout(() => {
        setTypingUser(null)
        setMessages((prev) => [
          ...prev,
          { id: Date.now(), name, text, time: new Date().toLocaleTimeString() },
        ])
      }, 1000)
    }, 3000)

    return () => {
      clearInterval(interval)
      clearTimeout(typingTimeout)
      setTypingUser(null)
      console.log('🧹 Cleanup: interval and timeout cleared')
    }
  }, [isOnline])

  // Scroll to the bottom whenever a new message arrives
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [messages, typingUser])

  const sendMessage = (e) => {
    e.preventDefault()
    if (!input.trim()) return
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), name: 'You', text: input, time: new Date().toLocaleTimeString() },
    ])
    setInput('')
  }

  return (
    <div style={{ maxWidth: '500px' }}>
      <p>
        Status: {isOnline ? '🟢 Online' : '🔴 Offline (messages paused)'}
      </p>
      <div
        style={{ height: '250px', overflowY: 'auto', border: '1px solid black', padding: '10px' }}
      >
        {messages.length === 0 && <p><em>Waiting for messages...</em></p>}
        {messages.map((msg) => (
          <p key={msg.id} style={{ textAlign: msg.name === 'You' ? 'right' : 'left' }}>
            <strong>{msg.name}</strong> <small>{msg.time}</small>
            <br />
            {msg.text}
          </p>
        ))}
        {typingUser && (
          <p>
            <em>{typingUser} is typing...</em>
          </p>
        )}
        <div ref={chatEndRef} />
      </div>
      <form onSubmit={sendMessage}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          style={{ width: '75%' }}
        />
        <button type="submit">Send</button>
      </form>
    </div>
  )
}

function LiveChatExercise() {
  const [showChat, setShowChat] = useState(true)

  return (
    <div>
      <button onClick={() => setShowChat((prev) => !prev)}>
        {showChat ? 'Stop Chat (Unmount)' : 'Start Chat (Mount)'}
      </button>
      <hr />
      {showChat && <ChatSimulator />}
    </div>
  )
}

export default LiveChatExercise
