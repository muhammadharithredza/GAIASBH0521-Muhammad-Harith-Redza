// Example 08: Advanced composition - layout components (Header, Sidebar, MainContent) that wrap children

// Layout components
function Header({ children }) {
  return (
    <header className="app-header">
      {children}
    </header>
  )
}

function Sidebar({ children }) {
  return (
    <aside className="sidebar">
      {children}
    </aside>
  )
}

function MainContent({ children }) {
  return (
    <main className="main-content">
      {children}
    </main>
  )
}

// Using layout components
function LayoutComponents() {
  return (
    <div className="app">
      <Header>
        <h1>My Application</h1>
        <nav>
          <a href="/">Home</a> | <a href="/about">About</a>
        </nav>
      </Header>

      <div className="app-body">
        <Sidebar>
          <ul>
            <li>Dashboard</li>
            <li>Profile</li>
            <li>Settings</li>
          </ul>
        </Sidebar>

        <MainContent>
          <h2>Welcome to Dashboard</h2>
          <p>This is the main content area.</p>
        </MainContent>
      </div>
    </div>
  )
}

export default LayoutComponents
