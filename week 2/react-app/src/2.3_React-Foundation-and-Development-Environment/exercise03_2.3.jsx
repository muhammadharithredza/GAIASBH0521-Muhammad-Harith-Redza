// Exercise 03: Project structure exploration - PersonalInfo moved to src/components (with its own CSS file), then imported and used here
import PersonalInfo from '../components/PersonalInfo.jsx'

function ProjectStructure() {
  return (
    <div>
      <PersonalInfo />
    </div>
  )
}

export default ProjectStructure
