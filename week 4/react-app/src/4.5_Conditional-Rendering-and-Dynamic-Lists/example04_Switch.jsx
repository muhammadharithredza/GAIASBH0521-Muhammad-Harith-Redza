// Example 4: Switch Statements (for multiple conditions) - pick a panel based on the user's role
const AdminPanel = () => <p>Admin Panel: manage users and settings</p>
const ModeratorPanel = () => <p>Moderator Panel: review posts</p>
const UserPanel = () => <p>User Panel: view your profile</p>
const GuestPanel = () => <p>Guest Panel: please sign up</p>

function UserRole({ role }) {
  const renderContent = () => {
    switch (role) {
      case 'admin':
        return <AdminPanel />
      case 'moderator':
        return <ModeratorPanel />
      case 'user':
        return <UserPanel />
      default:
        return <GuestPanel />
    }
  }

  return <div>{renderContent()}</div>
}

function SwitchDemo() {
  return (
    <div>
      <UserRole role="admin" />
      <UserRole role="moderator" />
      <UserRole role="user" />
      <UserRole role="visitor" />
    </div>
  )
}

export default SwitchDemo
