// Exercise 02: Basic JSX practice - PersonalInfo component with name, favourite language, 3 hobbies, current date and time and an online image
function PersonalInfo() {
  const name = "Redza Muhammad"
  const favouriteLanguage = "JavaScript"
  const hobbies = ["Gaming", "Riding", "Coding"]
  const now = new Date()

  return (
    <div>
      <h1>{name}</h1>
      <p>My favourite programming language is {favouriteLanguage}</p>
      <h3>My hobbies:</h3>
      <ul>
        {hobbies.map((hobby, index) => (
          <li key={index}>{hobby}</li>
        ))}
      </ul>
      <p>Current date and time: {now.toLocaleDateString()} {now.toLocaleTimeString()}</p>
      <img
        src="https://avatars.githubusercontent.com/u/262934419?v=4"
        alt="Profile picture"
        width="150"
      />
    </div>
  )
}

export default PersonalInfo
