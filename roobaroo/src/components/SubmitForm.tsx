import { useState, type FormEvent } from "react"
import toast from "react-hot-toast"
import type { Submission } from "../assets/assets"

type Props = {
  oldSubmission?: Submission // filled in when the student is fixing a project
  onSend: (title: string, link: string, note: string) => void
}

const SubmitForm = ({ oldSubmission, onSend }: Props) => {
  const [title, setTitle] = useState(oldSubmission?.title ?? "")
  const [link, setLink] = useState(oldSubmission?.link ?? "")
  const [note, setNote] = useState(oldSubmission?.note ?? "")

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !note.trim()) {
      toast.error("Please add a title and a short note.")
      return
    }
    onSend(title.trim(), link.trim(), note.trim())
    toast.success("Project sent")
  }

  return (
    <form onSubmit={handleSubmit} className="stack">
      <div className="field">
        <label htmlFor="title">Project title</label>
        <input id="title" className="input" required maxLength={80}
          value={title} onChange={(e) => setTitle(e.target.value)} />
      </div>
      <div className="field">
        <label htmlFor="link">Link to your project</label>
        <input id="link" type="url" className="input" required placeholder="https://"
          pattern="https?://.+" title="The link should start with https://"
          value={link} onChange={(e) => setLink(e.target.value)} />
        <p className="small muted">Make sure anyone with the link can open it.</p>
      </div>
      <div className="field">
        <label htmlFor="note">Short note: what did you make?</label>
        <textarea id="note" className="input" required maxLength={400}
          value={note} onChange={(e) => setNote(e.target.value)} />
      </div>
      <button type="submit" className="btn sm:justify-self-start">{oldSubmission ? "Send again" : "Send my project"}</button>
    </form>
  )
}

export default SubmitForm
