# How the app works

This is the code for the mini learning platform. For what it does and how to try it, see the [main README](../README.md).

## Commands

| Command | What it does |
|---|---|
| `npm install` | Installs the packages (run this first) |
| `npm run dev` | Starts the app at http://localhost:5173 |
| `npm run build` | Checks the types and builds the final version |
| `npm run lint` | Looks for common mistakes |

## Where things are

```
src/
  App.tsx            Pages, login, and all the data that changes
  helpers.ts         Works out progress, late work and what to do next
  index.css          Colours and shared styles
  assets/assets.ts   Sample users, students, modules and projects
  components/        Small parts, such as the forms, badges and project card
  pages/             One file for each page
```

## Pages

| Address | File | Who can open it |
|---|---|---|
| `/` | `Home` | Everyone |
| `/student` | `StudentHome` | Student |
| `/student/module/:id` | `ModulePage` | Student |
| `/student/profile` | `Profile` | Student |
| `/parent` | `ParentView` | Parent |
| `/admin` | `AdminPanel` | Admin |

Anyone who opens a page for another role goes back to Home.

## How the data moves

```
assets.ts (sample data) -> App.tsx -> pages
                              ^         |
                              +---------+
                  submit, review or add a link
```

- `App.tsx` keeps the data and gives it to the pages as props.
- Pages never change the data themselves. They call a function from `App.tsx`.
- `getReport` in `helpers.ts` works out each student's progress. All three roles use it, so their numbers always agree.

| Saved in | What | Why |
|---|---|---|
| `localStorage` | Projects, and links the admin adds | Shared by every tab |
| `sessionStorage` | Who is logged in | Each tab can have its own login |

To start the demo again, run `localStorage.clear()` in the browser console and refresh.

## Rules

- **Progress:** approved projects out of 10.
- **Late:** the due date has passed and nothing was sent.
- **Needs help:** the student has late work, or work that needs changes.
- **Do this next:** work to fix first, then late work, then the next one due.
- **Sending again:** replaces the old project and puts it back in review.
