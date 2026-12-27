import { attendance, modules, type AddedLink, type Module, type Submission } from "./assets/assets"

export type ModuleStatus = "coming_soon" | "to_do" | "late" | "submitted" | "changes_requested" | "approved"

export type ModuleRow = {
  module: Module
  status: ModuleStatus
  submission?: Submission
  attended?: boolean // empty if the class has not happened yet
}

const getStatus = (module: Module, submission?: Submission): ModuleStatus => {
  if (submission) return submission.status
  if (!module.assignment) return "coming_soon"
  return new Date(module.assignment.dueAt) < new Date() ? "late" : "to_do"
}

// Works out everything about one student.
// The student, parent and admin pages all use this, so they always agree.
export const getReport = (studentId: string, submissions: Submission[]) => {
  const rows: ModuleRow[] = modules.map((module) => {
    const submission = submissions.find((s) => s.studentId === studentId && s.moduleId === module.id)
    const attended = attendance.find((a) => a.studentId === studentId && a.moduleId === module.id)?.attended
    return { module, submission, attended, status: getStatus(module, submission) }
  })

  const withStatus = (status: ModuleStatus) => rows.filter((row) => row.status === status)
  const approved = withStatus("approved")
  const late = withStatus("late")
  const toFix = withStatus("changes_requested")

  return {
    rows,
    approved,
    late,
    toFix,
    attendedClasses: rows.filter((row) => row.attended === true),
    missedClasses: rows.filter((row) => row.attended === false),
    percent: Math.round((approved.length / modules.length) * 100),
    needsHelp: late.length > 0 || toFix.length > 0,
    // What to do next: fix first, then late work, then the next one due
    next: toFix[0] ?? late[0] ?? withStatus("to_do")[0],
  }
}

export type Report = ReturnType<typeof getReport>

// Adds the admin's links to a module. A new class link or recording replaces the old one.
export const withLinks = (module: Module, links: AddedLink[]): Module => {
  const mine = links.filter((l) => l.moduleId === module.id)
  const newest = (type: AddedLink["type"]) => mine.findLast((l) => l.type === type)?.url
  return {
    ...module,
    liveClass: { ...module.liveClass, joinUrl: newest("class") ?? module.liveClass.joinUrl },
    recordingUrl: newest("recording") ?? module.recordingUrl,
    materials: [
      ...module.materials,
      ...mine.flatMap(({ type, title, url }, i) =>
        type === "class" || type === "recording" ? [] : [{ id: `${module.id}-added-${i}`, type, title, url }]
      ),
    ],
  }
}

export const isClassOver = ({ startsAt, durationMinutes }: Module["liveClass"]) => {
  const end = new Date(startsAt)
  end.setMinutes(end.getMinutes() + durationMinutes)
  return end < new Date()
}

// Example: "Sun, 27 Dec, 5:00 pm"
export const formatDate = (date: string) =>
  new Date(date).toLocaleString("en-IN", {
    weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit",
  })
