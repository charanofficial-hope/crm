# Project Instructions – Personal Contact Manager CRM

## Project Overview
We are building a Personal Contact Manager CRM application.

## Technology Stack

### Frontend
- React.js
- Vite
- React Router
- Axios
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt

## Frontend Structure
The frontend contains:
- Home
- Login
- Registration
- Contacts

Reusable components:
- Navbar
- ContactCard
- ContactList

## Backend Architecture
We follow separation of concerns.

- index.js: Application entry point and server startup.
- app.js: Express configuration and middleware.
- Config/: Database, environment, and JWT token utilities.
- Model/: Mongoose schemas.
- Routes/: API route definitions.
- Controller/: Request and response handling.
- Middleware/: Authentication and error handling.
- utils/: Reusable helper functions.

## Coding Guidelines
1. Use ES Modules (import/export).
2. Keep code modular and reusable.
3. Avoid putting the entire application logic in one file.
4. Keep controllers separate from routes.
5. Use asyncHandler for asynchronous Express controllers where appropriate.
6. Never hardcode secrets or database credentials.
7. Follow consistent naming conventions.
8. Do not modify unrelated files.
9. Reuse existing components and functionality.
10. Explain significant changes after implementation.

## Development Workflow
- Inspect existing files before making changes.
- Implement one feature at a time.
- Preserve existing functionality.
- Do not introduce unnecessary dependencies.
- Explain which files were created or modified.

## Current Progress
- Frontend foundation and UI completed.
- Backend initialization completed with Express, MongoDB connection, CORS, JSON parsing, and health check.
- User model added with unique normalized email, password hashing, and password exclusion in JSON responses.
- User registration, login, and authenticated profile read/update/delete endpoints use asyncHandler.
- JWT creation is centralized in Config/generateToken.js; profile CRUD endpoints validate Bearer tokens.
- Authenticated `GET /api/users` lists other registered users with only name, email, phone, and company.
- Contact records store a user's ObjectId as owner and a linked registered user with a snapshot of their contact details.
- Authenticated contact endpoints list, add, fetch, and remove contacts, always scoped to the token owner.
- AuthContext exposes global `auth` and `setAuth` state initialized from the JWT in localStorage; successful login persists the JWT and updates the state.
- The frontend wraps the app in AuthProvider and protects the contacts route, redirecting unauthenticated visitors to login.
- Successful registration redirects to login; after login, the user's name appears below the navbar and the account actions become logout.
- Logout clears the stored JWT and user name and resets the global authentication state.
- The frontend displays the registered-user directory, opens user detail cards, and supports adding/removing users from contacts.
- The frontend profile page was removed; profile API routes remain available for backend account management.