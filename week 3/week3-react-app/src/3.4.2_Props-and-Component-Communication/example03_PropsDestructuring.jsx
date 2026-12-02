// Example 03: Props destructuring - without destructuring vs with destructuring (preferred)

// Without destructuring
function UserCardWithout(props) {
  return (
    <div>
      <h2>{props.name}</h2>
      <p>Age: {props.age}</p>
      <p>Email: {props.email}</p>
    </div>
  )
}

// With destructuring (preferred)
function UserCard({ name, age, email }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>Email: {email}</p>
    </div>
  )
}

function PropsDestructuring() {
  return (
    <div>
      <UserCardWithout name="John Doe" age={25} email="john@example.com" />
      <UserCard name="Jane Smith" age={28} email="jane@example.com" />
    </div>
  )
}

export default PropsDestructuring
