import { useState, type FormEvent } from "react"
import toast from "react-hot-toast"
import type { Student } from "../assets/assets"

type Props = {
  student: Student
  onSave: (student: Student) => void
}

const grades = [8, 9, 10, 11, 12] as const

const ProfileForm = ({ student, onSave }: Props) => {
  const [name, setName] = useState(student.name)
  const [grade, setGrade] = useState(student.grade)
  const [school, setSchool] = useState(student.school)
  const [bio, setBio] = useState(student.bio)
  const [interests, setInterests] = useState(student.interests.join(", "))

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !school.trim()) {
      toast.error("Please add your name and school.")
      return
    }
    onSave({
      ...student, // keeps the same id, so their projects stay with them
      name: name.trim(),
      grade,
      school: school.trim(),
      bio: bio.trim(),
      interests: [...new Set(interests.split(",").map((i) => i.trim()).filter(Boolean))],
      profileMade: true,
    })
    toast.success("Profile saved")
  }

  return (
    <form onSubmit={handleSubmit} className="stack">
      <div className="grid grid-2">
        <div className="field">
          <label htmlFor="name">Your name</label>
          <input id="name" className="input" required maxLength={40} value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="grade">Grade</label>
          <select id="grade" className="input" value={grade} onChange={(e) => setGrade(Number(e.target.value) as Student["grade"])}>
            {grades.map((g) => <option key={g} value={g}>Grade {g}</option>)}
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="school">School</label>
        <input id="school" className="input" required maxLength={60} value={school} onChange={(e) => setSchool(e.target.value)} />
      </div>
      <div className="field">
        <label htmlFor="bio">About you (optional)</label>
        <textarea id="bio" className="input" maxLength={160} placeholder="What do you like making?" value={bio} onChange={(e) => setBio(e.target.value)} />
      </div>
      <div className="field">
        <label htmlFor="interests">Things you like (optional)</label>
        <input id="interests" className="input" maxLength={80} placeholder="Music, cricket, drawing" value={interests} onChange={(e) => setInterests(e.target.value)} />
        <p className="small muted">Put a comma between each one.</p>
      </div>
      <button type="submit" className="btn sm:justify-self-start">Save my profile</button>
    </form>
  )
}

export default ProfileForm
