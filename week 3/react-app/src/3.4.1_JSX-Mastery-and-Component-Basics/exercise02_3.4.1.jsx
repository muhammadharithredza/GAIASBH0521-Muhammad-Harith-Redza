// Practice Exercise 2: User Dashboard - header with user name, sidebar navigation, main content with user stats and footer with links (component composition)
import './exercise02_3.4.1.css'

// Layout components (they decide where the children are placed)
function Header({ children }) {
  return <header className="dashboard-header">{children}</header>
}

function Sidebar({ children }) {
  return <aside className="dashboard-sidebar">{children}</aside>
}

function MainContent({ children }) {
  return <main className="dashboard-main">{children}</main>
}

function Footer({ children }) {
  return <footer className="dashboard-footer">{children}</footer>
}

// Small reusable component for each stat
function StatCard({ label, value }) {
  return (
    <div className="stat-card">
      <h3>{value}</h3>
      <p>{label}</p>
    </div>
  )
}

function UserDashboard() {
  const user = { name: "Redza Muhammad" }
  const navItems = ["Dashboard", "Profile", "Courses", "Settings"]
  const stats = [
    { id: 1, label: "Courses Enrolled", value: 5 },
    { id: 2, label: "Exercises Done", value: 42 },
    { id: 3, label: "Attendance", value: "95%" },
  ]
  const links = [
    { id: 1, text: "Help", url: "/help" },
    { id: 2, text: "Privacy", url: "/privacy" },
    { id: 3, text: "Contact", url: "/contact" },
  ]

  return (
    <div className="dashboard">
      <Header>
        <h1>Welcome, {user.name}</h1>
      </Header>

      <div className="dashboard-body">
        <Sidebar>
          <nav>
            <ul>
              {navItems.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </nav>
        </Sidebar>

        <MainContent>
          <h2>Your Stats</h2>
          <div className="stats">
            {stats.map(stat => (
              <StatCard key={stat.id} label={stat.label} value={stat.value} />
            ))}
          </div>
        </MainContent>
      </div>

      <Footer>
        {links.map(link => (
          <a key={link.id} href={link.url}>{link.text}</a>
        ))}
      </Footer>
    </div>
  )
}

export default UserDashboard
