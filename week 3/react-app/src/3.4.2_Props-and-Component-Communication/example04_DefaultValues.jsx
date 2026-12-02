// Example 04: Default values for props - used when the parent does not pass that prop

// Method 1: Default parameters
function UserCard({ name = "Anonymous", age = 0, isActive = false }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>Status: {isActive ? 'Active' : 'Inactive'}</p>
    </div>
  )
}

function DefaultValues() {
  return (
    <div>
      <UserCard name="John Doe" age={25} isActive={true} />
      <UserCard />
    </div>
  )
}

export default DefaultValues
