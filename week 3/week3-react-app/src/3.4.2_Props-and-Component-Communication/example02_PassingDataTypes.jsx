// Example 02: Passing different data types as props - string, number, boolean, array, object, function and JSX elements

function UserCard({ user }) {
  return (
    <div>
      <h3>{user.name}</h3>
      <p>ID: {user.id}</p>
      <p>Email: {user.email}</p>
    </div>
  )
}

function Button({ onClick }) {
  return <button onClick={onClick}>Click me</button>
}

function Modal({ header, content }) {
  return (
    <div style={{ border: '1px solid gray', padding: '10px' }}>
      {header}
      {content}
    </div>
  )
}

function SkillList({ title, years, isAvailable, skills }) {
  return (
    <div>
      <h3>{title} ({years} years)</h3>
      <p>{isAvailable ? "Available" : "Not available"}</p>
      <ul>
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </div>
  )
}

function PassingDataTypes() {
  const handleClick = () => {
    console.log("Button clicked")
  }

  return (
    <div>
      {/* Strings, numbers, booleans and arrays */}
      <SkillList title="Developer" years={3} isAvailable={true} skills={["React", "CSS"]} />

      {/* Objects */}
      <UserCard
        user={{
          id: 1,
          name: 'John',
          email: 'john@example.com'
        }}
      />

      {/* Functions */}
      <Button onClick={handleClick} />

      {/* JSX Elements */}
      <Modal
        header={<h2>Warning</h2>}
        content={<p>Are you sure?</p>}
      />
    </div>
  )
}

export default PassingDataTypes
