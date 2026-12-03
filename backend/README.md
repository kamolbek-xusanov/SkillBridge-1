# SkillBridge Backend

NestJS API with Prisma and PostgreSQL.

## Setup

```bash
npm install
cp .env.example .env
npx prisma migrate dev
npm run start:dev
```

## Environment variables

- `DATABASE_URL` PostgreSQL connection string
- `OBSERVE_APP_KEY` and `OBSERVE_APP_SECRET` Nest Observe credentials
- `PORT` server port, default 3000

## Scripts

- `npm run start:dev` run with watch mode
- `npm run build` compile to `dist/`
- `npm run start:prod` run the compiled build
- `npm run lint` lint with oxlint
- `npm run test` unit tests
- `npm run test:e2e` end-to-end tests
