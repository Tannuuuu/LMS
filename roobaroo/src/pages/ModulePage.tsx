import { FileTextIcon, NotebookPenIcon, WrenchIcon } from "lucide-react"
import { Link, useParams } from "react-router-dom"
import type { AddedLink, Submission } from "../assets/assets"
import ProjectCard from "../components/ProjectCard"
import StatusBadge from "../components/StatusBadge"
import SubmitForm from "../components/SubmitForm"
import { formatDate, getReport, isClassOver, withLinks } from "../helpers"

type Props = {
  studentId: string
  submissions: Submission[]
  links: AddedLink[]
  onSubmit: (studentId: string, moduleId: string, title: string, link: string, note: string) => void
}

const materialIcons = { slides: FileTextIcon, notes: NotebookPenIcon, tool: WrenchIcon }

const ModulePage = ({ studentId, submissions, links, onSubmit }: Props) => {
  const { id } = useParams() // the last part of the address, for example "m2"
  const row = getReport(studentId, submissions).rows.find((r) => r.module.id === id)

  if (!row || !row.module.isOpen || !row.module.assignment) {
    return (
      <div className="empty">
        <p className="mb-4">This module is not open yet.</p>
        <Link to="/student" className="btn">Back to my modules</Link>
      </div>
    )
  }

  const { submission, status, attended } = row
  const { assignment } = row.module
  const module = withLinks(row.module, links)
  const { liveClass, recordingUrl } = module
  // Only YouTube videos can play on this page. Other links, like Zoom, open in a new tab.
  const videoId = recordingUrl?.includes("youtube.com/watch") && new URL(recordingUrl).searchParams.get("v")
  const canSend = !submission || status === "changes_requested"

  return (
    <div className="stack">
      <Link to="/student" className="py-2 justify-self-start">Back to my modules</Link>

      <div className="row between">
        <div>
          <p className="small muted">Module {module.number}</p>
          <h1>{module.title}</h1>
        </div>
        <StatusBadge status={status} />
      </div>
      <p>{module.summary}</p>
      {canSend && <a href="#project" className="btn justify-self-start">Go to my project</a>}

      <div className="grid grid-2">
        <section className="card stack content-start">
          <h2>Live class</h2>
          <p>{formatDate(liveClass.startsAt)} ({liveClass.durationMinutes} minutes)</p>
          {!isClassOver(liveClass) && liveClass.joinUrl && (
            <a href={liveClass.joinUrl} target="_blank" rel="noreferrer" className="btn btn-outline justify-self-start">Join class</a>
          )}
          {attended === true && <p className="muted">You were in this class.</p>}
          {attended === false && <p className="muted">You missed this class. Watch the recording to catch up.</p>}
        </section>

        <section className="card">
          <h2 className="mb-2">Learning materials</h2>
          {module.materials.map((material) => {
            const Icon = materialIcons[material.type]
            return (
              <a key={material.id} href={material.url} target="_blank" rel="noreferrer" className="material">
                <Icon className="icon"/> {material.title}
              </a>
            )
          })}
        </section>
      </div>

      <section className="card stack">
        <h2>Recording</h2>
        {recordingUrl ? (
          <>
            {videoId && (
              <iframe
                src={`https://www.youtube.com/embed/${videoId}`}
                title={`Recording: ${module.title}`}
                className="w-full max-w-2xl aspect-video rounded-lg"
                referrerPolicy="strict-origin-when-cross-origin"
                loading="lazy"
                allowFullScreen
              />
            )}
            <a href={recordingUrl} target="_blank" rel="noreferrer" className="justify-self-start py-2">Open the recording in a new tab</a>
          </>
        ) : (
          <p className="muted">The recording will appear here after class.</p>
        )}
      </section>

      <section id="project" className="stack scroll-mt-4">
        <div className="card stack">
          <h2>Your project: {assignment.title}</h2>
          <p>{assignment.brief}</p>
          <p className="font-medium text-(--text)">Due {formatDate(assignment.dueAt)}</p>
        </div>

        {submission && <ProjectCard submission={submission} moduleName="What you sent" />}

        {canSend && (
          <div className="card stack">
            <h2>{submission ? "Fix it and send again" : "Send your project"}</h2>
            <SubmitForm
              oldSubmission={submission}
              onSend={(title, link, note) => onSubmit(studentId, module.id, title, link, note)}
            />
          </div>
        )}
      </section>
    </div>
  )
}

export default ModulePage
