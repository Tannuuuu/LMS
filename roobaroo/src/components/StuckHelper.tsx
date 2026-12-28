import { useEffect, useRef, useState } from "react"
import { MicIcon, SquareIcon, XIcon } from "lucide-react"
import { useMatch } from "react-router-dom"
import { exampleQuestions, modules, type HelpRequest, type Module, type Student } from "../assets/assets"
import Orb, { type OrbMood } from "./Orb"

type Props = {
  student: Student
  nextModule?: Module
  request?: HelpRequest // what the student has already asked, if anything
  onAsk: (moduleId: string | undefined, text: string) => void
  onSolved: () => void
}

// The browser's own speech to text. TypeScript does not know it yet, so we describe the parts we use.
type Speech = {
  lang: string
  interimResults: boolean
  onresult: (event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void
  onerror: () => void
  onend: () => void
  start: () => void
  stop: () => void
  abort: () => void
}
type SpeechWindow = { SpeechRecognition?: new () => Speech; webkitSpeechRecognition?: new () => Speech }
const { SpeechRecognition, webkitSpeechRecognition } = window as unknown as SpeechWindow
const BrowserSpeech = SpeechRecognition ?? webkitSpeechRecognition

const StuckHelper = ({ student, nextModule, request, onAsk, onSolved }: Props) => {
  const [open, setOpen] = useState(false)
  const [text, setText] = useState("")
  const [tip, setTip] = useState<(typeof exampleQuestions)[number] | null>(null)
  const [listening, setListening] = useState(false)
  const [error, setError] = useState("")
  const speech = useRef<Speech | null>(null)

  // Turn the mic off if this disappears, for example on log out
  useEffect(() => () => speech.current?.abort(), [])

  // Help with the module that is open now. On other pages, help with the next one.
  const openId = useMatch("/student/module/:id")?.params.id
  const module = modules.find((m) => m.id === openId && m.isOpen) ?? nextModule

  const listen = () => {
    if (!BrowserSpeech) return
    if (listening) {
      speech.current?.stop()
      return
    }
    const mic = new BrowserSpeech()
    mic.lang = "en-IN"
    mic.interimResults = true // show the words while the student is speaking
    mic.onresult = ({ results }) => setText(Array.from(results, (r) => r[0].transcript).join(""))
    mic.onerror = () => setError("I could not hear you. Try again, or type it.")
    mic.onend = () => setListening(false)
    speech.current = mic
    setError("")
    setListening(true)
    mic.start()
  }

  const close = () => {
    speech.current?.abort()
    setOpen(false)
    setTip(null)
    setError("")
  }

  const send = () => {
    if (!text.trim()) {
      setError("Say or type what is wrong first.")
      return
    }
    speech.current?.abort()
    onAsk(module?.id, text.trim())
    setText("")
    setError("")
  }

  const mood: OrbMood = listening ? "listening" : error ? "error" : request ? "sent" : "idle"

  return (
    <>
      {open && (
        <section aria-label="Help with your project" className="helper stack" onKeyDown={(e) => e.key === "Escape" && close()}>
          <button type="button" onClick={close} aria-label="Close help" className="absolute top-2 right-2 p-3 cursor-pointer">
            <XIcon className="size-4.5"/>
          </button>

          {request?.reply ? (
            <>
              <h2 className="pr-10">A tip from your mentor</h2>
              {request.text && <p className="muted wrap-anywhere">You said: {request.text}</p>}
              <p className="feedback wrap-anywhere">{request.reply}</p>
              <div className="row">
                <button type="button" className="btn" onClick={() => { onSolved(); close() }}>Got it</button>
                <button type="button" className="btn btn-outline" onClick={onSolved}>Still stuck</button>
              </div>
            </>
          ) : request ? (
            <>
              <h2 className="pr-10">Your mentor knows you are stuck</h2>
              <p className="feedback wrap-anywhere">{request.text}</p>
              <p className="muted">While you wait, try one small part you can do on your own.</p>
              <button type="button" className="btn" onClick={onSolved}>I fixed it</button>
            </>
          ) : tip ? (
            <>
              <h2 className="pr-10">{tip.question}</h2>
              <p>{tip.tip}</p>
              <div className="row">
                <button type="button" className="btn" onClick={close}>That helped</button>
                <button type="button" className="btn btn-outline" onClick={() => { setText(tip.question); setTip(null) }}>Still stuck</button>
              </div>
            </>
          ) : (
            <>
              <div className="pr-10">
                <h2>What is stopping you, {student.name.split(" ")[0]}?</h2>
                {module?.assignment && <p className="small muted">Your project: {module.assignment.title}</p>}
              </div>
              {BrowserSpeech && (
                <button type="button" className="btn" onClick={listen}>
                  {listening ? <><SquareIcon className="size-4"/> Stop</> : <><MicIcon className="size-4"/> Say it</>}
                </button>
              )}
              <div className="field">
                <label htmlFor="stuck">{BrowserSpeech ? "Or type it" : "Type it here"}</label>
                <textarea id="stuck" className="input" maxLength={300} placeholder="My model thinks every photo is a cat"
                  value={text} onChange={(e) => setText(e.target.value)} />
              </div>
              {error && <p className="error" role="alert">{error}</p>}
              <button type="button" className="btn btn-outline" disabled={listening} onClick={send}>Ask my mentor</button>
              <div>
                <p className="small muted mb-2">Quick fixes for common problems</p>
                <div className="flex flex-wrap gap-2">
                  {exampleQuestions.map((example) => (
                    <button key={example.question} type="button" className="chip" onClick={() => { speech.current?.abort(); setError(""); setTip(example) }}>
                      {example.question}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </section>
      )}

      <button type="button" className="orb-button" aria-expanded={open} onClick={() => (open ? close() : setOpen(true))}>
        <span className="orb-ring"><Orb mood={mood} /></span>
        <span className="orb-label">{listening ? "Listening" : request?.reply ? "Tip from mentor" : request ? "Message sent" : "Stuck? Say it"}</span>
      </button>
      <div className="h-24" /> {/* keeps the orb off the last thing on the page */}
    </>
  )
}

export default StuckHelper
