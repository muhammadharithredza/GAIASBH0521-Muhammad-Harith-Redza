// Example 05: JSX styling approaches - inline styles (JavaScript object) and CSS classes (className)
import './example05_StylingApproaches.css'

function StylingApproaches() {
  // Inline styles: properties are camelCase and values are strings
  const buttonStyle = {
    backgroundColor: '#007bff',
    color: 'white',
    padding: '10px 20px',
    border: 'none',
    borderRadius: '4px'
  }

  return (
    <div>
      <button style={buttonStyle}>
        Click Me (inline style)
      </button>
      <button className="primary-button">
        Click Me (CSS class)
      </button>
    </div>
  )
}

export default StylingApproaches
