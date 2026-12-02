// Exercise 03 (2.3): PersonalInfo component moved into the src/components folder, with its own CSS file
import './PersonalInfo.css'

function PersonalInfo() {
  const name = "Redza Muhammad"
  const favouriteLanguage = "JavaScript"
  const hobbies = ["Gaming", "Riding", "Coding"]
  const now = new Date()

  return (
    <div className="personal-info">
      <img
        className="personal-info-image"
        src="https://avatars.githubusercontent.com/u/262934419?v=4"
        alt="Profile picture"
      />
      <h1 className="personal-info-name">{name}</h1>
      <p>My favourite programming language is {favouriteLanguage}</p>
      <h3>My hobbies:</h3>
      <ul className="personal-info-hobbies">
        {hobbies.map((hobby, index) => (
          <li key={index}>{hobby}</li>
        ))}
      </ul>
      <p className="personal-info-time">
        {now.toLocaleDateString()} {now.toLocaleTimeString()}
      </p>
    </div>
  )
}

export default PersonalInfo
