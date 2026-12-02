// Example 1: If/Else Statements (outside JSX) - return a different heading depending on isLoggedIn
function UserGreeting({ isLoggedIn, user }) {
  if (isLoggedIn) {
    return <h1>Welcome back, {user.name}!</h1>
  } else {
    return <h1>Please log in.</h1>
  }
}

function IfElseDemo() {
  return (
    <div>
      <UserGreeting isLoggedIn={true} user={{ name: 'Harith' }} />
      <UserGreeting isLoggedIn={false} />
    </div>
  )
}

export default IfElseDemo
