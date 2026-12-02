// Exercise 04: JSX error fixing - fix the JSX errors in the provided code
//
// Provided (broken) code:
//   function BrokenComponent() {
//     const message = "Hello World"
//     return (
//       <div>
//         <h1>Welcome</h1>
//         <p>Message: {message}</p>
//         <img src="logo.png" alt="Logo">          <- error 1: img must be self-closing
//         <div class="container">                  <- error 2: use className instead of class
//           <span>Item 1</span>
//           <span>Item 2</span>
//         </div>
//       </div>
//     )
//   }
//
// Fixed code:
function BrokenComponent() {
  const message = "Hello World"

  return (
    <div>
      <h1>Welcome</h1>
      <p>Message: {message}</p>
      <img src="/favicon.svg" alt="Logo" />
      <div className="container">
        <span>Item 1</span>
        <span>Item 2</span>
      </div>
    </div>
  )
}

export default BrokenComponent
