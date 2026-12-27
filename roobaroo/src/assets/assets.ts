// Dummy data for the Roobaroo mini LMS. Everyone in here is made up.
// Dates are relative to today, so the demo never goes stale.

/* ---------- Images (files live in /public) ---------- */

export const assets = {
  logo: '/logo.svg',
}

/* ---------- Types ---------- */

export type Role = 'student' | 'parent' | 'admin'

export type User = {
  id: string
  role: Role
  name: string
  email: string
  password: string
  studentId?: string // student: their own record. parent: their child's record.
}

export type Student = {
  id: string
  name: string
  grade: 8 | 9 | 10 | 11 | 12
  school: string
  bio: string
  interests: string[]
  profileMade?: boolean // true once the student has saved their profile
}

export type Material = {
  id: string
  type: 'slides' | 'notes' | 'tool'
  title: string
  url: string
}

export type Module = {
  id: string
  number: number
  title: string
  summary: string
  isOpen: boolean // false = listed as "coming soon"
  liveClass: { startsAt: string; durationMinutes: number; joinUrl: string | null }
  materials: Material[]
  recordingUrl: string | null // added by the admin after class
  assignment: { title: string; brief: string; dueAt: string } | null
}

// A link the admin adds to a module
export type AddedLink = {
  moduleId: string
  type: 'class' | 'recording' | Material['type']
  title: string // only used for materials
  url: string
}

// What a stuck student said to their mentor, and the mentor's tip
export type HelpRequest = {
  studentId: string
  moduleId?: string
  text: string // empty if the mentor wrote first
  reply?: string
}

export type Attendance = {
  studentId: string
  moduleId: string
  attended: boolean
}

export type SubmissionStatus = 'submitted' | 'changes_requested' | 'approved'

export type Submission = {
  id: string
  studentId: string
  moduleId: string
  title: string
  link: string
  note: string
  submittedAt: string
  status: SubmissionStatus
  feedback: string | null
  reviewedAt: string | null
}

/* ---------- Helpers ---------- */

const daysFromToday = (days: number, hour: number, minute = 0): string => {
  const date = new Date()
  date.setDate(date.getDate() + days)
  date.setHours(hour, minute, 0, 0)
  return date.toISOString()
}

const SAMPLE_CLASS_URL = 'https://zoom.us/test'
const SAMPLE_RECORDING_URL = 'https://www.youtube.com/watch?v=aircAruvnKk'
const SAMPLE_PROJECT_URL = 'https://teachablemachine.withgoogle.com/'

// The mentor's WhatsApp number with country code, digits only.
// While it is empty, WhatsApp asks the parent who to send the message to.
export const MENTOR_WHATSAPP = ''

/* ---------- Quick fixes in the "Stuck? Say it" helper ---------- */

export const exampleQuestions = [
  { question: 'I don\'t know where to start', tip: 'Read only the first sentence of the brief and do just that part. Then come back for the next one.' },
  { question: 'My model gets it wrong', tip: 'Add more photos of the thing it gets wrong. Change the light, the angle and the background, then train it again.' },
  { question: 'What do I write in the note?', tip: 'Two lines are enough. Say what your project does, then one thing it still gets wrong.' },
  { question: 'My link does not open', tip: 'Open your project, press Share and choose "Anyone with the link". Then test the link in a private window.' },
]

/* ---------- Logins (demo only) ---------- */

export const users: User[] = [
  // Main demo logins. Rohan has one project pending, so the full flow can be shown.
  { id: 'u-student', role: 'student', name: 'Rohan Verma', email: 'student@demo.com', password: 'demo123', studentId: 's5' },
  { id: 'u-parent', role: 'parent', name: 'Sunita Verma', email: 'parent@demo.com', password: 'demo123', studentId: 's5' },
  { id: 'u-admin', role: 'admin', name: 'Camp Admin', email: 'admin@demo.com', password: 'demo123' },

  // Extra logins: a student who is behind, and their parent.
  { id: 'u-student-2', role: 'student', name: 'Kabir Khan', email: 'kabir@demo.com', password: 'demo123', studentId: 's3' },
  { id: 'u-parent-2', role: 'parent', name: 'Farah Khan', email: 'kabir.parent@demo.com', password: 'demo123', studentId: 's3' },
]

/* ---------- Students ---------- */

export const students: Student[] = [
  { id: 's1', name: 'Aarav Mehta', grade: 10, school: 'Green Valley School', bio: 'I like making things that save people time.', interests: ['Robotics', 'Chess'] },
  { id: 's2', name: 'Diya Nair', grade: 9, school: 'Lakeside Public School', bio: 'Learning AI to build tools for my dance class.', interests: ['Dance', 'Design'] },
  { id: 's3', name: 'Kabir Khan', grade: 8, school: 'Sunrise Academy', bio: '', interests: ['Cricket'] },
  { id: 's4', name: 'Meera Iyer', grade: 11, school: 'Hillview High School', bio: 'I want to use AI to study birds.', interests: ['Biology', 'Photography'] },
  { id: 's5', name: 'Rohan Verma', grade: 9, school: 'Riverside School', bio: 'I build small games and break them often.', interests: ['Gaming', 'Music'] },
  { id: 's6', name: 'Ananya Das', grade: 12, school: 'Northfield School', bio: 'Working towards a computer science degree.', interests: ['Maths', 'Writing'] },
]

/* ---------- Modules: 10 listed, first 3 have full content ---------- */

export const modules: Module[] = [
  {
    id: 'm1',
    number: 1,
    title: 'Meet AI',
    summary: 'What AI is, where you already use it, and what it gets wrong.',
    isOpen: true,
    liveClass: { startsAt: daysFromToday(-14, 17), durationMinutes: 60, joinUrl: SAMPLE_CLASS_URL },
    materials: [
      { id: 'm1-1', type: 'slides', title: 'Class slides: Meet AI', url: 'https://www.elementsofai.com/' },
      { id: 'm1-2', type: 'notes', title: 'Notes: how machines learn', url: 'https://en.wikipedia.org/wiki/Machine_learning' },
      { id: 'm1-3', type: 'tool', title: 'Quick, Draw! by Google', url: 'https://quickdraw.withgoogle.com/' },
    ],
    recordingUrl: SAMPLE_RECORDING_URL,
    assignment: {
      title: 'AI around me',
      brief: 'Find 3 places where you use AI in a normal day. For each one, write what it does well and one mistake it could make. Share it as a doc or a slide.',
      dueAt: daysFromToday(-8, 20),
    },
  },
  {
    id: 'm2',
    number: 2,
    title: 'Train your first model',
    summary: 'Teach a computer to tell things apart using your own photos.',
    isOpen: true,
    liveClass: { startsAt: daysFromToday(-7, 17), durationMinutes: 60, joinUrl: SAMPLE_CLASS_URL },
    materials: [
      { id: 'm2-1', type: 'slides', title: 'Class slides: training a model', url: 'https://developers.google.com/machine-learning/crash-course' },
      { id: 'm2-2', type: 'notes', title: 'Notes: good data and bad data', url: 'https://en.wikipedia.org/wiki/Training,_validation,_and_test_data_sets' },
      { id: 'm2-3', type: 'tool', title: 'Teachable Machine', url: 'https://teachablemachine.withgoogle.com/' },
    ],
    recordingUrl: SAMPLE_RECORDING_URL,
    assignment: {
      title: 'My image sorter',
      brief: 'Use Teachable Machine to build a model that tells 2 or more things apart. Use at least 20 photos for each. Share the link and tell us where it fails.',
      dueAt: daysFromToday(-1, 20),
    },
  },
  {
    id: 'm3',
    number: 3,
    title: 'Talk to AI well',
    summary: 'Write clear prompts and build a study helper that suits you.',
    isOpen: true,
    liveClass: { startsAt: daysFromToday(1, 17), durationMinutes: 60, joinUrl: SAMPLE_CLASS_URL },
    materials: [
      { id: 'm3-1', type: 'slides', title: 'Class slides: better prompts', url: 'https://www.promptingguide.ai/' },
      { id: 'm3-2', type: 'notes', title: 'Notes: prompt engineering', url: 'https://en.wikipedia.org/wiki/Prompt_engineering' },
      { id: 'm3-3', type: 'tool', title: 'Google Gemini (ages 13+)', url: 'https://gemini.google.com/' },
    ],
    recordingUrl: null,
    assignment: {
      title: 'My study helper',
      brief: 'Write a prompt that turns an AI tool into a study helper for one subject. Test it with 3 questions. Share the prompt and what you changed to make it better.',
      dueAt: daysFromToday(6, 20),
    },
  },
  comingSoon(4, 'Find the story in data', 'Turn a table of numbers into a chart that says something.', 8),
  comingSoon(5, 'Build a chatbot', 'Make a bot that answers questions on a topic you love.', 15),
  comingSoon(6, 'Create with AI', 'Use AI for images, sound and video, and give fair credit.', 22),
  comingSoon(7, 'Fair and safe AI', 'Spot bias, protect private data, and check the facts.', 29),
  comingSoon(8, 'Plan your big project', 'Pick a real problem and plan a project you can finish.', 36),
  comingSoon(9, 'Build and test', 'Build your project, test it with real people, and fix it.', 43),
  comingSoon(10, 'Demo day', 'Show your finished project to parents and mentors.', 50),
]

function comingSoon(number: number, title: string, summary: string, classInDays: number): Module {
  return {
    id: `m${number}`,
    number,
    title,
    summary,
    isOpen: false,
    liveClass: { startsAt: daysFromToday(classInDays, 17), durationMinutes: 60, joinUrl: null },
    materials: [],
    recordingUrl: null,
    assignment: null,
  }
}

/* ---------- Attendance (only classes that have happened) ---------- */

export const attendance: Attendance[] = [
  { studentId: 's1', moduleId: 'm1', attended: true },
  { studentId: 's1', moduleId: 'm2', attended: true },
  { studentId: 's2', moduleId: 'm1', attended: true },
  { studentId: 's2', moduleId: 'm2', attended: true },
  { studentId: 's3', moduleId: 'm1', attended: false },
  { studentId: 's3', moduleId: 'm2', attended: false },
  { studentId: 's4', moduleId: 'm1', attended: true },
  { studentId: 's4', moduleId: 'm2', attended: true },
  { studentId: 's5', moduleId: 'm1', attended: true },
  { studentId: 's5', moduleId: 'm2', attended: false },
  { studentId: 's6', moduleId: 'm1', attended: true },
  { studentId: 's6', moduleId: 'm2', attended: true },
]

/* ---------- Submissions ----------
   s1 Aarav   on track, both projects approved
   s2 Diya    module 2 is waiting for review
   s3 Kabir   falling behind: missed both classes, nothing submitted
   s4 Meera   module 2 needs changes
   s5 Rohan   missed class 2 and the module 2 deadline
   s6 Ananya  ahead, module 3 already submitted
*/

export const submissions: Submission[] = [
  {
    id: 'sub1', studentId: 's1', moduleId: 'm1', title: 'AI on my way to school', link: SAMPLE_PROJECT_URL,
    note: 'I looked at maps, music and my phone camera.',
    submittedAt: daysFromToday(-10, 18), status: 'approved',
    feedback: 'Great examples. The point about maps and roadworks was sharp.', reviewedAt: daysFromToday(-9, 11),
  },
  {
    id: 'sub2', studentId: 's1', moduleId: 'm2', title: 'Recycling sorter', link: SAMPLE_PROJECT_URL,
    note: 'Sorts plastic, paper and metal. It gets confused by shiny paper.',
    submittedAt: daysFromToday(-4, 19), status: 'approved',
    feedback: 'Useful idea and honest testing. Try adding photos in low light next.', reviewedAt: daysFromToday(-3, 12),
  },
  {
    id: 'sub3', studentId: 's2', moduleId: 'm1', title: 'AI in my dance videos', link: SAMPLE_PROJECT_URL,
    note: 'Filters, song suggestions and auto captions.',
    submittedAt: daysFromToday(-9, 16), status: 'approved',
    feedback: 'Lovely, personal examples. Clear writing too.', reviewedAt: daysFromToday(-8, 10),
  },
  {
    id: 'sub4', studentId: 's2', moduleId: 'm2', title: 'Dance pose spotter', link: SAMPLE_PROJECT_URL,
    note: 'Tells 3 poses apart. It struggles when I wear dark clothes.',
    submittedAt: daysFromToday(-2, 20), status: 'submitted', feedback: null, reviewedAt: null,
  },
  {
    id: 'sub5', studentId: 's4', moduleId: 'm1', title: 'AI for bird watchers', link: SAMPLE_PROJECT_URL,
    note: 'I compared 3 apps that name birds from photos and sounds.',
    submittedAt: daysFromToday(-11, 15), status: 'approved',
    feedback: 'Excellent research. This could grow into your big project.', reviewedAt: daysFromToday(-9, 12),
  },
  {
    id: 'sub6', studentId: 's4', moduleId: 'm2', title: 'Sparrow or myna?', link: SAMPLE_PROJECT_URL,
    note: 'Tells two birds apart from photos.',
    submittedAt: daysFromToday(-3, 17), status: 'changes_requested',
    feedback: 'Good start. You used 8 photos for each bird. Add at least 12 more of each, then send it again.', reviewedAt: daysFromToday(-2, 11),
  },
  {
    id: 'sub7', studentId: 's5', moduleId: 'm1', title: 'AI inside my games', link: SAMPLE_PROJECT_URL,
    note: 'How game characters decide what to do next.',
    submittedAt: daysFromToday(-8, 19), status: 'approved',
    feedback: 'Fun topic and well explained. Can you build one of these yourself?', reviewedAt: daysFromToday(-7, 10),
  },
  {
    id: 'sub8', studentId: 's6', moduleId: 'm1', title: 'Can AI mark an essay?', link: SAMPLE_PROJECT_URL,
    note: 'I tested one essay in 3 tools and got 3 different scores.',
    submittedAt: daysFromToday(-12, 14), status: 'approved',
    feedback: 'Brilliant test. You questioned the tool instead of trusting it.', reviewedAt: daysFromToday(-11, 10),
  },
  {
    id: 'sub9', studentId: 's6', moduleId: 'm2', title: 'Handwriting checker', link: SAMPLE_PROJECT_URL,
    note: 'Tells neat handwriting from messy handwriting.',
    submittedAt: daysFromToday(-5, 18), status: 'approved',
    feedback: 'Works well. Think about who decides what counts as neat.', reviewedAt: daysFromToday(-4, 11),
  },
  {
    id: 'sub10', studentId: 's6', moduleId: 'm3', title: 'Calculus study helper', link: SAMPLE_PROJECT_URL,
    note: 'It gives hints first and the answer only if I ask twice.',
    submittedAt: daysFromToday(-1, 16), status: 'submitted', feedback: null, reviewedAt: null,
  },
]
