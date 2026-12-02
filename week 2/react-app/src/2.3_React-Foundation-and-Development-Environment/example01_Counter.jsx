// Example 01: React vs traditional JavaScript - the same counter written the React way
//
// Traditional JavaScript (you update the page yourself):
//   document.getElementById('counter').innerHTML = count;
//   document.getElementById('button').addEventListener('click', increment);
//
// React (you describe what the page should look like, React updates it):
import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)
  return (
    <div>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  )
}

export default Counter
