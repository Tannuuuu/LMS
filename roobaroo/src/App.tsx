import { useEffect, useState, type ReactNode } from "react"
import { Toaster } from "react-hot-toast"
import { Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom"
import {
  students as sampleStudents, submissions as sampleSubmissions, users,
  type AddedLink, type HelpRequest, type Role, type Student, type Submission, type User,
} from "./assets/assets"
import Home from "./pages/Home"
import StudentHome from "./pages/StudentHome"
import ModulePage from "./pages/ModulePage"
import Profile from "./pages/Profile"
import ParentView from "./pages/ParentView"
import AdminPanel from "./pages/AdminPanel"
import AdminModules from "./pages/AdminModules"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import AuthModal from "./components/AuthModal"
import StuckHelper from "./components/StuckHelper"
import { getReport } from "./helpers"

// If someone logged in earlier, find them again after a refresh.
// sessionStorage is separate for each tab, so each tab can have its own login.
const getSavedUser = () => users.find((u) => u.id === sessionStorage.getItem("userId")) ?? null

// Start with the saved data. If nothing is saved yet, use the sample data.
// localStorage is shared by every tab, so all three roles see the same thing.
const getSaved = <T,>(name: string, sample: T): T => {
  const saved = localStorage.getItem(name)
  return saved ? JSON.parse(saved) : sample
}
const getSubmissions = () => getSaved<Submission[]>("submissions", sampleSubmissions)
const getLinks = () => getSaved<AddedLink[]>("links", [])
const getStudents = () => getSaved<Student[]>("students", sampleStudents)
const getHelpRequests = () => getSaved<HelpRequest[]>("helpRequests", [])

const App = () => {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [user, setUser] = useState<User | null>(getSavedUser)
  const [showLogin, setShowLogin] = useState(false)
  const [submissions, setSubmissions] = useState<Submission[]>(getSubmissions)
  const [links, setLinks] = useState<AddedLink[]>(getLinks)
  const [students, setStudents] = useState<Student[]>(getStudents)
  const [helpRequests, setHelpRequests] = useState<HelpRequest[]>(getHelpRequests)

  // Start at the top each time a new page opens.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  // When another tab saves work, show it here too.
  useEffect(() => {
    const refresh = () => {
      setSubmissions(getSubmissions())
      setLinks(getLinks())
      setStudents(getStudents())
      setHelpRequests(getHelpRequests())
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
    // They got it done, so they are not stuck on it any more
    if (helpRequests.some((h) => h.studentId === studentId && h.moduleId === moduleId)) clearHelp(studentId)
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

  // Student: make or edit their profile.
  const saveProfile = (profile: Student) => {
    const updated = students.map((s) => (s.id === profile.id ? profile : s))
    localStorage.setItem("students", JSON.stringify(updated))
    setStudents(updated)
  }

  const saveHelpRequests = (updated: HelpRequest[]) => {
    localStorage.setItem("helpRequests", JSON.stringify(updated))
    setHelpRequests(updated)
  }

  // Student: tell the mentor what is wrong. A new message replaces the old one.
  const askForHelp = (request: HelpRequest) =>
    saveHelpRequests([...helpRequests.filter((h) => h.studentId !== request.studentId), request])

  // Admin: send a student one tip. It answers their question if they asked one.
  const guideStudent = (studentId: string, moduleId: string | undefined, reply: string) => {
    const asked = helpRequests.find((h) => h.studentId === studentId)
    askForHelp({ studentId, moduleId, text: "", ...asked, reply })
  }

  // Student fixed it, or admin helped them.
  const clearHelp = (studentId: string) =>
    saveHelpRequests(helpRequests.filter((h) => h.studentId !== studentId))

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
  const student = students.find((s) => s.id === studentId)
  const isStudent = user?.role === "student"

  // Show the page only to the right role. Everyone else goes back to Home.
  const only = (role: Role, page: ReactNode) =>
    user?.role === role ? page : <Navigate to="/" replace />

  return (
    <div className="flex flex-col min-h-screen overflow-x-clip">
      <Toaster position="bottom-right"/>
      {showLogin && <AuthModal onLogin={login} onClose={() => setShowLogin(false)} />}
      <Navbar user={user} name={isStudent ? student?.name : user?.name} onLoginClick={() => setShowLogin(true)} onLogout={logout} />
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<Home user={user} onLoginClick={() => setShowLogin(true)} />}/>
          <Route path="/student" element={only("student", <StudentHome student={student!} submissions={submissions} links={links} />)}/>
          <Route path="/student/module/:id" element={only("student", <ModulePage studentId={studentId} submissions={submissions} links={links} onSubmit={submitProject} />)}/>
          <Route path="/student/profile" element={only("student", <Profile student={student!} submissions={submissions} onSave={saveProfile} />)}/>
          <Route path="/parent" element={only("parent", <ParentView student={student!} submissions={submissions} />)}/>
          <Route path="/admin" element={only("admin", <AdminPanel students={students} submissions={submissions} helpRequests={helpRequests} onReview={reviewProject} onGuide={guideStudent} onHelped={clearHelp} />)}/>
          <Route path="/admin/modules" element={only("admin", <AdminModules links={links} onAddLink={addLink} />)}/>
          <Route path="*" element={<Navigate to="/" replace />}/>
        </Routes>
      </main>
      <Footer />
      {isStudent && student && (
        <StuckHelper
          student={student}
          nextModule={getReport(studentId, submissions).next?.module}
          request={helpRequests.find((h) => h.studentId === studentId)}
          onAsk={(moduleId, text) => askForHelp({ studentId, moduleId, text })}
          onSolved={() => clearHelp(studentId)}
        />
      )}
    </div>
  )
}

export default App
