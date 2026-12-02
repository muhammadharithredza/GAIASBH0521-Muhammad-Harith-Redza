// Example 5: Complete Lifecycle Example - mount and unmount logs, fetch a user when userId changes, update the tab title when the user changes
import { useEffect, useState } from 'react'

function LifecycleDemo({ userId }) {
  // Initially, 'user' is null (no user data yet)
  const [user, setUser] = useState(null)

  // Mount: setup, and cleanup on unmount
  useEffect(() => {
    console.log('Component mounted')
    return () => {
      console.log('Component unmounted')
    }
  }, [])

  // Update: when userId changes, load the new user
  useEffect(() => {
    // Fetch user data from a free fake API
    const fetchUser = async (id) => {
      try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
        const data = await response.json()
        setUser(data)
      } catch (error) {
        console.error('Failed to fetch user:', error)
      }
    }

    console.log('UserId changed:', userId)
    fetchUser(userId)
  }, [userId])

  // Update: when user data changes, show the name in the browser tab
  useEffect(() => {
    if (user) {
      console.log('User data updated:', user)
      document.title = `Profile: ${user.name}`
    }
  }, [user])

  return <div>{user ? user.name : 'Loading...'}</div>
}

function LifecycleDemoPage() {
  const [userId, setUserId] = useState(1)

  return (
    <div>
      <button onClick={() => setUserId(userId === 10 ? 1 : userId + 1)}>
        Next user (current id: {userId})
      </button>
      <LifecycleDemo userId={userId} />
    </div>
  )
}

export default LifecycleDemoPage
