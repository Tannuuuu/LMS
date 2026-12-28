# Mini learning platform for roobaroo.ai

**[Open the live site](https://roobaroo-lms.vercel.app)**

A small LMS for a live online AI camp for students in Grades 8 to 12. It keeps one question clear for each person:

| Login | Question it answers | What they can do |
|---|---|---|
| Student | What do I do next? | See all 10 modules, join class, open materials, watch recordings, send a project, make a profile, ask for help |
| Parent | Is my child on track? | See their own child's progress, classes, projects and feedback (view only), and message the mentor on WhatsApp |
| Admin | Who needs help today? | Spot late work and missed classes, review projects, see all module content, add class links, materials and recordings |

## The main flow

1. A student sends a project for a module.
2. The admin reviews it, then approves it or asks for changes, with feedback.
3. The student's profile shows the project and the feedback.
4. The parent sees the progress change.

## My own idea: "Stuck? Say it"

A small moving orb stays with the student on every page. They tap it and say, or type, what is stopping them. Their words go to the top of the admin's "Who needs help today?" list. The mentor can send back one tip, which the student sees in the orb. It also has quick fixes for common problems.

The orb's look comes from my voice agent, [Oko](https://github.com/Tannuuuu/oko-voiceagent). The quick fixes are written by hand, not by AI. Voice uses the browser's own speech to text, and some browsers send the audio to their servers for that.

## Design

The login characters are drawn for this project. The idea of characters that watch you type comes from a login concept by [Kayak Studio](https://dribbble.com/shots/26557003--Login-Page-Concept-With-a-Touch-of-Animation) on Dribbble.

## Try it

You need [Node.js](https://nodejs.org) 22.12 or newer.

```bash
git clone https://github.com/Tannuuuu/LMS.git
cd LMS/roobaroo
npm install
npm run dev
```

Open http://localhost:5173, press **Log in**, and pick a demo login: student, parent or admin.

Use all three logins in the **same browser**, because the data is saved there. With one tab for each role, you can watch the parent page update as soon as the admin approves a project.

## Kept small on purpose

- **Made-up data:** 6 sample students. Modules 1 to 3 have full content, and 4 to 10 are listed as coming soon.
- **Demo login only:** the passwords are in the code, so this is not secure. A real version would check them on a server.
- **No database:** work is saved in the browser, so it does not move between devices.
- **Not included:** removing a link after it is added.

## Built with

React, TypeScript, Vite, Tailwind CSS and React Router.

The code is in [`roobaroo/`](roobaroo). Its [README](roobaroo/README.md) explains how it works.
