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

- Node.js (v14 or higher)
- npm or yarn

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the backend directory:
```env
JWT_SECRET=your-super-secret-jwt-key
PORT=4000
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

## Default Test User

- **Username**: `test`
- **Password**: `password123`

## Development

Start the development server:
```bash
npm run dev
```

The API will be available at `http://localhost:4000`

## Environment Variables

- `JWT_SECRET` - Secret key for JWT token signing (required)
- `PORT` - Server port (default: 4000)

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