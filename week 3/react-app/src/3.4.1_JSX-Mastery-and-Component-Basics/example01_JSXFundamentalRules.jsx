// Example 01: JSX fundamental rules - single parent element (or Fragment), self-closing tags, camelCase attributes
function JSXFundamentalRules() {
  const handleClick = () => {
    console.log("Button clicked")
  }

  // ❌ Wrong - multiple root elements:
  //   return (
  //     <h1>Title</h1>
  //     <p>Description</p>
  //   );
  //
  // ❌ Wrong - tags not closed:  <img src="image.jpg">  <input type="text">  <br>
  // ❌ Wrong - HTML attributes:  <div class="container" onclick="handleClick()">

  // ✅ Correct - single parent (a React Fragment <>...</> also works)
  return (
    <>
      <div>
        <h1>Title</h1>
        <p>Description</p>
      </div>

      {/* ✅ Correct - self-closing tags */}
      <img src="/favicon.svg" alt="Vite logo" />
      <input type="text" />
      <br />

      {/* ✅ Correct - JSX attributes use camelCase */}
      <div className="container" onClick={handleClick}>
        <button>Click me</button>
      </div>
    </>
  )
}

export default JSXFundamentalRules
