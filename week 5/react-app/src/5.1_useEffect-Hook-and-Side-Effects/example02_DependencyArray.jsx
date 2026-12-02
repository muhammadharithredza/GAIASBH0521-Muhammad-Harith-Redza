// Example 2: useEffect with Dependency Array - every render, only once on mount, when count changes, when count or name changes
import { useState, useEffect } from 'react'

function DependencyArray() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('')

  // Effect runs on every render
  useEffect(() => {
    console.log('Runs on every render')
  })

  // Effect runs only once (on mount)
  useEffect(() => {
    console.log('Runs only on mount')
  }, [])

  // Effect runs when dependencies change
  useEffect(() => {
    console.log('Runs when count changes')
  }, [count])

  // Effect with multiple dependencies
  useEffect(() => {
    console.log('Runs when count or name changes')
  }, [count, name])

  return (
    <div>
      <p>Open the console, then click the button or type a name.</p>
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />
    </div>
  )
}

export default DependencyArray
