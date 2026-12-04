## Task Master plan

The backend

## Stack 
Node.js, Express, MongoDB (Moongoose), bcrypt, JWT auth.

## Setup
1. `npm install`
2. Create `.env` with:
   - `PORT=3000`
   - `MONGO_URI=your_mongodb_connection_string`
   - `JWT_SECRET=your_secret`
3. `node server.js`

## Models 
- **User** — username, email, password (hashed)
- **Project** — name, description, owner (User ref)
- **Task** — title, description, status, project (Project ref)

## Endpoints

### Users
- `POST /api/users/register` — create user
- `POST /api/users/login` — log in, get token

### Tasks (all need auth & ownership)
- `POST /api/projects/:projectId/tasks` — create
- `GET /api/projects/:projectId/tasks` — list
- `PUT /api/tasks/:taskId` — update
- `DELETE /api/tasks/:taskId` — delete

## Notes & Terms
- **Schema** — the shape/rules of a record.
- **Model** — tool to create/read records that follow a schema.
- **salt** — random data added before hashing so identical passwords differ.
- **ref** — a link from one model to another by ID.
- **enum** — a fixed list of allowed values.
- **middleware** — code that runs between request and route.
- **Bearer token** — how the JWT is sent: `Authorization: Bearer <token>`.
- **401** — not logged in. **403** — logged in but not allowed. **404** — not found.