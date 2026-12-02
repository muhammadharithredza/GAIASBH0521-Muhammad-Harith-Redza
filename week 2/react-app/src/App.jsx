// Week 2 React App - shows every 2.3 example and exercise on one page
import Counter from './2.3_React-Foundation-and-Development-Environment/example01_Counter.jsx'
import FirstReactComponent from './2.3_React-Foundation-and-Development-Environment/example02_FirstReactComponent.jsx'
import JSXExamples from './2.3_React-Foundation-and-Development-Environment/example03_JSXExamples.jsx'
import MyName from './2.3_React-Foundation-and-Development-Environment/exercise01_2.3.jsx'
import PersonalInfo from './2.3_React-Foundation-and-Development-Environment/exercise02_2.3.jsx'
import ProjectStructure from './2.3_React-Foundation-and-Development-Environment/exercise03_2.3.jsx'
import BrokenComponent from './2.3_React-Foundation-and-Development-Environment/exercise04_2.3.jsx'

function App() {
  return (
    <div>
      <h2>2.3 Example 01: React Counter</h2>
      <Counter />
      <hr />
      <h2>2.3 Example 02: First React Component</h2>
      <FirstReactComponent />
      <hr />
      <h2>2.3 Example 03: JSX Examples</h2>
      <JSXExamples />
      <hr />
      <h2>2.3 Exercise 01: Display My Name</h2>
      <MyName />
      <hr />
      <h2>2.3 Exercise 02: Basic JSX Practice</h2>
      <PersonalInfo />
      <hr />
      <h2>2.3 Exercise 03: Project Structure Exploration</h2>
      <ProjectStructure />
      <hr />
      <h2>2.3 Exercise 04: JSX Error Fixing</h2>
      <BrokenComponent />
    </div>
  )
}

export default App
