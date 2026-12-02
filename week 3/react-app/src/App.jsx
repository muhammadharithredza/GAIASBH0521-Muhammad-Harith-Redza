// Week 3 React App - shows every 3.4.1 and 3.4.2 example and exercise on one page
import JSXFundamentalRules from './3.4.1_JSX-Mastery-and-Component-Basics/example01_JSXFundamentalRules.jsx'
import EmbeddingExpressions from './3.4.1_JSX-Mastery-and-Component-Basics/example02_EmbeddingExpressions.jsx'
import ConditionalRendering from './3.4.1_JSX-Mastery-and-Component-Basics/example03_ConditionalRendering.jsx'
import ArrayRendering from './3.4.1_JSX-Mastery-and-Component-Basics/example04_ArrayRendering.jsx'
import StylingApproaches from './3.4.1_JSX-Mastery-and-Component-Basics/example05_StylingApproaches.jsx'
import FunctionalComponents from './3.4.1_JSX-Mastery-and-Component-Basics/example06_FunctionalComponents.jsx'
import ComponentWithProps from './3.4.1_JSX-Mastery-and-Component-Basics/example07_ComponentWithProps.jsx'
import LayoutComponents from './3.4.1_JSX-Mastery-and-Component-Basics/example08_LayoutComponents.jsx'
import ProductCardExercise from './3.4.1_JSX-Mastery-and-Component-Basics/exercise01_3.4.1.jsx'
import UserDashboard from './3.4.1_JSX-Mastery-and-Component-Basics/exercise02_3.4.1.jsx'
import WhatAreProps from './3.4.2_Props-and-Component-Communication/example01_WhatAreProps.jsx'
import PassingDataTypes from './3.4.2_Props-and-Component-Communication/example02_PassingDataTypes.jsx'
import PropsDestructuring from './3.4.2_Props-and-Component-Communication/example03_PropsDestructuring.jsx'
import DefaultValues from './3.4.2_Props-and-Component-Communication/example04_DefaultValues.jsx'
import ProductList from './3.4.2_Props-and-Component-Communication/example05_ProductCard.jsx'
import MenuApp from './3.4.2_Props-and-Component-Communication/exercise01_3.4.2/MenuApp.jsx'

function Section({ title, children }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
      <hr />
    </section>
  )
}

function App() {
  return (
    <div>
      <Section title="3.4.1 Example 01: JSX Fundamental Rules"><JSXFundamentalRules /></Section>
      <Section title="3.4.1 Example 02: Embedding Expressions"><EmbeddingExpressions /></Section>
      <Section title="3.4.1 Example 03: Conditional Rendering"><ConditionalRendering /></Section>
      <Section title="3.4.1 Example 04: Array Rendering"><ArrayRendering /></Section>
      <Section title="3.4.1 Example 05: Styling Approaches"><StylingApproaches /></Section>
      <Section title="3.4.1 Example 06: Functional Components"><FunctionalComponents /></Section>
      <Section title="3.4.1 Example 07: Component With Props"><ComponentWithProps /></Section>
      <Section title="3.4.1 Example 08: Layout Components"><LayoutComponents /></Section>
      <Section title="3.4.1 Exercise 01: Product Card"><ProductCardExercise /></Section>
      <Section title="3.4.1 Exercise 02: User Dashboard"><UserDashboard /></Section>
      <Section title="3.4.2 Example 01: What Are Props"><WhatAreProps /></Section>
      <Section title="3.4.2 Example 02: Passing Data Types"><PassingDataTypes /></Section>
      <Section title="3.4.2 Example 03: Props Destructuring"><PropsDestructuring /></Section>
      <Section title="3.4.2 Example 04: Default Values"><DefaultValues /></Section>
      <Section title="3.4.2 Example 05: Product Card"><ProductList /></Section>
      <Section title="3.4.2 Exercise 01: Restaurant Menu"><MenuApp /></Section>
    </div>
  )
}

export default App
