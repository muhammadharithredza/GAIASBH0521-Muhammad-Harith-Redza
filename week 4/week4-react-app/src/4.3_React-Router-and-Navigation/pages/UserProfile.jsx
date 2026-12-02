// Route Parameter - reads the :id from the URL with useParams() and shows that user
import { useParams } from 'react-router-dom'

// Keep these IDs the same as the NavLinks in the Navigation
const users = {
  1: { name: 'Redza', age: 24, status: 'Married to Donna' },
  2: { name: 'Donna', age: 28, status: 'Married to Redza' },
}

function UserProfile() {
  const { id } = useParams()
  const user = users[id]

  if (!user) return <p>User not found</p>

  return (
    <>
      <h2>User Profile</h2>
      <p>Name: {user.name}</p>
      <p>Age: {user.age}</p>
      <p>Status: {user.status}</p>
    </>
  )
}

export default UserProfile
