// Example 3: Async/Await Patterns in useEffect - the common mistake, then three correct patterns
// Slide fix: '/api/data' does not exist here, so each pattern fetches from jsonplaceholder.
import { useState, useEffect } from 'react'

// ❌ This is WRONG - useEffect cannot be async (it must return nothing or a cleanup function, not a promise)
// useEffect(async () => {
//   const data = await fetchData()
//   setData(data)
// }, [])

// Pattern 1: Async function inside useEffect
function Pattern1() {
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos/1')
        const result = await response.json()
        setData(result)
      } catch (err) {
        setError(err.message)
      }
    }

    fetchData()
  }, [])

  return <p>Pattern 1: {error || (data ? data.title : 'Loading...')}</p>
}

// Pattern 2: IIFE (Immediately Invoked Function Expression)
function Pattern2() {
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    (async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos/2')
        setData(await response.json())
      } catch (err) {
        setError(err.message)
      }
    })()
  }, [])

  return <p>Pattern 2: {error || (data ? data.title : 'Loading...')}</p>
}

// Pattern 3: Promise with .then()
function Pattern3() {
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos/3')
      .then((response) => response.json())
      .then((result) => setData(result))
      .catch((err) => setError(err.message))
  }, [])

  return <p>Pattern 3: {error || (data ? data.title : 'Loading...')}</p>
}

function AsyncPatterns() {
  return (
    <div>
      <Pattern1 />
      <Pattern2 />
      <Pattern3 />
    </div>
  )
}

export default AsyncPatterns
