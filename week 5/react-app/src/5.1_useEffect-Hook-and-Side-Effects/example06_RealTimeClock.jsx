// Example 6 (slide Example 1): Real-time Clock with Cleanup - setInterval with clearInterval, pause and resume, 12 or 24 hour format, clock in the tab title
import { useState, useEffect } from 'react'

function RealTimeClock() {
  const [time, setTime] = useState(new Date())
  const [isRunning, setIsRunning] = useState(true)
  const [format24Hour, setFormat24Hour] = useState(false)

  const formatTime = (date) => {
    const options = {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: !format24Hour,
    }
    return date.toLocaleTimeString('en-US', options)
  }

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  useEffect(() => {
    let interval // stores the timer ID

    if (isRunning) {
      // Update the time every 1000 milliseconds (1 second)
      interval = setInterval(() => {
        setTime(new Date())
      }, 1000)
    }

    // Cleanup: runs when the component is removed, or before the effect re-runs
    return () => {
      if (interval) {
        clearInterval(interval)
      }
    }
  }, [isRunning]) // Re-run effect when isRunning changes

  // Update document title with current time
  useEffect(() => {
    document.title = `Clock - ${formatTime(time)}`

    // Cleanup: reset title when component unmounts
    return () => {
      document.title = 'Week 5 React App'
    }
  }, [time, format24Hour]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="clock-container">
      <div className="date">{formatDate(time)}</div>
      <div className="time" style={{ fontSize: '2rem', fontWeight: 'bold' }}>{formatTime(time)}</div>

      <div className="controls">
        {/* Button to toggle pause/resume the clock */}
        <button onClick={() => setIsRunning(!isRunning)}>
          {isRunning ? 'Pause' : 'Resume'}
        </button>
        {/* Checkbox to toggle 24-hour format on/off */}
        <label>
          <input
            type="checkbox"
            checked={format24Hour}
            onChange={(e) => setFormat24Hour(e.target.checked)}
          />
          24-hour format
        </label>
      </div>

      <div className="status">Clock is {isRunning ? 'running' : 'paused'}</div>
    </div>
  )
}

export default RealTimeClock
