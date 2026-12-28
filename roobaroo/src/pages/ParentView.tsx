import { MessageCircleIcon } from "lucide-react"
import { MENTOR_WHATSAPP, type Student, type Submission } from "../assets/assets"
import ProjectCard from "../components/ProjectCard"
import ProjectStrip from "../components/ProjectStrip"
import StatusBadge from "../components/StatusBadge"
import { getReport } from "../helpers"

type Props = {
  student: Student
  submissions: Submission[]
}

// Read only: this page has no buttons or forms that change anything
const ParentView = ({ student, submissions }: Props) => {
  const report = getReport(student.id, submissions)
  const firstName = student.name.split(" ")[0]
  const message = encodeURIComponent(`Hello, I am the parent of ${student.name}. I would like to talk about how ${firstName} is doing.`)
  const toCatchUp = [...report.toFix, ...report.late]
  const projects = report.rows.filter((row) => row.submission)
  const classes = report.rows.filter((row) => row.attended !== undefined)

  return (
    <div className="stack">
      <div className="row between">
        <div>
          <h1>How {firstName} is doing</h1>
          <p className="muted">Grade {student.grade}, {student.school}</p>
        </div>
        <a href={`https://wa.me/${MENTOR_WHATSAPP}?text=${message}`} target="_blank" rel="noreferrer" className="btn btn-outline">
          <MessageCircleIcon className="size-4"/> Talk to {firstName}'s mentor
        </a>
      </div>

      <section className="card card-next stack">
        {report.needsHelp ? (
          <>
            <h2>{firstName} has some work to catch up on</h2>
            {toCatchUp.map(({ module, status }) => (
              <div key={module.id} className="row between">
                <span>Module {module.number}: {module.assignment?.title}</span>
                <StatusBadge status={status} />
              </div>
            ))}
            <p>You can help by asking {firstName} to show you this work.</p>
          </>
        ) : (
          <>
            <h2>{firstName} is on track</h2>
            <p>There is no late work right now.</p>
          </>
        )}
      </section>

      <div className="grid grid-wide">
        <section className="card">
          <p className="stat-label">Progress</p>
          <p className="stat-value mt-1 mb-4">{report.approved.length} of {report.rows.length} <span className="stat-unit">projects approved</span></p>
          <ProjectStrip rows={report.rows} legend />
        </section>

        <section className="card">
          <p className="stat-label">Live classes</p>
          <p className="stat-value mt-1 mb-3">{report.attendedClasses.length} of {classes.length} <span className="stat-unit">attended</span></p>
          {classes.map(({ module, attended }) => (
            <div key={module.id} className="row between py-1">
              <span>{module.title}</span>
              <span className={`badge ${attended ? "badge-green" : "badge-red"}`}>{attended ? "Attended" : "Missed"}</span>
            </div>
          ))}
        </section>
      </div>

      <h2 className="mt-6">Projects and feedback ({projects.length})</h2>
      {projects.length === 0 && <div className="card empty">{firstName} has not sent a project yet.</div>}
      <div className="grid grid-2">
        {projects.map(({ module, submission }) => (
          <ProjectCard key={module.id} submission={submission!} moduleName={`Module ${module.number}: ${module.title}`} />
        ))}
      </div>
    </div>
  )
}

export default ParentView
