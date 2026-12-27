import { LogOutIcon } from "lucide-react"
import { Link, NavLink } from "react-router-dom"
import type { User } from "../assets/assets"

type Props = {
  user: User | null
  name?: string
  onLoginClick: () => void
  onLogout: () => void
}

const Navbar = ({ user, name, onLoginClick, onLogout }: Props) => {
  // NavLink tells us if its page is the one open now
  const linkStyle = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-3 font-semibold no-underline ${isActive ? "text-(--purple-dark)" : "text-(--muted)"}`

  return (
    <header className="bg-white border-b border-(--border)">
      <div className="flex items-center justify-between gap-2 max-w-5xl mx-auto px-4 py-2">
        <Link to={user ? `/${user.role}` : "/"}>
          <img src="/logo.svg" alt="roobaroo.ai" className="h-7 w-auto object-contain" />
        </Link>

        {user ? (
          <nav className="flex items-center">
            {user.role === "student" && (
              <>
                <NavLink to="/student" end className={linkStyle}>Home</NavLink>
                <NavLink to="/student/profile" className={linkStyle}>Profile</NavLink>
              </>
            )}
            {user.role === "admin" && (
              <>
                <NavLink to="/admin" end className={linkStyle}>Home</NavLink>
                <NavLink to="/admin/modules" className={linkStyle}>Modules</NavLink>
              </>
            )}
            <span className="hidden sm:block px-3 text-(--muted)">{name}</span>
            <button type="button" onClick={onLogout} aria-label="Log out" title="Log out" className="p-3 cursor-pointer">
              <LogOutIcon className="size-5"/>
            </button>
          </nav>
        ) : (
          <button type="button" onClick={onLoginClick} className="btn">Log in</button>
        )}
      </div>
    </header>
  )
}

export default Navbar
