// Week 4 React App - pick any 4.2, 4.3, 4.4 or 4.5 example or exercise from the dropdown (uses useState from 4.2)
// The 4.3 router examples each have their own <Router>, so only one is shown at a time
import { useState } from 'react'
import Counter from './4.2_State-Management-with-useState-Hook/example01_Counter.jsx'
import UserProfile from './4.2_State-Management-with-useState-Hook/example02_UserProfile.jsx'
import UserForm from './4.2_State-Management-with-useState-Hook/example03_UserForm.jsx'
import TodoList from './4.2_State-Management-with-useState-Hook/example04_TodoList.jsx'
import TemperatureConverter from './4.2_State-Management-with-useState-Hook/exercise01_4.2.jsx'
import ShoppingCart from './4.2_State-Management-with-useState-Hook/exercise02_4.2.jsx'
import ExpenseTracker from './4.2_State-Management-with-useState-Hook/exercise03_4.2.jsx'
import BasicRoutes from './4.3_React-Router-and-Navigation/example01_NavLink-and-Routes.jsx'
import LazyLoading from './4.3_React-Router-and-Navigation/example02_LazyLoading.jsx'
import RouteParameter from './4.3_React-Router-and-Navigation/example03_RouteParameter.jsx'
import QueryStringExample from './4.3_React-Router-and-Navigation/example04_QueryString.jsx'
import NestedRouting from './4.3_React-Router-and-Navigation/example05_NestedRouting.jsx'
import ProtectedRouteExample from './4.3_React-Router-and-Navigation/example06_ProtectedRoute.jsx'
import SyntheticEvent from './4.4_Event-Handling-and-User-Interactions/example01_SyntheticEvent.jsx'
import EventHandlerPatterns from './4.4_Event-Handling-and-User-Interactions/example02_EventHandlerPatterns.jsx'
import EventObjectProperties from './4.4_Event-Handling-and-User-Interactions/example03_EventObjectProperties.jsx'
import InteractiveButton from './4.4_Event-Handling-and-User-Interactions/example04_InteractiveButton.jsx'
import KeyboardDemo from './4.4_Event-Handling-and-User-Interactions/example05_KeyboardDemo.jsx'
import ContactForm from './4.4_Event-Handling-and-User-Interactions/example06_ContactForm.jsx'
import DynamicList from './4.4_Event-Handling-and-User-Interactions/example07_DynamicList.jsx'
import ImageGallery from './4.4_Event-Handling-and-User-Interactions/exercise01_4.4.jsx'
import SearchFilter from './4.4_Event-Handling-and-User-Interactions/exercise02_4.4.jsx'
import QuizApp from './4.4_Event-Handling-and-User-Interactions/exercise03_4.4.jsx'
import IfElseDemo from './4.5_Conditional-Rendering-and-Dynamic-Lists/example01_IfElse.jsx'
import TernaryDemo from './4.5_Conditional-Rendering-and-Dynamic-Lists/example02_Ternary.jsx'
import LogicalAndDemo from './4.5_Conditional-Rendering-and-Dynamic-Lists/example03_LogicalAnd.jsx'
import SwitchDemo from './4.5_Conditional-Rendering-and-Dynamic-Lists/example04_Switch.jsx'
import ListsDemo from './4.5_Conditional-Rendering-and-Dynamic-Lists/example05_ListsAndMap.jsx'
import KeysDemo from './4.5_Conditional-Rendering-and-Dynamic-Lists/example06_Keys.jsx'
import MultiStateDashboard from './4.5_Conditional-Rendering-and-Dynamic-Lists/example07_MultiStateDashboard.jsx'
import ProductCatalog from './4.5_Conditional-Rendering-and-Dynamic-Lists/example08_ProductCatalog.jsx'
import CommentsSystem from './4.5_Conditional-Rendering-and-Dynamic-Lists/example09_CommentsSystem.jsx'
import WeatherDashboard from './4.5_Conditional-Rendering-and-Dynamic-Lists/exercise01_4.5.jsx'
import TaskManager from './4.5_Conditional-Rendering-and-Dynamic-Lists/exercise02_4.5.jsx'

const pages = [
  { title: '4.2 Example 01: Simple Counter', component: Counter },
  { title: '4.2 Example 02: Multiple State Variables', component: UserProfile },
  { title: '4.2 Example 03: Object State', component: UserForm },
  { title: '4.2 Example 04: Array State', component: TodoList },
  { title: '4.2 Exercise 01: Temperature Converter', component: TemperatureConverter },
  { title: '4.2 Exercise 02: Shopping Cart', component: ShoppingCart },
  { title: '4.2 Exercise 03: Expense Tracker', component: ExpenseTracker },
  { title: '4.3 Example 01: NavLink and Routes', component: BasicRoutes },
  { title: '4.3 Example 02: Lazy Loading', component: LazyLoading },
  { title: '4.3 Example 03: Route Parameter', component: RouteParameter },
  { title: '4.3 Example 04: Query String', component: QueryStringExample },
  { title: '4.3 Example 05: Nested Routing', component: NestedRouting },
  { title: '4.3 Example 06: Protected Route', component: ProtectedRouteExample },
  { title: '4.4 Example 01: SyntheticEvent', component: SyntheticEvent },
  { title: '4.4 Example 02: Event Handler Patterns', component: EventHandlerPatterns },
  { title: '4.4 Example 03: Event Object Properties', component: EventObjectProperties },
  { title: '4.4 Example 04: Interactive Button', component: InteractiveButton },
  { title: '4.4 Example 05: Keyboard Events', component: KeyboardDemo },
  { title: '4.4 Example 06: Form Validation', component: ContactForm },
  { title: '4.4 Example 07: Event Delegation', component: DynamicList },
  { title: '4.4 Exercise 01: Image Gallery', component: ImageGallery },
  { title: '4.4 Exercise 02: Search Filter', component: SearchFilter },
  { title: '4.4 Mini-Project: Quiz App', component: QuizApp },
  { title: '4.5 Example 01: If/Else', component: IfElseDemo },
  { title: '4.5 Example 02: Ternary', component: TernaryDemo },
  { title: '4.5 Example 03: Logical AND', component: LogicalAndDemo },
  { title: '4.5 Example 04: Switch', component: SwitchDemo },
  { title: '4.5 Example 05: Lists and map()', component: ListsDemo },
  { title: '4.5 Example 06: Keys', component: KeysDemo },
  { title: '4.5 Example 07: Multi-State Dashboard', component: MultiStateDashboard },
  { title: '4.5 Example 08: Product Filter and Sort', component: ProductCatalog },
  { title: '4.5 Example 09: Nested Comments', component: CommentsSystem },
  { title: '4.5 Exercise 01: Weather Dashboard', component: WeatherDashboard },
  { title: '4.5 Exercise 02: Task Manager', component: TaskManager },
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
