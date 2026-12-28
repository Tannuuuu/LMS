import { Link } from "react-router-dom"
import { students, submissions, type User } from "../assets/assets"
import HeroBackground from "../components/HeroBackground"
import ProjectStrip from "../components/ProjectStrip"
import StatusBadge from "../components/StatusBadge"
import { getReport } from "../helpers"

type Props = {
  user: User | null
  onLoginClick: () => void
}

// The preview shows a real sample student, so it always matches the app
const sample = students.find((s) => s.id === "s4")!
const report = getReport(sample.id, submissions)
const project = report.toFix[0]

const Home = ({ user, onLoginClick }: Props) => {
  return (
    <section className="hero">
      <HeroBackground />
      <div className="hero-grid">
        <div>
          <h1 className="hero-title">Finish 10 AI projects, one clear step at a time</h1>
          <p className="hero-intro">
            For students in Grades 8 to 12. See what to do next, send your project and get feedback from a mentor.
          </p>
          {user ? (
            <Link to={`/${user.role}`} className="btn">Go to my page</Link>
          ) : (
            <button type="button" onClick={onLoginClick} className="btn">Log in to start</button>
          )}
        </div>

        {/* Two glass cards. The second one sits a little over the first. */}
        <figure aria-label={`Example: ${sample.name}'s projects`}>
          <div className="glass glass-back">
            <p className="font-medium text-(--text)">{sample.name}</p>
            <p className="small muted">Grade {sample.grade}, {sample.school}</p>
            <p className="hero-count">{report.approved.length} of {report.rows.length} projects approved</p>
            <ProjectStrip rows={report.rows} legend />
          </div>
          <div className="glass glass-front">
            <div className="row between">
              <span className="small muted">Module {project.module.number}</span>
              <StatusBadge status={project.status} />
            </div>
            <h3 className="mt-2">{project.submission?.title}</h3>
            <p>{project.submission?.note}</p>
            <p className="small muted mt-4">Feedback from the mentor</p>
            <p>{project.submission?.feedback}</p>
          </div>
        </figure>
      </div>
      <p className="small muted">
        This is a demo. Use the student, parent and admin logins in the same browser to see the work update.
      </p>
    </section>
  )
}

export default Home
