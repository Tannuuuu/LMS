import { useState, type FormEvent } from "react"
import { XIcon } from "lucide-react"
import { users, type Role, type User } from "../assets/assets"

type Props = {
  onLogin: (user: User) => void
  onClose: () => void
}

const demoRoles: { role: Role; label: string }[] = [
  { role: "student", label: "Student" },
  { role: "parent", label: "Parent" },
  { role: "admin", label: "Admin" },
]

const AuthModal = ({ onLogin, onClose }: Props) => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault() // stop the browser from reloading the page
    const user = users.find((u) => u.email === email.trim().toLowerCase() && u.password === password)
    if (user) onLogin(user)
    else setError("That email or password is not right. Try again.")
  }

  // Fill the form with the first login of that role.
  const fillDemo = (role: Role) => {
    const demo = users.find((u) => u.role === role)
    if (!demo) return
    setEmail(demo.email)
    setPassword(demo.password)
    setError("")
  }

  return (
    <div className="modal-backdrop" onKeyDown={(e) => e.key === "Escape" && onClose()}>
      <div className="modal-card" role="dialog" aria-modal="true" aria-label="Log in">
        <img src="/logo.svg" alt="roobaroo.ai" className="h-8 mx-auto mb-6 mt-2" />
        <button type="button" onClick={onClose} aria-label="Close" className="absolute top-3 right-3 p-3 rounded-md cursor-pointer">
          <XIcon className="size-5"/>
        </button>

        <form onSubmit={handleSubmit} className="stack">
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" className="input" autoComplete="username" required autoFocus
              value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input id="password" type="password" className="input" autoComplete="current-password" required
              value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          {error && <p className="error" role="alert">{error}</p>}
          <button type="submit" className="btn btn-block">Log in</button>
        </form>

        <p className="small muted mt-6 mb-2">Just looking? Fill in a demo login:</p>
        <div className="grid grid-cols-3 gap-2">
          {demoRoles.map(({ role, label }) => (
            <button key={role} type="button" className="btn btn-outline px-2" onClick={() => fillDemo(role)}>
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AuthModal
