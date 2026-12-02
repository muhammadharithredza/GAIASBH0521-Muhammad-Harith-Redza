// Example 7 (slide Example 2): Window Resize and Scroll Tracker - several effects for resize, scroll, online status, localStorage and page visibility, each with cleanup
import { useState, useEffect } from 'react'

function WindowTracker() {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth, // current window width in pixels
    height: window.innerHeight, // current window height in pixels
  })
  const [scrollPosition, setScrollPosition] = useState({
    x: window.scrollX, // distance scrolled horizontally
    y: window.scrollY, // distance scrolled vertically
  })
  const [isOnline, setIsOnline] = useState(navigator.onLine)

  // Window resize
  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, []) // Empty dependency: runs only once when component mounts

  // Scroll tracking
  useEffect(() => {
    const handleScroll = () => {
      setScrollPosition({
        x: window.scrollX,
        y: window.scrollY,
      })
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  // Online / offline status
  useEffect(() => {
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  // Save to localStorage whenever size or scroll changes
  useEffect(() => {
    const data = {
      windowSize,
      scrollPosition,
      timestamp: new Date().toISOString(),
    }
    localStorage.setItem('windowTracker', JSON.stringify(data))
  }, [windowSize, scrollPosition])

  // Page visibility
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        console.log('Page is hidden') // Tab not visible
      } else {
        console.log('Page is visible') // Tab visible again
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [])

  return (
    <div className="window-tracker">
      <h3>Window & Scroll Tracker</h3>

      <div className="info-grid" style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        <div className="info-card">
          <h4>Window Size</h4>
          <p>Width: {windowSize.width}px</p>
          <p>Height: {windowSize.height}px</p>
          <p>Aspect Ratio: {(windowSize.width / windowSize.height).toFixed(2)}</p>
        </div>

        <div className="info-card">
          <h4>Scroll Position</h4>
          <p>X: {scrollPosition.x}px</p>
          <p>Y: {Math.round(scrollPosition.y)}px</p>
          {/* Diagonal scroll distance using Pythagoras */}
          <p>
            Total Scrolled:{' '}
            {Math.round(Math.sqrt(scrollPosition.x ** 2 + scrollPosition.y ** 2))}px
          </p>
        </div>

        <div className="info-card">
          <h4>Connection Status</h4>
          <p className={isOnline ? 'online' : 'offline'}>
            {isOnline ? '🟢 Online' : '🔴 Offline'}
          </p>
        </div>

        <div className="info-card">
          <h4>Viewport Classification</h4>
          <p>
            {windowSize.width < 768 ? 'Mobile' : windowSize.width < 1024 ? 'Tablet' : 'Desktop'}
          </p>
        </div>
      </div>

      {/* A tall area so you can test scroll tracking */}
      <div
        style={{
          height: '200vh',
          background: 'linear-gradient(to bottom, #f0f0f0, #e0e0e0)',
        }}
      >
        <p>Scroll down to see the scroll position change...</p>
      </div>
    </div>
  )
}

export default WindowTracker
