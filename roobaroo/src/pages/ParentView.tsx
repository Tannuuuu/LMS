import { students, type Submission } from "../assets/assets"
import ProjectCard from "../components/ProjectCard"
import StatusBadge from "../components/StatusBadge"
import { getReport } from "../helpers"

type Props = {
  studentId: string
  submissions: Submission[]
}

// Read only: this page has no buttons or forms that change anything
const ParentView = ({ studentId, submissions }: Props) => {
  const student = students.find((s) => s.id === studentId)
  if (!student) return null

  const report = getReport(studentId, submissions)
  const firstName = student.name.split(" ")[0]
  const toCatchUp = [...report.toFix, ...report.late]
  const projects = report.rows.filter((row) => row.submission)
  const classes = report.rows.filter((row) => row.attended !== undefined)

  return (
    <div className="stack">
      <div>
        <h1>How {firstName} is doing</h1>
        <p className="muted">Grade {student.grade}, {student.school}</p>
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

      <div className="grid grid-2">
        <section className="card">
          <p className="stat-label">Progress</p>
          <p className="stat-value mb-3">{report.approved.length} of {report.rows.length} projects approved</p>
          <div className="progress"><span style={{ width: `${report.percent}%` }} /></div>
        </section>

        <section className="card">
          <p className="stat-label">Live classes</p>
          <p className="stat-value mb-3">{report.attendedClasses.length} of {classes.length} attended</p>
          {classes.map(({ module, attended }) => (
            <div key={module.id} className="row between py-1">
              <span>{module.title}</span>
              <span className={`badge ${attended ? "badge-green" : "badge-red"}`}>{attended ? "Attended" : "Missed"}</span>
            </div>
          ))}
        </section>
      </div>

      <h2 className="mt-4">Projects and feedback ({projects.length})</h2>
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
