// Example 3: Logical AND Operator (&&) - only render an element when the condition is true
function Notification({ hasNotifications, count }) {
  return (
    <div>
      {hasNotifications && <span>You have {count} new messages</span>}
      {count > 10 && <span className="urgent" style={{ color: 'red' }}> Urgent!</span>}
    </div>
  )
}

function LogicalAndDemo() {
  return (
    <div>
      <Notification hasNotifications={true} count={3} />
      <Notification hasNotifications={true} count={15} />
      <Notification hasNotifications={false} count={0} />
    </div>
  )
}

export default LogicalAndDemo
