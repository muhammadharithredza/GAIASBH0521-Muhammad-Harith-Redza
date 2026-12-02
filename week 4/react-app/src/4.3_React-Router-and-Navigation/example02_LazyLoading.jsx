// Example 2: Setup routes tip - lazy() only loads a page's code when that page is first visited
// Slide fix: lazy pages must be wrapped in <Suspense>, which shows a fallback while the page loads. The slide left it out.
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import './navigation.css'

// Normal imports load every page together on first load:
// import Home from './pages/Home.jsx'
// import About from './pages/About.jsx'
// import Contact from './pages/Contact.jsx'

const Home = lazy(() => import('./pages/Home.jsx'))
const About = lazy(() => import('./pages/About.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))

function LazyLoading() {
  return (
    <div className="App">
      <Router>
        <nav>
          <ul>
            <li><NavLink to="/" className={({ isActive }) => (isActive ? 'active' : '')}>Home</NavLink></li>
            <li><NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : '')}>About</NavLink></li>
            <li><NavLink to="/contact" className={({ isActive }) => (isActive ? 'active' : '')}>Contact</NavLink></li>
          </ul>
        </nav>
        <Suspense fallback={<p>Loading page...</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </Suspense>
      </Router>
    </div>
  )
}

export default LazyLoading
