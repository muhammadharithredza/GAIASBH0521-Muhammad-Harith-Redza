// Exercise 2: System Monitor Dashboard - simulated CPU, memory and network usage, one useEffect per metric, cleanup, threshold alerts, data saved in localStorage
import { useState, useEffect } from 'react'

const THRESHOLDS = { cpu: 80, memory: 85, network: 90 }

// Read the last saved values so the dashboard starts where it left off
const loadSaved = () => {
  try {
    return JSON.parse(localStorage.getItem('systemMonitor')) || { cpu: 0, memory: 0, network: 0 }
  } catch {
    return { cpu: 0, memory: 0, network: 0 }
  }
}

const randomUsage = () => Math.floor(Math.random() * 100)

function UsageBar({ label, value, limit }) {
  const color = value > limit ? 'red' : value > limit - 20 ? 'orange' : 'green'
  return (
    <div style={{ marginBottom: '10px' }}>
      <strong>{label}: {value}%</strong>
      <div style={{ background: '#eee', height: '12px', borderRadius: '6px', width: '300px' }}>
        <div
          style={{
            width: `${value}%`,
            height: '100%',
            background: color,
            borderRadius: '6px',
            transition: 'width 0.5s',
          }}
        />
      </div>
    </div>
  )
}

function SystemDashboard() {
  const [cpu, setCpu] = useState(() => loadSaved().cpu)
  const [memory, setMemory] = useState(() => loadSaved().memory)
  const [network, setNetwork] = useState(() => loadSaved().network)
  const [alerts, setAlerts] = useState([])

  const addAlert = (message) => {
    setAlerts((prev) => [{ id: Date.now() + Math.random(), message, time: new Date().toLocaleTimeString() }, ...prev].slice(0, 5))
  }

  // CPU monitor
  useEffect(() => {
    const cpuInterval = setInterval(() => {
      const usage = randomUsage()
      setCpu(usage)
      if (usage > THRESHOLDS.cpu) addAlert(`⚠️ CPU usage too high: ${usage}%`)
    }, 2000)

    return () => {
      clearInterval(cpuInterval)
      console.log('🧹 CPU monitor stopped.')
    }
  }, [])

  // Memory monitor
  useEffect(() => {
    const memoryInterval = setInterval(() => {
      const usage = randomUsage()
      setMemory(usage)
      if (usage > THRESHOLDS.memory) addAlert(`⚠️ Memory usage too high: ${usage}%`)
    }, 2500)

    return () => {
      clearInterval(memoryInterval)
      console.log('🧹 Memory monitor stopped.')
    }
  }, [])

  // Network monitor
  useEffect(() => {
    const networkInterval = setInterval(() => {
      const usage = randomUsage()
      setNetwork(usage)
      if (usage > THRESHOLDS.network) addAlert(`⚠️ Network usage too high: ${usage}%`)
    }, 3000)

    return () => {
      clearInterval(networkInterval)
      console.log('🧹 Network monitor stopped.')
    }
  }, [])

  // Pause alerts while the tab is hidden (a listener that also needs cleanup)
  useEffect(() => {
    const handleVisibility = () => {
      console.log(document.hidden ? 'Dashboard hidden' : 'Dashboard visible')
    }
    document.addEventListener('visibilitychange', handleVisibility)
    return () => document.removeEventListener('visibilitychange', handleVisibility)
  }, [])

  // Data persistence in localStorage
  useEffect(() => {
    localStorage.setItem('systemMonitor', JSON.stringify({ cpu, memory, network }))
  }, [cpu, memory, network])

  return (
    <div>
      <h2>System Monitor</h2>
      <UsageBar label="CPU Usage" value={cpu} limit={THRESHOLDS.cpu} />
      <UsageBar label="Memory Usage" value={memory} limit={THRESHOLDS.memory} />
      <UsageBar label="Network Usage" value={network} limit={THRESHOLDS.network} />

      <h3>Alerts</h3>
      {alerts.length === 0 ? (
        <p>All systems normal ✅</p>
      ) : (
        <ul>
          {alerts.map((alert) => (
            <li key={alert.id} style={{ color: 'red' }}>
              {alert.time} - {alert.message}
            </li>
          ))}
        </ul>
      )}
      {alerts.length > 0 && <button onClick={() => setAlerts([])}>Clear Alerts</button>}
    </div>
  )
}

function SystemMonitorExercise() {
  const [showDashboard, setShowDashboard] = useState(true)

  return (
    <div>
      <button onClick={() => setShowDashboard((prev) => !prev)}>
        {showDashboard ? 'Stop Dashboard (Unmount)' : 'Start Dashboard (Mount)'}
      </button>
      <hr />
      {showDashboard && <SystemDashboard />}
    </div>
  )
}

export default SystemMonitorExercise
