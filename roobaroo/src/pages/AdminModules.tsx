import { ChevronDownIcon } from "lucide-react"
import { modules, type AddedLink } from "../assets/assets"
import AddLinkForm from "../components/AddLinkForm"
import { formatDate, withLinks } from "../helpers"

type Props = {
  links: AddedLink[]
  onAddLink: (link: AddedLink) => void
}

// Everything students can see in each module, with a form to add more
const AdminModules = ({ links, onAddLink }: Props) => {
  // withLinks joins the sample content with the links the admin has added
  const allModules = modules.map((module) => withLinks(module, links))

  return (
    <div className="stack">
      <h1>Modules</h1>

      <h2>Add to a module</h2>
      <AddLinkForm onAdd={onAddLink} />

      <h2 className="mt-6">All modules</h2>
      <div className="list">
      {allModules.map(({ id, number, title, isOpen, liveClass, materials, recordingUrl, assignment }) => (
        // details opens and closes by itself, so it needs no state
        <details key={id} className="list-item group">
          <summary className="flex items-center gap-3 cursor-pointer">
            <span className="module-number">{number}</span>
            <span className="flex-1 min-w-0 font-medium">{title}</span>
            {!isOpen && <span className="badge">Coming soon</span>}
            <ChevronDownIcon className="size-4.5 shrink-0 group-open:rotate-180" />
          </summary>

          <div className="stack mt-4">
            <div>
              <h3>Live class</h3>
              <p>{formatDate(liveClass.startsAt)} ({liveClass.durationMinutes} minutes)</p>
              {liveClass.joinUrl && <a href={liveClass.joinUrl} target="_blank" rel="noreferrer" className="inline-block py-2">Open class link</a>}
            </div>

            {isOpen ? (
              <>
                <div>
                  <h3>Learning materials</h3>
                  {materials.map((material) => (
                    <a key={material.id} href={material.url} target="_blank" rel="noreferrer" className="material">
                      <span className="flex-1 min-w-0">{material.title}</span>
                      <span className="badge capitalize">{material.type}</span>
                    </a>
                  ))}
                </div>
                <div>
                  <h3>Recording</h3>
                  {recordingUrl
                    ? <a href={recordingUrl} target="_blank" rel="noreferrer" className="inline-block py-2">Open recording</a>
                    : <p className="muted">No recording yet</p>}
                </div>
                {assignment && (
                  <div>
                    <h3>Project: {assignment.title}</h3>
                    <p>{assignment.brief}</p>
                    <p className="muted">Due {formatDate(assignment.dueAt)}</p>
                  </div>
                )}
              </>
            ) : (
              <p className="muted">Content not added yet</p>
            )}
          </div>
        </details>
      ))}
      </div>
    </div>
  )
}

export default AdminModules
