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