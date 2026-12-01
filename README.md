# EventHive

A REST API for creating events and booking tickets, built with Bun, Express, PostgreSQL, and JWT auth.

[Live Link](https://basic-event-managment-system.vercel.app/)

## Project Tree

```text
B8A2/
├── db/
│   └── schema.sql                 # tables: users, events, bookings
│ 
├── src/
│   ├── config/
│   │   ├── db.ts                  # pg pool + schema init
│   │   └── env.ts                 # env validation
│   ├── middleware/
│   │   ├── asyncHandler.middleware.ts
│   │   ├── auth.middleware.ts     # JWT + role checks
│   │   ├── error.middleware.ts
│   │   └── requestValidator.middleware.ts
│   ├── module/
│   │   ├── auth/
│   │   │   ├── controller.ts
│   │   │   ├── interface.ts
│   │   │   ├── repository.ts
│   │   │   ├── route.ts
│   │   │   └── service.ts
│   │   ├── booking/               # same structure as auth
│   │   └── event/                 # same structure as auth
│   ├── types/
│   │   └── index.ts
│   ├── utils/
│   │   ├── AppError.ts
│   │   ├── dynamicUpdateQueryHelper.ts
│   │   └── requestFormatter.ts
│   ├── app.ts                     # express app + route mounting
│   └── server.ts                  # entry point
├── .env.example
├── package.json
└── tsconfig.json
```

## Routes

Base URL: `/api/v1` (local: `http://localhost:3000`)

| Method | Route | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/` | — | Health/root route |
| `GET` | `/api/v1/auth` | — | Get all users |
| `POST` | `/api/v1/auth/signup` | — | Register a user |
| `POST` | `/api/v1/auth/login` | — | Log in, returns JWT |
| `GET` | `/api/v1/events` | — | Get all events |
| `GET` | `/api/v1/events/:id` | — | Get one event |
| `POST` | `/api/v1/events` | Organizer | Create an event |
| `PATCH` | `/api/v1/events/:id` | Organizer | Update an event |
| `DELETE` | `/api/v1/events/:id` | Organizer | Delete an event |
| `GET` | `/api/v1/bookings` | Attendee / Organizer | Get the current user's bookings |
| `POST` | `/api/v1/bookings` | Attendee / Organizer | Book tickets |
| `PATCH` | `/api/v1/bookings/:id/cancel` | Attendee / Organizer | Cancel a booking |

Protected routes expect `Authorization: Bearer <token>`.

## Setup (local)

**Prerequisites:** [Bun](https://bun.sh) and PostgreSQL.

1. Install dependencies:

   ```bash
   bun install
   ```

2. Create your env file from the example:

   ```bash
   cp .env.example .env
   ```

   Then fill in `.env`:

   ```env
   PORT=3000
   DATABASE_URL=postgresql://<user>:<password>@<host>:5432/<database>
   JWT_SECRET=<your-secret>
   JWT_EXPIRES_IN=7d
   ```

3. Create the database tables:

   ```bash
   psql "$DATABASE_URL" -f db/schema.sql
   ```

   (The app also runs `db/schema.sql` on startup.)

4. Start the dev server:

   ```bash
   bun run dev
   ```

   API: `http://localhost:3000`

   > **Note:** `src/server.ts` currently only exports the Express `app` for Vercel and does not call `app.listen(PORT)`. To serve requests locally, add `app.listen(PORT)` to `src/server.ts`.

