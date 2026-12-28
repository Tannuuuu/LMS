import type { ModuleRow, ModuleStatus } from "../helpers"

// The order used in the line of text under the strip
const parts: { status: ModuleStatus; text: string }[] = [
  { status: "approved", text: "approved" },
  { status: "submitted", text: "in review" },
  { status: "changes_requested", text: "to fix" },
  { status: "late", text: "late" },
  { status: "to_do", text: "to do" },
  { status: "coming_soon", text: "not open yet" },
]

type Props = {
  rows: ModuleRow[]
  legend?: boolean // show the words under the strip
}

// Ten small blocks, one for each project. The colour shows how that project is going.
const ProjectStrip = ({ rows, legend }: Props) => {
  const counts = parts
    .map((part) => ({ ...part, count: rows.filter((row) => row.status === part.status).length }))
    .filter((part) => part.count > 0)

  return (
    <div>
      <div className="strip" role="img" aria-label={counts.map((c) => `${c.count} ${c.text}`).join(", ")}>
        {rows.map((row) => <span key={row.module.id} className={`block-${row.status}`} />)}
      </div>
      {legend && (
        <ul className="strip-legend" aria-hidden="true">
          {counts.map((c) => (
            <li key={c.status}><span className={`block-${c.status}`} />{c.count} {c.text}</li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default ProjectStrip
