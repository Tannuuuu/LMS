import { useState, type FormEvent } from "react"
import { EyeIcon, EyeOffIcon, XIcon } from "lucide-react"
import { users, type Role, type User } from "../assets/assets"
import LoginFriends, { type Mood, type Watching } from "./LoginFriends"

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
  const [showPassword, setShowPassword] = useState(false)
  const [field, setField] = useState<Watching>("mouse") // the box the student is typing in
  const [filled, setFilled] = useState(false) // a demo login was just filled in
  const [leaving, setLeaving] = useState(false)

  // Fade out first, then do the next thing. The time matches the CSS.
  const fadeOut = (next: () => void) => {
    if (leaving) return
    setLeaving(true)
    setTimeout(next, 250)
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault() // stop the browser from reloading the page
    const user = users.find((u) => u.email === email.trim().toLowerCase() && u.password === password)
    if (user) fadeOut(() => onLogin(user))
    else setError("That email or password is not right. Try again.")
  }

  // Fill the form with the first login of that role.
  const fillDemo = (role: Role) => {
    const demo = users.find((u) => u.role === role)
    if (!demo) return
    setEmail(demo.email)
    setPassword(demo.password)
    setError("")
    setFilled(true)
  }

  // No peeking while the password is showing
  const peeking = showPassword && password !== ""
  const mood: Mood = error ? "sad" : peeking ? "shy" : filled || leaving ? "happy" : "calm"

  return (
    <div className={`login-scene ${leaving ? "leaving" : ""}`} onKeyDown={(e) => e.key === "Escape" && fadeOut(onClose)}>
      <div className="login-card" role="dialog" aria-modal="true" aria-label="Log in">
        <LoginFriends watching={peeking ? "away" : field} mood={mood} />

        <div className="login-panel">
          <button type="button" autoFocus onClick={() => fadeOut(onClose)} aria-label="Close" className="absolute top-2 right-2 p-3 rounded-md cursor-pointer">
            <XIcon className="size-4.5"/>
          </button>
          <img src="/logo.svg" alt="roobaroo.ai" className="h-7 mx-auto" />
          <h2 className="text-center mt-6">Welcome back</h2>
          <p className="small muted text-center mt-1 mb-6">Please enter your details</p>

          <form onSubmit={handleSubmit} className="stack">
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" className="input" autoComplete="username" required
                onFocus={() => setField("email")} onBlur={() => setField("mouse")}
                value={email} onChange={(e) => { setEmail(e.target.value); setError(""); setFilled(false) }} />
            </div>
            <div className="field">
              <label htmlFor="password">Password</label>
              <div className="relative">
                <input id="password" type={showPassword ? "text" : "password"} className="input pr-12" autoComplete="current-password" required
                  onFocus={() => setField("password")} onBlur={() => setField("mouse")}
                  value={password} onChange={(e) => { setPassword(e.target.value); setError(""); setFilled(false) }} />
                <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-0 top-0 p-3 rounded-md cursor-pointer">
                  {showPassword ? <EyeIcon className="size-4.5"/> : <EyeOffIcon className="size-4.5"/>}
                </button>
              </div>
            </div>
            {error && <p className="error" role="alert">{error}</p>}
            <button type="submit" className="btn btn-block mt-2">Log in</button>
          </form>

          <p className="small muted text-center mt-6 mb-2">Just looking? Fill in a demo login:</p>
          <div className="grid grid-cols-3 gap-2">
            {demoRoles.map(({ role, label }) => (
              <button key={role} type="button" className="btn btn-outline px-2" onClick={() => fillDemo(role)}>
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AuthModal
