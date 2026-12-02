// Example 01: What are props - the parent (App) passes data down to the child (UserCard)

// Child component
function UserCard(props) {
  return <h1>Hello, {props.name}!</h1>
}

// Parent component
function WhatAreProps() {
  return <UserCard name="John Doe" age={25} />
}

export default WhatAreProps
