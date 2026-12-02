// Week 7 React App - pick any example or exercise from the dropdown
import { useState } from 'react'
import TextTranslator from './7.2_Generative-AI-and-LLM_part-1/exercise01_7.2/TextTranslator.jsx'

const pages = [
  { title: '7.2 Exercise 01 - Text Translator (FastAPI + Gemini)', component: TextTranslator },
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
