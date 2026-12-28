import { useState } from "react"
import toast from "react-hot-toast"

type Props = {
  id: string // keeps each label tied to its own text box
  onReview: (status: "approved" | "changes_requested", feedback: string) => void
}

const ReviewForm = ({ id, onReview }: Props) => {
  const [feedback, setFeedback] = useState("")

  const send = (status: "approved" | "changes_requested") => {
    if (!feedback.trim()) {
      toast.error("Please write some feedback first.")
      return
    }
    onReview(status, feedback.trim())
    toast.success(status === "approved" ? "Project approved" : "Sent back for changes")
  }

  return (
    <div className="stack">
      <div className="field">
        <label htmlFor={`feedback-${id}`}>Your feedback</label>
        <textarea id={`feedback-${id}`} className="input" maxLength={400}
          placeholder="One thing that works, and one thing to try next"
          value={feedback} onChange={(e) => setFeedback(e.target.value)} />
      </div>
      <div className="row">
        <button type="button" className="btn btn-outline" onClick={() => send("approved")}>Approve</button>
        <button type="button" className="btn btn-quiet" onClick={() => send("changes_requested")}>Ask for changes</button>
      </div>
    </div>
  )
}

export default ReviewForm
