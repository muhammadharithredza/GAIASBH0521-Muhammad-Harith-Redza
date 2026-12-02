// Example 1: React Event System Overview - log the SyntheticEvent, the native event, the event type and the target
function Button() {
  const handleClick = (event) => {
    console.log('SyntheticEvent:', event)
    console.log('Native Event:', event.nativeEvent)
    console.log('Event type:', event.type)
    console.log('Target element:', event.target)
  }

  return <button onClick={handleClick}>Click me (open the console)</button>
}

export default Button
