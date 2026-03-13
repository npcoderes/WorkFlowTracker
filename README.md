# ProjectBrain

ProjectBrain is a polished MVP for personal office productivity tracking across multiple projects. It combines project management, tasks, bug tracking, notes, and a worklog timeline in one fast UI.

## Stack

- **Next.js 14 (App Router)**
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (micro-interactions in quick-add modal)
- **Zustand + persist middleware** (local-first state and storage)

## Why this stack

- Next.js + TypeScript gives production-grade structure and maintainability.
- Tailwind enables clean and consistent design quickly.
- Zustand keeps state simple and scalable without heavy boilerplate.
- Local persistence allows immediate MVP usage with zero backend setup.

## Features implemented

- Dashboard with KPI cards, overdue counters, recent completion, updates, and recent notes.
- Full project CRUD starter flow (create + status update + project detail view).
- Task tracking with status updates, filtering, searching, completion action.
- Bug tracker with severity/status and resolution memory.
- Notes with search and pinned flag.
- Chronological activity timeline / worklog.
- Global search indicator in top nav.
- Dark mode toggle.
- Quick Add modal for rapid task capture.
- Seed data for immediately complete-looking UI.

## Local setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build and lint

```bash
npm run lint
npm run build
```

## Architecture overview

- `app/`: route pages (dashboard, projects, tasks, bugs, notes, timeline, settings).
- `components/layout`: shell, navigation, hydration handling.
- `components/ui`: reusable UI primitives (Button/Input/Card/Select/Textarea).
- `components/forms`: quick add modal.
- `store/use-app-store.ts`: centralized persisted domain state + CRUD actions.
- `lib/types.ts`: domain models.
- `lib/seed.ts`: demo seed data.

## Persistence

Data is persisted to browser `localStorage` under key `projectbrain-v1`. This is a strong MVP base that can be swapped to a DB/API later with the same domain types and page layout.
