# What changed

This pass adds a real login system and redesigns the app so it's actually
pleasant to use.

## Backend (`server/`)
- **JWT auth.** `/api/users/register` and `/api/users/login` now return a
  signed token + the user's profile instead of just a message.
- **Tasks belong to a user.** `tasks` has a new `user_id` column
  (`config/schema.sql`). Every task route requires a valid token
  (`middleware/auth.js`) and only ever reads/writes the logged-in user's
  own tasks.
- **New `PUT /api/tasks/:id`** — updates title, description, priority,
  status, and/or due date (used by inline editing and the status buttons).
  The old version was missing this route entirely, so `updateTask` in the
  client had nothing to call.
- Removed a couple of stray `console.log`s that were printing your DB
  credentials on startup.

### One-time DB step
If you already have a `taskmanager` database from before, run this once
(also left as a comment at the bottom of `config/schema.sql`):

```sql
ALTER TABLE tasks ADD COLUMN IF NOT EXISTS user_id INTEGER REFERENCES users(id) ON DELETE CASCADE;
```

Existing rows without a `user_id` will need to be deleted or assigned to a
user manually, since the column is `NOT NULL` for new installs.

## Frontend (`client/`)
- **Real login/register pages** — validation, inline field errors, a
  loading state on submit, and no more `alert()` popups.
- **Sessions persist.** The JWT + user info are stored in `localStorage`
  (`src/utils/auth.js`) and attached to every API call automatically via an
  axios interceptor (`src/services/api.js`). A 401 response clears the
  session automatically.
- **Protected routes.** `/dashboard` redirects to `/login` if you're not
  signed in (`src/components/ProtectedRoute.jsx`).
- **Redesigned dashboard** — add tasks with a title/description/priority/due
  date, filter by status with counts, search, edit a task inline, change
  status with one click, and delete with a "click to confirm" step instead
  of `prompt()`/`confirm()`.
- New visual identity (index-card motif, Fraunces + Inter type, priority
  colors) across `Auth.css` and `Dashboard.css`.

## Running it
```bash
cd server && npm install && npm run dev   # http://localhost:5000
cd client && npm install && npm run dev   # http://localhost:5173
```
