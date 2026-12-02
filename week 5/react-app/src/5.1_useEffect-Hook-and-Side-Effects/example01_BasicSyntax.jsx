// Example 1: useEffect Basic Syntax - the effect runs after the component renders
import { useEffect } from 'react'

function MyComponent() {
  useEffect(() => {
    // Side effect code here
    console.log('Effect runs')
  })

  return <div>My Component (open the console)</div>
}

export default MyComponent
