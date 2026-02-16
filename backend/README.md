# News-Noir Portal - Backend API

High-performance Golang backend for the News-Noir Portal with hybrid content model (internal team + public contributors).

## 🚀 Features

- **Go 1.22+** with **Fiber** framework for maximum performance
- **PostgreSQL** for relational data integrity
- **Redis** for real-time analytics and caching
- **JWT Authentication** with refresh token rotation
- **RBAC** (Role-Based Access Control) for editorial workflow
- **Content Sanitization** with bluemonday (XSS protection)
- **ISR Webhook** integration with Next.js frontend
- **Batch Analytics** worker for efficient database writes

## 📋 Prerequisites

- Go 1.22 or higher
- PostgreSQL 15+
- Redis 7+
- Docker & Docker Compose (optional, for development)

## 🛠️ Installation

### 1. Clone and navigate to backend

```bash
cd backend
```

### 2. Install dependencies

```bash
go mod download
```

### 3. Set up environment variables

Copy `.env.example` to `.env` and configure:

```bash
cp .env.example .env
```

Edit `.env` with your database credentials and secrets.

### 4. Start database services (using Docker)

From the root directory:

```bash
docker-compose up -d
```

This starts PostgreSQL and Redis containers.

### 5. Run database migrations

The application will auto-migrate on startup. Alternatively, run the SQL migration manually:

```bash
psql -U newsportal -d newsportal_db -f migrations/001_initial_schema.sql
```

### 6. Run the application

```bash
go run cmd/api/main.go
```

The API will start on `http://localhost:8080`

## 🗂️ Project Structure

```
backend/
├── cmd/api/            # Application entry point
├── internal/
│   ├── config/         # Configuration management
│   ├── handler/        # HTTP handlers (controllers)
│   ├── middleware/     # JWT, RBAC, logging
│   ├── models/         # GORM models
│   ├── repository/     # Database operations
│   ├── service/        # Business logic
│   └── worker/         # Background workers
├── pkg/
│   ├── cache/          # Redis client wrapper
│   └── utils/          # Helper functions (JWT, hashing, etc.)
└── migrations/         # SQL migration files
```

## 🔑 API Endpoints

### Authentication

- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login
- `POST /api/v1/auth/refresh` - Refresh access token
- `POST /api/v1/auth/logout` - Logout
- `GET /api/v1/auth/me` - Get current user

### Posts (Public)

- `GET /api/v1/posts` - List published posts (with pagination, category/tag filtering)
- `GET /api/v1/posts/:slug` - Get single post
- `GET /api/v1/posts/trending` - Get trending posts

### Posts (Authenticated)

- `POST /api/v1/posts` - Create post
- `PATCH /api/v1/posts/:id` - Update post
- `GET /api/v1/posts/my/posts` - List your posts

### Editorial (EDITOR/ADMIN only)

- `PATCH /api/v1/posts/:id/status` - Change post status (DRAFT → PUBLISHED)

## 👥 User Roles

| Role            | Permissions                            |
| --------------- | -------------------------------------- |
| **CONTRIBUTOR** | Create drafts, submit for review       |
| **AUTHOR**      | Same as contributor + edit own posts   |
| **EDITOR**      | Approve/reject posts, publish articles |
| **ADMIN**       | Full system access                     |

## 🔄 Editorial Workflow

1. **CONTRIBUTOR** creates a post (status: `DRAFT` or `PENDING`)
2. **EDITOR** reviews and changes status to `PUBLISHED` or `REJECTED`
3. When published, backend triggers ISR webhook to Next.js
4. Frontend automatically regenerates the page

## ⚡ Performance Features

### Real-time Hit Counter

- View counts are incremented in Redis (not PostgreSQL)
- Background worker syncs to database every 5 minutes
- Prevents database write storms

### Content Sanitization

All user-submitted content is sanitized with `bluemonday` before storage to prevent XSS attacks.

## 🧪 Testing

```bash
# Run all tests
go test ./...

# Run with coverage
go test -cover ./...

# Run specific package tests
go test ./internal/service/...
```

## 📦 Building for Production

```bash
# Build binary
go build -o bin/news-noir-api cmd/api/main.go

# Run binary
./bin/news-noir-api
```

## 🐳 Docker Deployment

```bash
# Build image
docker build -t news-noir-api .

# Run container
docker run -p 8080:8080 --env-file .env news-noir-api
```

## 🔧 Configuration

Key environment variables:

| Variable       | Description          | Default                 |
| -------------- | -------------------- | ----------------------- |
| `SERVER_PORT`  | API server port      | `8080`                  |
| `DB_HOST`      | PostgreSQL host      | `localhost`             |
| `DB_PORT`      | PostgreSQL port      | `5432`                  |
| `REDIS_HOST`   | Redis host           | `localhost`             |
| `JWT_SECRET`   | JWT signing secret   | _required_              |
| `FRONTEND_URL` | Next.js frontend URL | `http://localhost:3000` |

## 📝 License

MIT

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request
