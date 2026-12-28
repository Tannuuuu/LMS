import { useState } from "react"
import toast from "react-hot-toast"

type Props = {
  id: string // keeps the label tied to its own text box
  firstName: string
  urgent?: boolean // the first student on the list gets the purple button
  onSend: (tip: string) => void
}

// Starts as one button. Pressing it opens a small box for the mentor's tip.
const GuideForm = ({ id, firstName, urgent, onSend }: Props) => {
  const [open, setOpen] = useState(false)
  const [tip, setTip] = useState("")

  if (!open) {
    return <button type="button" className={`btn ${urgent ? "" : "btn-outline"}`} onClick={() => setOpen(true)}>Guide {firstName}</button>
  }

  const send = () => {
    if (!tip.trim()) {
      toast.error("Please write a tip first.")
      return
    }
    onSend(tip.trim())
    toast.success(`Tip sent to ${firstName}`)
    setTip("")
    setOpen(false)
  }

  return (
    <div className="stack w-full">
      <div className="field">
        <label htmlFor={`tip-${id}`}>Your tip for {firstName}</label>
        <textarea id={`tip-${id}`} className="input" maxLength={300} autoFocus placeholder="One small step they can try next"
          value={tip} onChange={(e) => setTip(e.target.value)} />
      </div>
      <div className="row">
        <button type="button" className="btn" onClick={send}>Send tip</button>
        <button type="button" className="btn btn-outline" onClick={() => setOpen(false)}>Cancel</button>
      </div>
    </div>
  )
}

export default GuideForm
