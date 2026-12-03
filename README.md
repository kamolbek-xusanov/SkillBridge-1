# SkillBridge

Platform that connects candidates and employers through skill assessments.

## Structure

- `backend/` NestJS API with Prisma and PostgreSQL
- `frontend/` client app (not started yet)
- `docs/` project documents

## Stack

- NestJS
- Prisma ORM
- PostgreSQL
- TypeScript

## Roles

- CANDIDATE
- EMPLOYER
- ADMIN

## Run the backend

```bash
cd backend
npm install
cp .env.example .env
npx prisma migrate dev
npm run start:dev
```

The API runs on `http://localhost:3000`.

## Current endpoints

Assessments:

- `GET /assessments`
- `GET /assessments/:id`
- `POST /assessments`
- `PATCH /assessments/:id`
- `DELETE /assessments/:id`

## Modules

auth, users, employers, assessments, tasks, submissions, competencies, careers, results.
Only assessments is implemented so far.
