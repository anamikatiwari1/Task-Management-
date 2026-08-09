# Database migration: MongoDB → PostgreSQL (pgAdmin)

This backend now uses **PostgreSQL** instead of MongoDB/Mongoose, so it can be
managed through **pgAdmin**.

## What changed
- `config/db.js` — new `pg` connection pool (replaces the old `mongoose.connect(...)` call)
- `config/schema.sql` — SQL to create the `users` and `tasks` tables
- `models/Task.js`, `models/user.js` — rewritten as plain SQL query modules (no more Mongoose schemas)
- `routes/taskRoutes.js`, `routes/userRoutes.js` — updated to call the new models; IDs are now Postgres integers, not Mongo ObjectIds
- `package.json` — removed `mongoose`/`mongodb`, added `pg`
- Passwords are now hashed with `bcryptjs` before being stored

## Setup steps

1. **Install PostgreSQL** if you haven't already, and open **pgAdmin**.
2. In pgAdmin, right-click **Servers → Register → Server** (skip if you already have a local server registered).
3. Right-click **Databases → Create → Database**, name it `taskmanager` (or whatever you set in `.env`).
4. Right-click the new `taskmanager` database → **Query Tool**, paste in the contents of
   `server/config/schema.sql`, and run it (F5). This creates the `users` and `tasks` tables.
5. In the `server` folder, copy `.env.example` to `.env` and fill in your actual pgAdmin/PostgreSQL
   credentials (host, port, user, password, database name).
6. Install dependencies and run the server:
   ```bash
   cd server
   npm install
   npm run dev
   ```
   You should see `PostgreSQL Connected` in the console.

## Notes
- `dueDate` is now stored as a SQL `DATE` column (send an `"YYYY-MM-DD"` string from the client).
- Task/user `id` fields are now numeric (Postgres `SERIAL`), not Mongo's `_id` strings — if the
  client references `task._id` anywhere, update it to `task.id`.
