// Example 2: Advanced Fetch Configuration - a reusable fetchWithConfig() with default headers, an auth token, option overrides and error messages
import { useState } from 'react'

const fetchWithConfig = async (url, options = {}) => {
  // Default settings for every request
  const config = {
    method: 'GET',
    headers: {
      // Tells the server we are sending and expecting JSON
      'Content-Type': 'application/json',
      // Sends a token saved in localStorage (if any) for authentication
      Authorization: `Bearer ${localStorage.getItem('token')}`,
      // Any extra headers passed in are added here
      ...options.headers,
    },
    // Any other options (like method or body) replace or add to the defaults
    ...options,
  }

  // await because fetch() returns a promise and takes time to get a response
  const response = await fetch(url, config)

  // .ok is true when the status is between 200 and 299
  if (!response.ok) {
    // Try to read the error message as JSON; if it is not valid JSON, use an empty object
    const errorData = await response.json().catch(() => ({}))
    throw new Error(errorData.message || `HTTP ${response.status}`)
  }

  // Everything is okay, so convert the response body from JSON
  return response.json()
}

function FetchWithConfig() {
  const [output, setOutput] = useState('')

  const loadPost = async () => {
    try {
      const post = await fetchWithConfig('https://jsonplaceholder.typicode.com/posts/1')
      setOutput(`GET: ${post.title}`)
    } catch (error) {
      setOutput(`Error: ${error.message}`)
    }
  }

  const updatePost = async () => {
    try {
      const post = await fetchWithConfig('https://jsonplaceholder.typicode.com/posts/1', {
        method: 'PATCH',
        body: JSON.stringify({ title: 'Updated title' }),
      })
      setOutput(`PATCH: ${post.title}`)
    } catch (error) {
      setOutput(`Error: ${error.message}`)
    }
  }

  return (
    <div>
      <button onClick={loadPost}>GET post</button>
      <button onClick={updatePost}>PATCH post</button>
      <p>{output}</p>
    </div>
  )
}

export default FetchWithConfig
