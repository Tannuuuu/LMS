import { Link } from "react-router-dom"
import { modules, type AddedLink, type Student, type Submission } from "../assets/assets"
import ProjectStrip from "../components/ProjectStrip"
import StatusBadge from "../components/StatusBadge"
import { formatDate, getReport, isClassOver, withLinks, type ModuleRow } from "../helpers"

type Props = {
  student: Student
  submissions: Submission[]
  links: AddedLink[]
}

// One short line that tells the student why this is next
const nextMessage = (row: ModuleRow) => {
  if (row.status === "changes_requested") return "Your mentor asked for a few changes. Read the feedback and send it again."
  if (row.status === "late") return "This was due already, but you can still send it. Start today."
  return `Due ${formatDate(row.module.assignment!.dueAt)}`
}

const StudentHome = ({ student, submissions, links }: Props) => {
  const report = getReport(student.id, submissions)
  const nextClass = modules.map((m) => withLinks(m, links)).find((m) => m.liveClass.joinUrl && !isClassOver(m.liveClass))

  // Modules that are not open yet cannot be clicked
  const moduleRow = ({ module, status }: ModuleRow) => {
    const content = (
      <>
        <span className="module-number">{module.number}</span>
        <span className="module-body">
          <span className="block font-medium">{module.title}</span>
          <span className="block small muted">{module.summary}</span>
        </span>
        {module.isOpen && <StatusBadge status={status} />}
      </>
    )
    return module.isOpen ? (
      <Link key={module.id} to={`/student/module/${module.id}`} className="module-row">{content}</Link>
    ) : (
      <div key={module.id} className="module-row locked">{content}</div>
    )
  }

  return (
    <div className="stack">
      <h1>{report.next ? "Do this next" : "You are all caught up"}</h1>

      {report.next ? (
        <section className="card card-next stack">
          <div className="row between">
            <span className="small muted">Module {report.next.module.number}: {report.next.module.title}</span>
            <StatusBadge status={report.next.status} />
          </div>
          <div>
            <h2 className="next-title">{report.next.module.assignment?.title}</h2>
            <p className="mt-1">{nextMessage(report.next)}</p>
          </div>
          <Link to={`/student/module/${report.next.module.id}`} className="btn justify-self-start">Open this project</Link>
        </section>
      ) : (
        <section className="card card-next">
          <p>Nothing to send right now. Your next module opens soon.</p>
        </section>
      )}

      <div className="grid grid-wide">
        <section className="card">
          <p className="stat-label">Your progress</p>
          <p className="stat-value mt-1 mb-4">{report.approved.length} of {report.rows.length} <span className="stat-unit">projects approved</span></p>
          <ProjectStrip rows={report.rows} legend />
        </section>

        {nextClass && (
          <section className="card flex flex-col items-start justify-between gap-4">
            <div>
              <p className="stat-label">Next live class</p>
              <h3 className="mt-1">{nextClass.title}</h3>
              <p>{formatDate(nextClass.liveClass.startsAt)}</p>
            </div>
            <a href={nextClass.liveClass.joinUrl!} target="_blank" rel="noreferrer" className="btn btn-outline">Join class</a>
          </section>
        )}
      </div>

      <h2 className="mt-6">All modules</h2>
      <div className="list">{report.rows.filter((row) => row.module.isOpen).map(moduleRow)}</div>

      <h3 className="mt-2 muted">Coming soon</h3>
      <div className="list">{report.rows.filter((row) => !row.module.isOpen).map(moduleRow)}</div>
    </div>
  )
}

export default StudentHome
