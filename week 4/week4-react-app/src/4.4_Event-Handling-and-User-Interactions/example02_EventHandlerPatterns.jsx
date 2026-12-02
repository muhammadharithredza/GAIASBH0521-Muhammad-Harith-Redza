// Example 2: Event Handler Patterns - inline arrow function, function reference, and inline function with a parameter
function EventHandlerPatterns() {
  const handleClick = (value) => {
    console.log('handleClick called with:', value)
  }

  return (
    <div>
      {/* 1. Inline arrow function (avoid for complex logic) */}
      <button onClick={() => console.log('clicked')}>Click</button>

      {/* 2. Function reference (preferred for simple handlers) - receives the event object */}
      <button onClick={handleClick}>Click</button>

      {/* 3. Inline function with parameters */}
      <button onClick={() => handleClick('parameter')}>Click</button>

      {/* 4. Bound method is only for class components: onClick={this.handleClick.bind(this)} */}
    </div>
  )
}

export default EventHandlerPatterns
