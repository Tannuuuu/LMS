import { modules, type AddedLink, type HelpRequest, type Student, type Submission } from "../assets/assets"
import AddLinkForm from "../components/AddLinkForm"
import GuideForm from "../components/GuideForm"
import ProjectCard from "../components/ProjectCard"
import ReviewForm from "../components/ReviewForm"
import { getReport, type ModuleRow } from "../helpers"

type Props = {
  students: Student[]
  helpRequests: HelpRequest[]
  submissions: Submission[]
  onReview: (submissionId: string, status: "approved" | "changes_requested", feedback: string) => void
  onAddLink: (link: AddedLink) => void
  onGuide: (studentId: string, moduleId: string | undefined, reply: string) => void
  onHelped: (studentId: string) => void
}

// Example: "Module 1, Module 2"
const moduleNames = (rows: ModuleRow[]) => rows.map((row) => `Module ${row.module.number}`).join(", ")

const AdminPanel = ({ students, submissions, helpRequests, onReview, onAddLink, onGuide, onHelped }: Props) => {
  const everyone = students.map((student) => {
    const report = getReport(student.id, submissions)
    const help = helpRequests.find((h) => h.studentId === student.id)
    const waiting = !!help && !help.reply // asked, but no tip sent yet
    return { student, report, help, waiting, needsHelp: waiting || report.needsHelp }
  })

  // Students waiting for a tip come first, then most late projects, then most missed classes.
  const helpList = everyone
    .filter((s) => s.needsHelp)
    .sort((a, b) =>
      Number(b.waiting) - Number(a.waiting) ||
      b.report.late.length - a.report.late.length ||
      b.report.missedClasses.length - a.report.missedClasses.length
    )

  // Whoever has waited longest comes first
  const toReview = submissions
    .filter((s) => s.status === "submitted")
    .sort((a, b) => a.submittedAt.localeCompare(b.submittedAt))

  return (
    <div className="stack">
      <h1>Who needs help today?</h1>

      {helpList.length === 0 && <p className="card empty">Everyone is on track.</p>}
      <div className="grid grid-3">
        {helpList.map(({ student, report, help, waiting }) => (
          <section key={student.id} className="card stack content-start">
            <div>
              <h2>{student.name}</h2>
              <p className="small muted">Grade {student.grade}</p>
            </div>
            <ul className="grid gap-2">
              {report.late.length > 0 && (
                <li><span className="badge badge-red">Late</span> {moduleNames(report.late)}</li>
              )}
              {report.toFix.length > 0 && (
                <li><span className="badge badge-amber">Needs changes</span> {moduleNames(report.toFix)}</li>
              )}
              {report.missedClasses.length > 0 && (
                <li><span className="badge">Missed class</span> {moduleNames(report.missedClasses)}</li>
              )}
            </ul>
            {help?.text && (
              <div className="feedback">
                <p className="small font-semibold">
                  Stuck{help.moduleId && ` on Module ${modules.find((m) => m.id === help.moduleId)?.number}`}
                </p>
                <p className="wrap-anywhere">{help.text}</p>
              </div>
            )}
            {help?.reply && <p className="small muted wrap-anywhere">Your last tip: {help.reply}</p>}
            <div className="row">
              <GuideForm id={student.id} firstName={student.name.split(" ")[0]}
                onSend={(tip) => onGuide(student.id, report.next?.module.id, tip)} />
              {waiting && <button type="button" className="btn btn-outline" onClick={() => onHelped(student.id)}>Mark as helped</button>}
            </div>
          </section>
        ))}
      </div>

      <h2 className="mt-4">Work to review ({toReview.length})</h2>
      {toReview.length === 0 && <p className="card empty">Nothing to review right now.</p>}
      <div className="grid grid-2">
        {toReview.map((submission) => {
          const student = students.find((s) => s.id === submission.studentId)
          const module = modules.find((m) => m.id === submission.moduleId)
          return (
            <ProjectCard key={submission.id} submission={submission} moduleName={`${student?.name}, Module ${module?.number}`}>
              <ReviewForm id={submission.id} onReview={(status, feedback) => onReview(submission.id, status, feedback)} />
            </ProjectCard>
          )
        })}
      </div>

      <h2 className="mt-4">All students</h2>
      <div className="card">
        <table className="table">
          <thead>
            <tr><th>Student</th><th>Projects approved</th><th>Classes attended</th><th>Status</th></tr>
          </thead>
          <tbody>
            {everyone.map(({ student, report, needsHelp }) => (
              <tr key={student.id}>
                <td className="font-semibold">{student.name}</td>
                <td data-label="Projects approved">
                  <span className="flex items-center gap-3">
                    <span className="progress"><span style={{ width: `${report.percent}%` }} /></span>
                    {report.approved.length} of {report.rows.length}
                  </span>
                </td>
                <td data-label="Classes attended">
                  {report.attendedClasses.length} of {report.attendedClasses.length + report.missedClasses.length}
                </td>
                <td data-label="Status">
                  {needsHelp
                    ? <span className="badge badge-red">Needs help</span>
                    : <span className="badge badge-green">On track</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mt-4">Add to a module</h2>
      <AddLinkForm onAdd={onAddLink} />
    </div>
  )
}

export default AdminPanel
