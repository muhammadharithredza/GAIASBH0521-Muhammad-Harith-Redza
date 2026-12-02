// Week 9 React App - pick any example or exercise from the dropdown
import { useState } from 'react'
import DiabetesChatbot from './9.2_Introduction-to-RAG/exercise03_9.2/DiabetesChatbot.jsx'

const pages = [
  { title: '9.2 Exercise 03 - Diabetes RAG Chatbot (own frontend)', component: DiabetesChatbot },
]

function App() {
  const [selected, setSelected] = useState(0)
  const Page = pages[selected].component

  return (
    <div>
      <label>
        Choose an example or exercise:{' '}
        <select value={selected} onChange={(e) => setSelected(Number(e.target.value))}>
          {pages.map((page, index) => (
            <option key={page.title} value={index}>{page.title}</option>
          ))}
        </select>
      </label>
      <hr />
      <h2>{pages[selected].title}</h2>
      <Page />
    </div>
  )
}

export default App
