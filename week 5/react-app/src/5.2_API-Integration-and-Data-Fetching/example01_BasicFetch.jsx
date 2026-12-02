// Example 1: Basic Fetch Syntax - a GET request, a POST request with a JSON body, and checking response.ok for errors
// Slide fix: the slide calls '/api/users', which does not exist here, so it uses jsonplaceholder instead.
import { useState } from 'react'

const API = 'https://jsonplaceholder.typicode.com'

function BasicFetch() {
  const [result, setResult] = useState('')

  // GET request
  const getUsers = async () => {
    try {
      const response = await fetch(`${API}/users`)
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const data = await response.json()
      setResult(`GET returned ${data.length} users. First: ${data[0].name}`)
    } catch (error) {
      setResult(`Error: ${error.message}`)
    }
  }

  // POST request
  const createUser = async () => {
    try {
      const response = await fetch(`${API}/users`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name: 'John', email: 'john@example.com' }),
      })
      // Error handling
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const data = await response.json()
      setResult(`POST created: ${JSON.stringify(data)}`)
    } catch (error) {
      setResult(`Error: ${error.message}`)
    }
  }

  // A request that fails with 404, to see the error handling
  const getMissing = async () => {
    try {
      const response = await fetch(`${API}/users/9999`)
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      setResult(JSON.stringify(await response.json()))
    } catch (error) {
      setResult(`Error: ${error.message}`)
    }
  }

  return (
    <div>
      <button onClick={getUsers}>GET users</button>
      <button onClick={createUser}>POST user</button>
      <button onClick={getMissing}>GET missing user (404)</button>
      <p>{result}</p>
    </div>
  )
}

export default BasicFetch
