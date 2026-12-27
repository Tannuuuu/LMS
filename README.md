# Mini learning platform for roobaroo.ai

A small LMS for a live online AI camp for students in Grades 8 to 12. It keeps one question clear for each person:

| Login | Question it answers | What they can do |
|---|---|---|
| Student | What do I do next? | See all 10 modules, join class, open materials, watch recordings, send a project |
| Parent | Is my child on track? | See their own child's progress, classes, projects and feedback (view only) |
| Admin | Who needs help today? | Spot late work and missed classes, review projects, add class links, materials and recordings |

## The main flow

1. A student sends a project for a module.
2. The admin reviews it, then approves it or asks for changes, with feedback.
3. The student's profile shows the project and the feedback.
4. The parent sees the progress change.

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
- **Not included:** editing profile details, and removing a link after it is added.

## Built with

React, TypeScript, Vite, Tailwind CSS and React Router.

The code is in [`roobaroo/`](roobaroo). Its [README](roobaroo/README.md) explains how it works.
