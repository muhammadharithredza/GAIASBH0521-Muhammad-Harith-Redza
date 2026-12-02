// Example 4: Query String - /user-profile?id=123&category=tech, read inside QueryString with useLocation()
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom'
import Home from './pages/Home.jsx'
import QueryString from './pages/QueryString.jsx'
import './navigation.css'

// The query string is not part of the route path, so the Route is just "/user-profile"
function Navigation() {
  return (
    <nav>
      <ul>
        <li>
          <NavLink to="/" className={({ isActive }) => (isActive ? 'active' : '')}>
            Home
          </NavLink>
        </li>
        {/* Example 0: Have ID and Category as keys, with respective values */}
        <li>
          <NavLink to="/user-profile?id=123&category=tech" className={({ isActive }) => (isActive ? 'active' : '')}>
            User Profile (ID 123, Tech)
          </NavLink>
        </li>
        {/* Example 1: Different ID and Category */}
        <li>
          <NavLink to="/user-profile?id=456&category=sports" className={({ isActive }) => (isActive ? 'active' : '')}>
            User Profile (ID 456, Sports)
          </NavLink>
        </li>
        {/* Example 2: Another user and category */}
        <li>
          <NavLink to="/user-profile?id=789&category=news" className={({ isActive }) => (isActive ? 'active' : '')}>
            User Profile (ID 789, News)
          </NavLink>
        </li>
        {/* Example 3: Only an ID (category will be 'category' by default) */}
        <li>
          <NavLink to="/user-profile?id=999" className={({ isActive }) => (isActive ? 'active' : '')}>
            User Profile (ID 999)
          </NavLink>
        </li>
        {/* Example 4: Only a category (id will be undefined) */}
        <li>
          <NavLink to="/user-profile?category=gaming" className={({ isActive }) => (isActive ? 'active' : '')}>
            User Profile (Gaming)
          </NavLink>
        </li>
      </ul>
    </nav>
  )
}

function QueryStringExample() {
  return (
    <div className="App">
      <Router>
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/user-profile" element={<QueryString />} />
        </Routes>
      </Router>
    </div>
  )
}

export default QueryStringExample
