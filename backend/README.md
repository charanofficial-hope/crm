# Personal Contact Manager API

The backend uses Express and MongoDB. `index.js` connects to MongoDB and starts the server; Express middleware and the health endpoint are configured in `app.js`; database and environment settings are in `Config/`.

## Run locally

1. Copy `.env.example` to `.env`.
2. Set `JWT_SECRET` to a long, random value and set `MONGODB_URI` if MongoDB is not available at the local default.
3. Run `npm run dev` for development or `npm start` to start the server.

The API listens on port `5000` by default and allows the Vite frontend origin `http://localhost:5173` by default.

## User endpoints

- `GET /api/health` — service health
- `POST /api/users/register` — create an account with `name`, `email`, and `password`, plus optional `phone` and `company`
- `POST /api/users/login` — authenticate with `email` and `password`
- `GET /api/users` — list other registered users for the authenticated user to browse
- `GET /api/users/me` — get the authenticated user's profile
- `PATCH /api/users/me` — update `name`, `email`, `password`, `phone`, or `company`
- `DELETE /api/users/me` — delete the authenticated user's account
- `GET /api/contacts` — list the authenticated user's saved contacts
- `POST /api/contacts` — add a registered user to the authenticated user's contacts with `{ "userId": "<user id>" }`
- `GET /api/contacts/:contactId` — fetch one of the authenticated user's contacts
- `DELETE /api/contacts/:contactId` — remove one of the authenticated user's contacts

The profile, user-directory, and contact endpoints require `Authorization: Bearer <token>`. Contact records are scoped to their owner; the owner is taken from the verified token rather than the request body. The user directory excludes the authenticated user's own account and returns only name, email, phone, and company. Passwords are hashed before storage and are not returned in API responses. The email uniqueness check is backed by a MongoDB unique index; duplicate-registration races also return `409 Conflict`.
