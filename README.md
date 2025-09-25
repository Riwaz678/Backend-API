# User Authentication API

A simple Node.js + Express + MongoDB API for user registration and login.

## Table of Contents

- [Prerequisites](#prerequisites)
- [Setup](#setup)
- [Environment Variables](#environment-variables)
- [Run](#run)
- [API Endpoints](#api-endpoints)
- [Project Structure](#project-structure)
- [License](#license)

## Prerequisites

- Node.js 16+ and npm
- MongoDB instance (local or cloud, e.g., MongoDB Atlas)

## Setup

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd user-auth-api
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Environment Variables

Create a `.env` file in the project root:

```env
# App
PORT=5000

# Database
MONGODB_URI=mongodb://localhost:27017/nexpioneer
```

Notes:
- `PORT` defaults to `5000` if not set.
- Update `MONGODB_URI` to your local or hosted MongoDB connection string.

## Run

- Start in production mode:
  ```bash
  npm start
  ```

- Start in dev mode with reload:
  ```bash
  npm run dev
  ```

Server runs at `http://localhost:<PORT>` (default `http://localhost:5000`).

## API Endpoints

Unless mounted under a prefix, endpoints are at the root path. If you mount `authRoutes` under a base path (e.g., `/api/auth`), prepend that base to the paths below.

### Register

- **Path:** `/register`
- **Method:** `POST`
- **Body:**
  ```json
  {
    "name": "User Name",
    "email": "user@example.com",
    "password": "userpassword"
  }
  ```
- **Success:** `201 Created`

### Login

- **Path:** `/login`
- **Method:** `POST`
- **Body:**
  ```json
  {
    "email": "user@example.com",
    "password": "userpassword"
  }
  ```
- **Success:** `200 OK`

### Quick test with curl

```bash
curl -X POST http://localhost:5000/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"secret"}'

curl -X POST http://localhost:5000/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"secret"}'
```

## Project Structure

```text
src/
  app.js               # Express app bootstrap
  config/
    config.js          # App configuration
    db.js              # MongoDB connection helper
  controllers/
    authController.js  # Register/Login handlers
  middleware/
    authMiddleware.js  # (reserved)
  models/
    user.js            # User model
  routes/
    authRoutes.js      # Auth routes (register/login)
```

Tip: Ensure `authRoutes` is mounted in `app.js`, e.g.:

```js
const authRoutes = require('./routes/authRoutes');
app.use('/', authRoutes); // or app.use('/api/auth', authRoutes)
```

## License

This project is licensed under the MIT License.