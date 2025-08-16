# JWT Authentication Backend

A Node.js/Express backend API for JWT-based authentication with TypeScript.

## Features

- JWT token-based authentication
- Password hashing with bcrypt
- Request validation using Zod schemas
- CORS support
- Health check endpoint
- TypeScript support

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Authentication**: JSON Web Tokens (JWT)
- **Password Hashing**: bcryptjs
- **Validation**: Zod
- **Development**: nodemon, ts-node

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Docker (optional, for containerized deployment)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the backend directory:
```env
JWT_SECRET=your-super-secret-jwt-key
PORT=3000
```

## Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server
- `npm test` - Run tests (not implemented yet)

## API Endpoints

### Health Check
- **GET** `/api/health`
  - Returns API status

### Authentication
- **POST** `/api/auth/login`
  - Body: `{ "name": "string", "password": "string" }`
  - Returns: `{ "token": "jwt-token", "user": { "id": "string", "name": "string" } }`

- **GET** `/api/auth/me`
  - Headers: `Authorization: Bearer <jwt-token>`
  - Returns: `{ "user": { "id": "string", "name": "string" } }`

## Default Test User

- **Username**: `test`
- **Password**: `password123`

## Development

Start the development server:
```bash
npm run dev
```

The API will be available at `http://localhost:3000`

## Environment Variables

- `JWT_SECRET` - Secret key for JWT token signing (required)
- `PORT` - Server port (default: 3000)

## Project Structure

```
src/
├── routes/
│   └── auth.ts          # Authentication routes
├── schemas/
│   └── auth.ts          # Zod validation schemas
└── server.ts            # Express app setup
```

## Production Deployment

### Render

This project is fully configured for deployment on Render with multiple deployment options:

#### Option 1: Using render.yaml (Recommended)
1. Push your code to GitHub
2. Go to [Render Dashboard](https://dashboard.render.com)
3. Click "New +" → "Blueprint"
4. Connect your GitHub repository
5. Render will automatically detect the `render.yaml` file
6. Set the `JWT_SECRET` environment variable
7. Deploy

#### Option 2: Manual Web Service
1. Push your code to GitHub
2. Go to [Render Dashboard](https://dashboard.render.com)
3. Click "New +" → "Web Service"
4. Connect your GitHub repository
5. Configure:
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Environment Variables**: Add `JWT_SECRET`
6. Deploy

#### Required Environment Variables
- `JWT_SECRET` - Secret key for JWT token signing (required)
- `PORT` - Automatically set by Render (10000)
- `NODE_ENV` - Automatically set to "production"

#### Deployment Features
- ✅ Automatic TypeScript compilation
- ✅ Health check endpoint (`/api/health`)
- ✅ Production-optimized build
- ✅ Environment variable support
- ✅ Error handling and logging

Your deployed API will be available at: `https://your-service-name.onrender.com`

## Docker Deployment

This application is fully containerized and ready for Docker deployment.

### Building and Running with Docker

1. **Build the Docker image:**
```bash
docker build -t auth-backend .
```

2. **Run the container:**
```bash
# Basic run (requires JWT_SECRET environment variable)
docker run -p 3000:3000 -e JWT_SECRET=your-secret-key auth-backend

# Run in detached mode with custom port
docker run -d -p 8080:3000 -e JWT_SECRET=your-secret-key --name auth-app auth-backend
```

3. **Test the containerized application:**
```bash
# Health check
curl http://localhost:3000/api/health

# Login test
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"name":"test","password":"password123"}'

# Get user info (use token from login response)
curl -X GET http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Docker Configuration

- **Base Image**: `node:20-alpine` (lightweight Linux distribution)
- **Exposed Port**: `3000`
- **Build Process**: Multi-stage with TypeScript compilation
- **Production Optimized**: Dev dependencies removed after build

### Container Management

```bash
# View running containers
docker ps

# View container logs
docker logs auth-app

# Stop container
docker stop auth-app

# Remove container
docker rm auth-app

# Remove image
docker rmi auth-backend
```

### Docker Compose (Optional)

Create a `docker-compose.yml` file for easier management:

```yaml
version: '3.8'
services:
  auth-backend:
    build: .
    ports:
      - "3000:3000"
    environment:
      - JWT_SECRET=your-secret-key
      - NODE_ENV=production
    restart: unless-stopped
```

Run with: `docker-compose up -d`

### Environment Variables for Docker

- `JWT_SECRET` - Required for JWT token signing
- `PORT` - Internal container port (default: 3000)
- `NODE_ENV` - Set to "production" for production builds