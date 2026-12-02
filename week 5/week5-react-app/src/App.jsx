// Week 5 React App - pick any example or exercise from the dropdown
import { useState } from 'react'
import BasicSyntax from './5.1_useEffect-Hook-and-Side-Effects/example01_BasicSyntax.jsx'
import DependencyArray from './5.1_useEffect-Hook-and-Side-Effects/example02_DependencyArray.jsx'
import MountAndUnmount from './5.1_useEffect-Hook-and-Side-Effects/example03_MountAndUnmount.jsx'
import CleanupScenarios from './5.1_useEffect-Hook-and-Side-Effects/example04_CleanupScenarios.jsx'
import LifecycleDemo from './5.1_useEffect-Hook-and-Side-Effects/example05_LifecycleDemo.jsx'
import RealTimeClock from './5.1_useEffect-Hook-and-Side-Effects/example06_RealTimeClock.jsx'
import WindowTracker from './5.1_useEffect-Hook-and-Side-Effects/example07_WindowTracker.jsx'
import UserProfile from './5.1_useEffect-Hook-and-Side-Effects/example08_UserProfile.jsx'
import LiveChat from './5.1_useEffect-Hook-and-Side-Effects/exercise01_5.1.jsx'
import SystemMonitor from './5.1_useEffect-Hook-and-Side-Effects/exercise02_5.1.jsx'
import BasicFetch from './5.2_API-Integration-and-Data-Fetching/example01_BasicFetch.jsx'
import FetchWithConfig from './5.2_API-Integration-and-Data-Fetching/example02_FetchWithConfig.jsx'
import AsyncPatterns from './5.2_API-Integration-and-Data-Fetching/example03_AsyncPatterns.jsx'
import ErrorHandlingAndLoading from './5.2_API-Integration-and-Data-Fetching/example04_ErrorHandlingAndLoading.jsx'
import UserManagement from './5.2_API-Integration-and-Data-Fetching/example05_UserManagement.jsx'
import NewsAggregator from './5.2_API-Integration-and-Data-Fetching/exercise01_5.2.jsx'
import WeatherApp from './5.2_API-Integration-and-Data-Fetching/exercise02_5.2.jsx'

const pages = [
  { title: '5.1 Example 01: Basic Syntax', component: BasicSyntax },
  { title: '5.1 Example 02: Dependency Array', component: DependencyArray },
  { title: '5.1 Example 03: Mount and Unmount', component: MountAndUnmount },
  { title: '5.1 Example 04: Cleanup Scenarios', component: CleanupScenarios },
  { title: '5.1 Example 05: Complete Lifecycle', component: LifecycleDemo },
  { title: '5.1 Example 06: Real-time Clock', component: RealTimeClock },
  { title: '5.1 Example 07: Window and Scroll Tracker', component: WindowTracker },
  { title: '5.1 Example 08: Data Fetching with Loading States', component: UserProfile },
  { title: '5.1 Exercise 01: Live Chat Simulator', component: LiveChat },
  { title: '5.1 Exercise 02: System Monitor Dashboard', component: SystemMonitor },
  { title: '5.2 Example 01: Basic Fetch', component: BasicFetch },
  { title: '5.2 Example 02: Fetch Configuration', component: FetchWithConfig },
  { title: '5.2 Example 03: Async Patterns in useEffect', component: AsyncPatterns },
  { title: '5.2 Example 04: Error and Loading States', component: ErrorHandlingAndLoading },
  { title: '5.2 Example 05: User Management System', component: UserManagement },
  { title: '5.2 Exercise 01: News Aggregator', component: NewsAggregator },
  { title: '5.2 Exercise 02: Weather Forecast App', component: WeatherApp },
]

function App() {
  const [selected, setSelected] = useState(0)
  const Page = pages[selected].component

  return (
    <div>
      <label>
        Choose an example or exercise:{' '}
        <select value={selected} onChange={(e) => setSelected(Number(e.target.value))}>
          {pages.map((page, index) => (
            <option key={page.title} value={index}>{page.title}</option>
          ))}
        </select>
      </label>
      <hr />
      <h2>{pages[selected].title}</h2>
      <Page />
    </div>
  )
}

export default App
