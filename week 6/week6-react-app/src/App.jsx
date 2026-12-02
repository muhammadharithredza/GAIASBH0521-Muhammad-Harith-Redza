// Week 6 React App - pick any example or exercise from the dropdown
import { useState } from 'react'
import BookManagement from './6.4_Connect-FastAPI-to-React-App/example01_BookManagement.jsx'
import BookManager from './6.4_Connect-FastAPI-to-React-App/exercise01_6.4/BookManager.jsx'

const pages = [
  { title: '6.4 Example 01 - Book Management (FastAPI + axios)', component: BookManagement },
  { title: '6.4 Exercise 01 - Book Catalog Manager', component: BookManager },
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
