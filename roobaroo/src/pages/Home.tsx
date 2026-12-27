import { Link } from "react-router-dom"
import type { User } from "../assets/assets"

type Props = {
  user: User | null
  onLoginClick: () => void
}

const Home = ({ user, onLoginClick }: Props) => {
  return (
    <div className="max-w-xl mx-auto py-12 sm:py-20 text-center">
      <h1 className="text-3xl sm:text-5xl">Learn AI by building real projects</h1>
      <p className="muted text-lg mt-4 mb-8">
        See your next step, submit your project and get feedback, all in one place.
      </p>
      {user ? (
        <Link to={`/${user.role}`} className="btn">Go to my page</Link>
      ) : (
        <button type="button" onClick={onLoginClick} className="btn">Log in to start</button>
      )}
      <p className="small muted mt-8">
        This is a demo. Use the student, parent and admin logins in the same browser to see the work update.
      </p>
    </div>
  )
}

export default Home
