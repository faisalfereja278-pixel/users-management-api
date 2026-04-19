# Users & Movies Management API

REST API built with Node.js / Express / Prisma (PostgreSQL).

---

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment variables
Copy `.env.example` to `.env` and fill in your values:
```bash
cp .env.example .env
```

```
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"
JWT_SECRET="your_super_secret_jwt_key_here"
```

### 3. Run Prisma migration
```bash
npx prisma migrate dev --name init
```

### 4. Start the server
```bash
npm run dev
```

The server runs on `http://localhost:3000`.

---

## API Endpoints

### Auth
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | ❌ | Register a new user |
| POST | `/api/auth/login` | ❌ | Login and get JWT token |
| GET | `/api/auth/me` | ✅ | Get current authenticated user |

### Users
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/users?page=1&limit=10` | ✅ | Get all users (paginated) |
| GET | `/api/users/:id` | ✅ | Get user by ID |
| POST | `/api/users` | ✅ | Create a user |
| PUT | `/api/users/:id` | ✅ | Update a user |
| DELETE | `/api/users/:id` | ✅ | Delete a user |

### Movies
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/movies` | ✅ | Get all movies |
| GET | `/api/movies/search?title=...&genre=...` | ✅ | Search movies |
| GET | `/api/movies/:id` | ✅ | Get movie by ID |
| POST | `/api/movies` | ✅ | Create a movie |
| PUT | `/api/movies/:id` | ✅ | Update a movie |
| DELETE | `/api/movies/:id` | ✅ | Delete a movie |

---

## Authentication

Protected routes require a Bearer token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

---

## Example Request Bodies

### POST /api/auth/register
```json
{
  "email": "alice@example.com",
  "name": "Alice",
  "password": "secret123"
}
```

### POST /api/auth/login
```json
{
  "email": "alice@example.com",
  "password": "secret123"
}
```

### POST /api/movies
```json
{
  "title": "Inception",
  "description": "A mind-bending thriller",
  "releaseYear": 2010,
  "genre": "Sci-Fi",
  "director": "Christopher Nolan",
  "rating": 8.8
}
```
