// Example 06: Creating functional components - function declaration, arrow function and arrow function with implicit return

// Method 1: Function declaration
function WelcomeDeclaration() {
  return <h1>Hello, World!</h1>
}

// Method 2: Arrow function
const WelcomeArrow = () => {
  return <h1>Hello, World!</h1>
}

// Method 3: Arrow function (implicit return)
const WelcomeImplicit = () => <h1>Hello, World!</h1>

function FunctionalComponents() {
  return (
    <div>
      <WelcomeDeclaration />
      <WelcomeArrow />
      <WelcomeImplicit />
    </div>
  )
}

export default FunctionalComponents
