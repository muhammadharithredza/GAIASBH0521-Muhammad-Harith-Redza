// Example 07: Component with props and using components - receiving props (props.name) vs destructuring ({ name })

// Method 1: Receiving props
function UserCardProps(props) {
  return (
    <div className="user-card">
      <h2>{props.name}</h2>
      <p>{props.email}</p>
      <span>{props.role}</span>
    </div>
  )
}

// Method 2: Using destructuring (industry standard)
function UserCard({ name, email, role }) {
  return (
    <div className="user-card">
      <h2>{name}</h2>
      <p>{email}</p>
      <span>{role}</span>
    </div>
  )
}

// Using the components (parent passes the data as props)
function ComponentWithProps() {
  return (
    <div>
      <UserCardProps
        name="John Doe"
        email="john@example.com"
        role="Developer"
      />
      <UserCard
        name="Jane Smith"
        email="jane@example.com"
        role="Designer"
      />
    </div>
  )
}

export default ComponentWithProps
