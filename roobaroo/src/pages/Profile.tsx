import { useState } from "react"
import { Link } from "react-router-dom"
import type { Student, Submission } from "../assets/assets"
import ProfileForm from "../components/ProfileForm"
import ProjectCard from "../components/ProjectCard"
import { getReport } from "../helpers"

type Props = {
  student: Student
  submissions: Submission[]
  onSave: (student: Student) => void
}

const Profile = ({ student, submissions, onSave }: Props) => {
  // The first visit opens the form. After that, the Edit button does.
  const [editing, setEditing] = useState(!student.profileMade)

  const projects = getReport(student.id, submissions).rows.filter((row) => row.submission)
  const initials = student.name.split(/\s+/).slice(0, 2).map((word) => word[0]).join("")

  return (
    <div className="stack">
      {editing ? (
        <section className="card stack">
          <div>
            <h1>{student.profileMade ? "Edit your profile" : "Make your profile"}</h1>
            {!student.profileMade && <p className="muted">We filled in what we know. Change anything you like.</p>}
          </div>
          <ProfileForm student={student} onSave={(profile) => { onSave(profile); setEditing(false) }} />
        </section>
      ) : (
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
            <button type="button" className="btn btn-outline mt-4" onClick={() => setEditing(true)}>Edit profile</button>
          </div>
        </section>
      )}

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
