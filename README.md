# Job Application Tracker (MERN)

A full-stack app to track job applications from wishlist to offer.

## Features
- Add, view, edit and delete applications (full CRUD)
- Status pipeline: Wishlist, Applied, Interview, Offer, Rejected
- Change status quickly from the list
- Live counts per status (click to filter)
- Search by company or role, and sort by date or company
- Server-side validation and centralized error handling
- Automated API tests (Jest + Supertest)

## Tech stack
MongoDB + Mongoose, Express.js, React (Vite), Node.js, express-validator, Jest, Supertest

## Architecture
```
server/  config/ (DB) -> models/ (schema) -> controllers/ (logic) -> routes/ -> middleware/ (validation, errors)
client/  src/components (UI) + src/services/api.js (all HTTP calls) + App.jsx (state)
```
Flow: React component -> services/api.js -> Express route -> validation middleware -> controller -> Mongoose -> MongoDB.

## API
| Method | Endpoint | Description |
|---|---|---|
| GET | /api/applications?status=&q=&sort= | List with filter, search, sort |
| GET | /api/applications/stats | Counts per status |
| GET | /api/applications/:id | Get one |
| POST | /api/applications | Create |
| PUT | /api/applications/:id | Update |
| DELETE | /api/applications/:id | Delete |

## Setup
Requirements: Node 18+, and MongoDB running locally (or a MongoDB Atlas URI).

```bash
git clone <your-repo-url>
cd job-tracker

# Backend
cd server
npm install
cp .env.example .env      # edit MONGO_URI if needed
npm run dev               # http://localhost:5000

# Frontend (new terminal)
cd client
npm install
npm run dev               # http://localhost:5173
```

## Run tests
```bash
cd server
npm test
```

## Screenshots
_Add screenshots or a demo video link here._

## AI development experience (Code0)
_Replace these with your own real experiences. Keep each to: task, how Code0 helped, what I verified, outcome._

1. **Task:** ...
   - **How Code0 helped:** ...
   - **What I verified independently:** ...
   - **Outcome:** ...
2. ...
3. ...

## Known limitations
- No user authentication, so all data is shared
- No pagination (fine for small lists)
- Tests cover the API only, not the React UI
- Delete uses a browser confirm dialog
