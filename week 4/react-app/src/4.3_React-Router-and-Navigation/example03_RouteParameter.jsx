// Example 3: Route Parameter - /user-profile/:id where :id can be any value, read inside UserProfile with useParams()
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom'
import Home from './pages/Home.jsx'
import UserProfile from './pages/UserProfile.jsx'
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
        {/* Add as many user IDs as needed, but they must match the users in UserProfile.jsx */}
        <li>
          <NavLink to="/user-profile/1" className={({ isActive }) => (isActive ? 'active' : '')}>
            User Profile (User 1)
          </NavLink>
        </li>
        <li>
          <NavLink to="/user-profile/2" className={({ isActive }) => (isActive ? 'active' : '')}>
            User Profile (User 2)
          </NavLink>
        </li>
        <li>
          <NavLink to="/user-profile/3" className={({ isActive }) => (isActive ? 'active' : '')}>
            User Profile (User 3, not found)
          </NavLink>
        </li>
      </ul>
    </nav>
  )
}

function RouteParameter() {
  return (
    <div className="App">
      <Router>
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/user-profile/:id" element={<UserProfile />} />
        </Routes>
      </Router>
    </div>
  )
}

export default RouteParameter
