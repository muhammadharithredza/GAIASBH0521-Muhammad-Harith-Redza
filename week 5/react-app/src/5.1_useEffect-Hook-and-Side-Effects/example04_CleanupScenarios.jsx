// Example 4: Cleanup Functions and Memory Leaks - clear a timer, remove an event listener, abort a fetch request
// Slide fix: the slide fetches '/api/data', which does not exist here, so it uses jsonplaceholder instead.
import { useState, useEffect } from 'react'

function CleanupScenarios() {
  const [data, setData] = useState(null)

  // Timer cleanup
  useEffect(() => {
    const timer = setInterval(() => {
      console.log('Timer tick')
    }, 1000)

    return () => {
      clearInterval(timer)
    }
  }, [])

  // Event listener cleanup
  useEffect(() => {
    const handleResize = () => {
      console.log('Window resized')
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  // API request cleanup
  useEffect(() => {
    const abortController = new AbortController()

    fetch('https://jsonplaceholder.typicode.com/todos/1', { signal: abortController.signal })
      .then((response) => response.json())
      .then((result) => setData(result))
      .catch((error) => {
        if (error.name !== 'AbortError') {
          console.error('Fetch error:', error)
        }
      })

    return () => {
      abortController.abort()
    }
  }, [])

  return (
    <div>
      <p>Open the console and resize the window. Switch to another example to see the timer stop.</p>
      <p>Fetched todo: {data ? data.title : 'Loading...'}</p>
    </div>
  )
}

export default CleanupScenarios
