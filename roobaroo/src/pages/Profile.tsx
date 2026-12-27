import { Link } from "react-router-dom"
import { students, type Submission } from "../assets/assets"
import ProjectCard from "../components/ProjectCard"
import { getReport } from "../helpers"

type Props = {
  studentId: string
  submissions: Submission[]
}

const Profile = ({ studentId, submissions }: Props) => {
  const student = students.find((s) => s.id === studentId)
  if (!student) return null

  const projects = getReport(studentId, submissions).rows.filter((row) => row.submission)
  const initials = student.name.split(" ").map((word) => word[0]).join("")

  return (
    <div className="stack">
      <section className="card flex items-center gap-4">
        <span className="avatar avatar-large">{initials}</span>
        <div>
          <h1>{student.name}</h1>
          <p className="muted">Grade {student.grade}, {student.school}</p>
          {student.bio && <p className="mt-2">{student.bio}</p>}
          <div className="flex flex-wrap gap-2 mt-3">
            {student.interests.map((interest) => (
              <span key={interest} className="badge badge-purple">{interest}</span>
            ))}
          </div>
        </div>
      </section>

      <h2 className="mt-4">My projects ({projects.length})</h2>
      {projects.length === 0 && (
        <div className="card empty">
          <p className="mb-4">Your projects will show up here once you send one.</p>
          <Link to="/student" className="btn">Find my next project</Link>
        </div>
      )}
      <div className="grid grid-2">
        {projects.map(({ module, submission }) => (
          <ProjectCard key={module.id} submission={submission!} moduleName={`Module ${module.number}: ${module.title}`} />
        ))}
      </div>
    </div>
  )
}

export default Profile
