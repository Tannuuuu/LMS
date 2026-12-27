import { useState, type FormEvent } from "react"
import toast from "react-hot-toast"
import { modules, type AddedLink } from "../assets/assets"
import { isClassOver } from "../helpers"

const AddLinkForm = ({ onAdd }: { onAdd: (link: AddedLink) => void }) => {
  const [type, setType] = useState<AddedLink["type"]>("recording")
  const [moduleId, setModuleId] = useState("")
  const [title, setTitle] = useState("")
  const [url, setUrl] = useState("")

  const isMaterial = type !== "class" && type !== "recording"
  // A class that is over does not need a new join link
  const choices = modules.filter((m) => m.isOpen && (type !== "class" || !isClassOver(m.liveClass)))

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (isMaterial && !title.trim()) {
      toast.error("Please add a name for this material.")
      return
    }
    onAdd({ moduleId, type, title: title.trim(), url: url.trim() })
    toast.success("Added. Students can see it now.")
    setTitle("")
    setUrl("")
  }

  return (
    <form onSubmit={handleSubmit} className="card stack">
      <div className="grid grid-2">
        <div className="field">
          <label htmlFor="link-type">What are you adding?</label>
          <select id="link-type" className="input" value={type}
            onChange={(e) => { setType(e.target.value as AddedLink["type"]); setModuleId("") }}>
            <option value="recording">Recording</option>
            <option value="class">Live class link</option>
            <option value="slides">Slides</option>
            <option value="notes">Notes</option>
            <option value="tool">Tool link</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="link-module">Module</label>
          <select id="link-module" className="input" required value={moduleId} onChange={(e) => setModuleId(e.target.value)}>
            <option value="">Choose a module</option>
            {choices.map((m) => <option key={m.id} value={m.id}>Module {m.number}: {m.title}</option>)}
          </select>
        </div>
      </div>
      {isMaterial && (
        <div className="field">
          <label htmlFor="link-title">Name students will see</label>
          <input id="link-title" className="input" required maxLength={80}
            value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
      )}
      <div className="field">
        <label htmlFor="link-url">Link</label>
        <input id="link-url" type="url" className="input" required placeholder="https://"
          pattern="https?://.+" title="The link should start with https://"
          value={url} onChange={(e) => setUrl(e.target.value)} />
      </div>
      <button type="submit" className="btn justify-self-start">Add to module</button>
    </form>
  )
}

export default AddLinkForm
