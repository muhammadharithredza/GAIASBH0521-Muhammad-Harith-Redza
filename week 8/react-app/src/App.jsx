// Week 8 React App - pick any example or exercise from the dropdown
import { useState } from 'react'
import FoodImageAnalyzer from './8.4_Generative-AI-and-LLM_part-6/exercise01_8.4/FoodImageAnalyzer.jsx'

const pages = [
  { title: '8.4 Exercise 01 - Food Image Analyzer (FastAPI + Gemini)', component: FoodImageAnalyzer },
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
