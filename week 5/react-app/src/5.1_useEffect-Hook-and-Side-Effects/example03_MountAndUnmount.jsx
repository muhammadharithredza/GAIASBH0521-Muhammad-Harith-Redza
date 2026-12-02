// Example 3: Component Lifecycle - log on mount (empty array) and on unmount (cleanup function)
import { useState, useEffect } from 'react'

function LifecycleChild() {
  // Mounting (component creation) - equivalent to componentDidMount
  useEffect(() => {
    console.log('Component mounted')
  }, [])

  // Unmounting (component removal) - equivalent to componentWillUnmount
  useEffect(() => {
    return () => {
      console.log('Component will unmount')
    }
  }, [])

  return <p>I am mounted. Check the console.</p>
}

function MountAndUnmount() {
  const [show, setShow] = useState(true)

  return (
    <div>
      <button onClick={() => setShow(!show)}>{show ? 'Unmount' : 'Mount'} the child</button>
      {show && <LifecycleChild />}
    </div>
  )
}

export default MountAndUnmount
