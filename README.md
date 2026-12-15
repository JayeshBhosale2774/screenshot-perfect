# QuizMaster

QuizMaster is a student and teacher workspace for online quizzes. The student screens follow the supplied dashboard and available-quizzes references. All data-driven areas start empty; no sample people, quizzes, questions, results, or scores are included.

## Project areas

- `src/` — shipped TanStack Start + React + TypeScript frontend.
- `backend/` — separate Express API scaffold. It has a health endpoint; data, authentication, and write endpoints explicitly report that they are not configured.
- `mysql/` — documentation placeholders for a future, manually configured MySQL schema, migrations, and seed files. No schema is applied and no MySQL connection is made.

The root frontend deployment does not install or run the separate backend service.

## Run the frontend

Requires Bun.

```sh
bun install
bun run dev
```

Run the frontend checks with:

```sh
bun run test
bun run build
```

## Run the separate API scaffold

Requires Node.js 20 or newer and npm.

```sh
cd backend
npm install
PORT=4000 npm run dev
```

No local secret file is needed to run the scaffold. `GET /api/health` reports service status; the other endpoint families return `503` until authentication and real data storage are configured. They never return fabricated records.

## Future data integration

The owner will configure MySQL manually. Store reviewed SQL in the corresponding `mysql/` folders and provide the intended schema and connection configuration before enabling backend reads or writes. Do not commit credentials, automatically create tables, or seed records.
