import { useEffect, useState, type ReactNode } from "react"
import { Toaster } from "react-hot-toast"
import { Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom"
import { submissions as sampleSubmissions, users, type AddedLink, type Role, type Submission, type User } from "./assets/assets"
import Home from "./pages/Home"
import StudentHome from "./pages/StudentHome"
import ModulePage from "./pages/ModulePage"
import Profile from "./pages/Profile"
import ParentView from "./pages/ParentView"
import AdminPanel from "./pages/AdminPanel"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import AuthModal from "./components/AuthModal"

// If someone logged in earlier, find them again after a refresh.
// sessionStorage is separate for each tab, so each tab can have its own login.
const getSavedUser = () => users.find((u) => u.id === sessionStorage.getItem("userId")) ?? null

// Start with the saved work. If nothing is saved yet, use the sample data.
// localStorage is shared by every tab, so all three roles see the same work.
const getSavedSubmissions = (): Submission[] => {
  const saved = localStorage.getItem("submissions")
  return saved ? JSON.parse(saved) : sampleSubmissions
}

// Links the admin has added to modules
const getSavedLinks = (): AddedLink[] => JSON.parse(localStorage.getItem("links") ?? "[]")

const App = () => {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [user, setUser] = useState<User | null>(getSavedUser)
  const [showLogin, setShowLogin] = useState(false)
  const [submissions, setSubmissions] = useState<Submission[]>(getSavedSubmissions)
  const [links, setLinks] = useState<AddedLink[]>(getSavedLinks)

  // Start at the top each time a new page opens.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  // When another tab saves work, show it here too.
  useEffect(() => {
    const refresh = () => {
      setSubmissions(getSavedSubmissions())
      setLinks(getSavedLinks())
    }
    window.addEventListener("storage", refresh)
    return () => window.removeEventListener("storage", refresh)
  }, [])

  const saveSubmissions = (updated: Submission[]) => {
    localStorage.setItem("submissions", JSON.stringify(updated))
    setSubmissions(updated)
  }

  // Student: send a project. Sending again replaces the old one.
  const submitProject = (studentId: string, moduleId: string, title: string, link: string, note: string) => {
    const others = submissions.filter((s) => !(s.studentId === studentId && s.moduleId === moduleId))
    const newSubmission: Submission = {
      id: `${studentId}-${moduleId}`,
      studentId,
      moduleId,
      title,
      link,
      note,
      submittedAt: new Date().toISOString(),
      status: "submitted",
      feedback: null,
      reviewedAt: null,
    }
    saveSubmissions([...others, newSubmission])
  }

  // Admin: approve a project or ask for changes, with feedback.
  const reviewProject = (submissionId: string, status: "approved" | "changes_requested", feedback: string) => {
    saveSubmissions(
      submissions.map((s) =>
        s.id === submissionId ? { ...s, status, feedback, reviewedAt: new Date().toISOString() } : s
      )
    )
  }

  // Admin: add a class link, material or recording to a module.
  const addLink = (link: AddedLink) => {
    const updated = [...links, link]
    localStorage.setItem("links", JSON.stringify(updated))
    setLinks(updated)
  }

  const login = (loggedInUser: User) => {
    sessionStorage.setItem("userId", loggedInUser.id)
    setUser(loggedInUser)
    setShowLogin(false)
    navigate(`/${loggedInUser.role}`)
  }

  const logout = () => {
    sessionStorage.removeItem("userId")
    setUser(null)
    navigate("/")
  }

  // For a student this is their own id. For a parent it is their child's id.
  const studentId = user?.studentId ?? ""

  // Show the page only to the right role. Everyone else goes back to Home.
  const only = (role: Role, page: ReactNode) =>
    user?.role === role ? page : <Navigate to="/" replace />

  return (
    <div className="flex flex-col min-h-screen font-urbanist">
      <Toaster position="bottom-right"/>
      {showLogin && <AuthModal onLogin={login} onClose={() => setShowLogin(false)} />}
      <Navbar user={user} onLoginClick={() => setShowLogin(true)} onLogout={logout} />
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<Home user={user} onLoginClick={() => setShowLogin(true)} />}/>
          <Route path="/student" element={only("student", <StudentHome studentId={studentId} submissions={submissions} links={links} />)}/>
          <Route path="/student/module/:id" element={only("student", <ModulePage studentId={studentId} submissions={submissions} links={links} onSubmit={submitProject} />)}/>
          <Route path="/student/profile" element={only("student", <Profile studentId={studentId} submissions={submissions} />)}/>
          <Route path="/parent" element={only("parent", <ParentView studentId={studentId} submissions={submissions} />)}/>
          <Route path="/admin" element={only("admin", <AdminPanel submissions={submissions} onReview={reviewProject} onAddLink={addLink} />)}/>
          <Route path="*" element={<Navigate to="/" replace />}/>
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
