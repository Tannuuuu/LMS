import { Link } from "react-router-dom"
import { modules, students, type AddedLink, type Submission } from "../assets/assets"
import StatusBadge from "../components/StatusBadge"
import { formatDate, getReport, isClassOver, withLinks, type ModuleRow } from "../helpers"

type Props = {
  studentId: string
  submissions: Submission[]
  links: AddedLink[]
}

// One short line that tells the student why this is next
const nextMessage = (row: ModuleRow) => {
  if (row.status === "changes_requested") return "Your mentor asked for a few changes. Read the feedback and send it again."
  if (row.status === "late") return "This was due already, but you can still send it. Start today."
  return `Due ${formatDate(row.module.assignment!.dueAt)}`
}

const StudentHome = ({ studentId, submissions, links }: Props) => {
  const student = students.find((s) => s.id === studentId)
  const report = getReport(studentId, submissions)
  const nextClass = modules.map((m) => withLinks(m, links)).find((m) => m.liveClass.joinUrl && !isClassOver(m.liveClass))

  return (
    <div className="stack">
      <h1>Hi {student?.name.split(" ")[0]}</h1>

      {report.next ? (
        <section className="card card-next stack">
          <div className="row between">
            <h2>Do this next</h2>
            <StatusBadge status={report.next.status} />
          </div>
          <div>
            <h3>Module {report.next.module.number}: {report.next.module.assignment?.title}</h3>
            <p className="mt-1">{nextMessage(report.next)}</p>
          </div>
          <Link to={`/student/module/${report.next.module.id}`} className="btn justify-self-start">Open this project</Link>
        </section>
      ) : (
        <section className="card card-next">
          <h2>You are all caught up</h2>
          <p className="mt-1">Nothing to send right now. Your next module opens soon.</p>
        </section>
      )}

      <div className="grid grid-2">
        <section className="card">
          <p className="stat-label">Your progress</p>
          <p className="stat-value mb-3">{report.approved.length} of {report.rows.length} projects approved</p>
          <div className="progress"><span style={{ width: `${report.percent}%` }} /></div>
        </section>

        {nextClass && (
          <section className="card row between">
            <div>
              <p className="stat-label">Next live class</p>
              <h3>{nextClass.title}</h3>
              <p>{formatDate(nextClass.liveClass.startsAt)}</p>
            </div>
            <a href={nextClass.liveClass.joinUrl!} target="_blank" rel="noreferrer" className="btn btn-outline">Join class</a>
          </section>
        )}
      </div>

      <h2 className="mt-4">All modules</h2>
      {report.rows.map(({ module, status }) => {
        const content = (
          <>
            <span className="module-number">{module.number}</span>
            <span className="module-body">
              <span className="block font-semibold">{module.title}</span>
              <span className="block small muted">{module.summary}</span>
            </span>
            <StatusBadge status={status} />
          </>
        )
        // Modules that are not open yet cannot be clicked
        return module.isOpen ? (
          <Link key={module.id} to={`/student/module/${module.id}`} className={`module-row ${status === "approved" ? "done" : ""}`}>{content}</Link>
        ) : (
          <div key={module.id} className="module-row locked">{content}</div>
        )
      })}
    </div>
  )
}

export default StudentHome
