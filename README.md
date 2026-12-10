# Star Hindis AI-First Digital School — MVP

A working demo of the P0 features from the product requirements document:
multilingual learning, lessons and practice quizzes, a grounded AI tutor with
teacher escalation, and role-scoped dashboards for students, parents and teachers.

Product baseline: [`docs/PRD.md`](docs/PRD.md) (SH-EDU-PRD-001).

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## What works

| Area | Behaviour |
| --- | --- |
| Sign in | Demo accounts for student, parent and teacher. Session and progress are stored in `localStorage`. |
| Languages | English, Telugu, Hindi and Urdu. Full UI translation, Urdu is right-to-left. |
| Lessons | 5 reviewed sample lessons (Maths, Science, AI, English) with class, board and review status. |
| Interactive lesson | "Understanding angles" is the reference lesson: diagrams for acute, right, obtuse, straight and reflex angles, and an angle explorer with a slider, arrow-key control and spoken degree and name. |
| Quizzes | 3 to 6 questions per lesson. Answers are checked on the client; results are saved and shown to parent and teacher. A retry keeps only the best score for that lesson. |
| AI tutor | `lib/tutor.ts` retrieves answers from reviewed lesson text only. It shows the source and a confidence level, and it says "ask your teacher" when no lesson covers the question. |
| Teacher escalation | The student sends an unanswered question to the teacher; the teacher replies in `/teacher`; the reply appears in the student's tutor page. |
| Parent portal | Progress, quiz results, attendance, consent toggles, data deletion request. A parent sees only their own children. |
| Teacher portal | Class list, progress and averages, open AI questions and replies. A teacher sees only their own class. |
| Consent gate | If the guardian has not enabled AI tutor use (Meera Reddy's account), the tutor is blocked. |

## Boundaries of the demo

- No backend, no real authentication and no real AI model. Data lives in the browser.
  The tutor is a keyword retrieval stub, not an LLM call, so no cost or key is needed.
- Lesson text is sample material written for this demo. It is not an official board
  curriculum, and no third-party textbook content is used.
- English is the checked text. The Urdu, Hindi and Telugu maths words in the
  angles lesson are written but not yet checked by a teacher, so the lesson page
  shows a notice in those languages. Other lessons still show the "translation in
  review" state, because machine translation cannot approve a lesson.

## Structure

```
app/                 routes: sign in, student, parent, teacher
components/          Shell, Quiz, AngleBoard, language switch
lib/                 i18n, seed data, lesson content, tutor retrieval, store
public/images/       star-hindis-original.png (approved logo), star-hindis-logo.svg (wrapper)
docs/PRD.md          product requirements document
```

## Next steps to production

1. Replace the local store with the education API (Laravel) and PostgreSQL row-level
   tenant isolation, then verify guardianship on the server.
2. Move `lib/tutor.ts` behind the AI gateway: age rules, safety checks, RAG over
   licensed content, audit trail, teacher review queue.
3. Add paid subscriptions, live classes, and a real translation review workflow
   before more languages or boards are added.
