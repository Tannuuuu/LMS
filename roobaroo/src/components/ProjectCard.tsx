import type { ReactNode } from "react"
import { ExternalLinkIcon } from "lucide-react"
import type { Submission } from "../assets/assets"
import StatusBadge from "./StatusBadge"

type Props = {
  submission: Submission
  moduleName: string
  children?: ReactNode // extra content at the bottom, like the admin's review form
}

// One submitted project, with its feedback if there is any
const ProjectCard = ({ submission, moduleName, children }: Props) => {
  return (
    <div className="card stack">
      <div className="row between">
        <span className="small muted">{moduleName}</span>
        <StatusBadge status={submission.status} />
      </div>
      <div>
        <h3>{submission.title}</h3>
        <p className="muted mt-1 wrap-anywhere">{submission.note}</p>
      </div>
      {submission.feedback && (
        <div className="feedback">
          <p className="small font-semibold">Feedback from the mentor</p>
          <p>{submission.feedback}</p>
        </div>
      )}
      <a href={submission.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 py-2 font-semibold justify-self-start">
        Open project <ExternalLinkIcon className="size-4"/>
      </a>
      {children}
    </div>
  )
}

export default ProjectCard
