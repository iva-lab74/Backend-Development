## Task Master plan

The backend

## Stack 
Node.js, Express, MongoDB (Moongoose), bcrypt, JWT auth.

## Models 
- **User** — username, email, password (hashed)
- **Project** — name, description, owner (User ref)
- **Task** — title, description, status, project (Project ref)

### Users
- `POST /api/users/register` — create user
- `POST /api/users/login` — log in, get token

### Tasks (all need auth & ownership)
- `POST /api/projects/:projectId/tasks` — create
- `GET /api/projects/:projectId/tasks` — list
- `PUT /api/tasks/:taskId` — update
- `DELETE /api/tasks/:taskId` — delete