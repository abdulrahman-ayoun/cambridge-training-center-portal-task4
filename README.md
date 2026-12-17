# Cambridge Accreditation System • Task 4

This is the Task 3 Angular application extended with a training center portal. Use Node.js 24 and npm. In the folder containing package.json run

```sh
npm ci
npm start
```

Open http://localhost:4200/center. Select Summit Tech Campus to see two students, two courses and two trainers, including an inactive trainer. Switch to Riverside Learning Hub to see two students, one course and one trainer. Switching centers clears unsaved forms and searches. Saved changes persist across navigation until the page is refreshed.

## Implementation checklist

| Part | Completed work |
| --- | --- |
| 1 | Standalone portal with nested routes, shared navigation and active links |
| 2 | CenterContextService tracks an existing numeric center ID or no selection |
| 3 | Center details and live totals with links to each list |
| 4 | Student interface, 10 fictional students and a signal-based StudentService |
| 5 | Student forms, email validation, name search and confirmed removal |
| 6 | Course interface, eight courses and CourseService with relationship checks |
| 7 | Course forms, title search, same-center trainer selection, positive hours and ordered dates |
| 8 | Read-only trainers with actual accreditation status |
| 9 | Shared in-memory state, scoped writes and reactive totals |
| 10 | Automated tests, browser checks and production build |

## Routes

| Area | Routes |
| --- | --- |
| Public | /, /training-centers, /trainers |
| Admin | /admin, /admin/centers, /admin/trainers |
| Training center | /center, /center/students, /center/courses, /center/trainers |

The selector is for simulation only. There is no authentication or external storage. All centers can be selected. The portal lists every associated trainer. Public listings still require active accreditation for both the trainer and center. To move a trainer to another center, first reassign or remove their courses. An empty center needs a trainer assigned through Admin before a course can be added.

## Verification

Run the following from the project root.

```sh
npm test -- --watch=false
npm run build
```

See TESTING.md for the manual verification checklist and submission text.
