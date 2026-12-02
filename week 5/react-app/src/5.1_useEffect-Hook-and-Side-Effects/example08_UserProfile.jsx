// Example 8 (slide Example 3): Data Fetching with Loading States - fetch a user, then their posts, with loading, errors, AbortController cleanup and a mock API
import { useState, useEffect } from 'react'

// Same users as the mock API below, used for the select buttons
const userButtons = [
  { id: 1, name: 'John Doe' },
  { id: 2, name: 'Jane Smith' },
  { id: 3, name: 'Unknown User (404)' },
]

function UserProfile({ userId }) {
  const [user, setUser] = useState(null)
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState({
    user: false, // true while user is being fetched
    posts: false, // true while posts are being fetched
  })
  const [error, setError] = useState({
    user: null, // error message if user fetch fails
    posts: null, // error message if posts fetch fails
  })

  // Fetch the user whenever userId changes
  useEffect(() => {
    if (!userId) {
      setUser(null)
      return // nothing to fetch
    }

    const abortController = new AbortController()

    const fetchUser = async () => {
      setLoading((prev) => ({ ...prev, user: true }))
      setError((prev) => ({ ...prev, user: null }))
      setUser(null)

      try {
        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 1000))

        const response = await fetch(`/api/users/${userId}`, {
          signal: abortController.signal,
        })

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }

        const userData = await response.json()
        setUser(userData)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError((prev) => ({ ...prev, user: err.message }))
        }
      } finally {
        setLoading((prev) => ({ ...prev, user: false }))
      }
    }

    fetchUser()

    return () => {
      abortController.abort()
    }
  }, [userId]) // re-run when userId changes

  // Fetch the posts once the user has loaded
  useEffect(() => {
    if (!user) {
      setPosts([])
      return
    }

    const abortController = new AbortController()

    const fetchPosts = async () => {
      setLoading((prev) => ({ ...prev, posts: true }))
      setError((prev) => ({ ...prev, posts: null }))

      try {
        await new Promise((resolve) => setTimeout(resolve, 800))
        const response = await fetch(`/api/users/${user.id}/posts`, {
          signal: abortController.signal,
        })

        if (!response.ok) {
          throw new Error(`Failed to fetch posts: ${response.status}`)
        }

        const postsData = await response.json()
        setPosts(postsData)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError((prev) => ({ ...prev, posts: err.message }))
        }
      } finally {
        setLoading((prev) => ({ ...prev, posts: false }))
      }
    }

    // Trigger fetching posts
    fetchPosts()

    return () => {
      abortController.abort()
    }
  }, [user]) // re-run when the user object changes

  // Update the page title when the user changes
  useEffect(() => {
    if (user) {
      document.title = `Profile: ${user.name}`
    } else {
      document.title = 'User Profile'
    }

    return () => {
      document.title = 'Week 5 React App'
    }
  }, [user])

  // Mock API: replaces window.fetch for /api/users/... while this component is on screen
  useEffect(() => {
    const mockUsers = {
      1: { id: 1, name: 'John Doe', email: 'john@example.com', avatar: '/images/avatar1.jpg' },
      2: { id: 2, name: 'Jane Smith', email: 'jane@example.com', avatar: '/images/avatar2.jpg' },
    }

    const mockPosts = {
      1: [
        { id: 1, title: 'My First Post', content: 'Hello worlds!', date: '2024-01-15' },
        { id: 2, title: 'React Tips', content: 'useEffect is powerful', date: '2024-01-16' },
      ],
      2: [{ id: 3, title: 'Javascript Tricks', content: 'Async/await is great!', date: '2024-01-17' }],
    }

    const originalFetch = window.fetch
    window.fetch = async (url, options) => {
      if (options?.signal?.aborted) {
        const err = new Error('AbortError')
        err.name = 'AbortError'
        throw err
      }

      if (url.includes('/api/users/') && !url.includes('/posts')) {
        const id = parseInt(url.split('/').pop())
        const mockUser = mockUsers[id]

        if (mockUser) {
          return { ok: true, json: async () => mockUser }
        } else {
          return { ok: false, status: 404 }
        }
      }

      if (url.includes('/posts')) {
        const id = parseInt(url.split('/')[3])
        const userPosts = mockPosts[id] || []
        return { ok: true, json: async () => userPosts }
      }

      return originalFetch(url, options)
    }

    return () => {
      window.fetch = originalFetch
    }
  }, []) // run once on mount

  if (!userId) {
    return (
      <div className="user-profile">
        <p>Please select a user to view their profile.</p>
      </div>
    )
  }

  return (
    <div className="user-profile">
      <div className="user-section">
        <h2>User Profile</h2>

        {loading.user && <div className="loading">Loading user...</div>}

        {error.user && (
          <div className="error" style={{ color: 'red' }}>
            Error loading user: {error.user}
            {/* window.location.reload is fine for a demo; real apps should retry properly */}
            <button onClick={() => window.location.reload()}>Retry</button>
          </div>
        )}

        {user && !loading.user && (
          <div className="user-info">
            <img src={user.avatar} alt={user.name} width="80" />
            <h3>{user.name}</h3>
            <p>{user.email}</p>
          </div>
        )}
      </div>

      <div className="posts-section">
        <h3>User Posts</h3>

        {loading.posts && <div className="loading">Loading posts...</div>}

        {error.posts && <div className="error">Error loading posts: {error.posts}</div>}

        {posts.length > 0 && !loading.posts && (
          <div className="posts-lists">
            {posts.map((post) => (
              <div key={post.id} className="post-card">
                <h4>{post.title}</h4>
                <p>{post.content}</p>
                <small>{post.date}</small>
              </div>
            ))}
          </div>
        )}

        {posts.length === 0 && !loading.posts && !error.posts && user && (
          <p>No posts found for this user.</p>
        )}
      </div>
    </div>
  )
}

function UserProfilePage() {
  const [selectedUserId, setSelectedUserId] = useState(null)

  return (
    <div>
      <h3>Select a User</h3>
      <div style={{ display: 'flex', gap: '10px' }}>
        {userButtons.map((u) => (
          <button key={u.id} onClick={() => setSelectedUserId(u.id)}>
            {u.name}
          </button>
        ))}
      </div>
      <hr />
      <UserProfile userId={selectedUserId} />
    </div>
  )
}

export default UserProfilePage
