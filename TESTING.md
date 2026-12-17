# Part 10 • Testing and validation

| Check | Result |
| --- | --- |
| 1. Direct entry | /center and each child URL load with a selection prompt |
| 2. Navigation | All four portal pages share the same selection |
| 3. Switch center | Selecting another center replaces the visible records |
| 4. Dashboard details | Name and location change with the selection |
| 5. Students | Added, searched with mixed case, edited and removed a student |
| 6. Student validation | Empty fields and malformed email blocked submission |
| 7. Courses | Added, searched with mixed case, edited and removed a course |
| 8. Course validation | Rejected zero hours and reversed dates. Accepted a same-day course |
| 9. Trainer relationship | Rejected unknown and out-of-center trainer IDs in service tests |
| 10. Isolation | Changes stayed within one center. Cross-center edits and removals were rejected |
| 11. Statistics | Summit counts changed after additions and returned to 2 / 2 / 2 after removals |
| 12. Trainers | Active and inactive trainers appeared without management buttons |
| 13. Public pages | Home, public listings, search, filtering and unknown routes passed |
| 14. Admin pages | Dashboard, management forms, edits and withdrawals passed |
| 15. Responsive layout | Checked portal and forms at 360, 768 and 1280 pixels in Chromium |
| 16. Production build | Angular production build succeeded |

## Submission text

All 16 validation checks passed. The training center portal supports direct routing, shared center selection, live statistics and center-specific student and course management. Required fields, email, hours, dates and trainer relationships were validated. Cross-center writes were rejected. Associated trainers are read-only, including inactive trainers. Public and Admin functionality remained operational. Responsive checks passed at three viewport widths. All 22 automated tests passed and ng build succeeded.
