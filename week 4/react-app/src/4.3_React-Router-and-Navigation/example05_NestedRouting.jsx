// Example 5: Nested Routing - "/dashboard/*" holds child routes (overview, settings) that show inside Dashboard's <Outlet />
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Dashboard from './components/Dashboard.jsx'
import Overview from './components/Overview.jsx'
import Settings from './components/Settings.jsx'
import './navigation.css'

function Navigation() {
  return (
    <nav>
      <ul>
        <li>
          <NavLink to="/" className={({ isActive }) => (isActive ? 'active' : '')}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/dashboard" className={({ isActive }) => (isActive ? 'active' : '')}>
            Nested Route Example: Dashboard
          </NavLink>
        </li>
      </ul>
    </nav>
  )
}

function NestedRouting() {
  return (
    <div className="App">
      <Router>
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard/*" element={<Dashboard />}>
            <Route path="overview" element={<Overview />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </Router>
    </div>
  )
}

export default NestedRouting
