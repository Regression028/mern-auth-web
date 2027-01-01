# MERN Auth Web

A small MongoDB, Express, React, and Node authentication demo. It supports account registration, sign-in, session checking, and sign-out. Passwords are hashed with bcrypt; signed JWTs are kept in an HTTP-only cookie rather than browser storage. Auth endpoints are rate-limited.

## Requirements

- Node.js 18+
- MongoDB running locally or a MongoDB connection string

## Run locally

1. Copy `server/.env.example` to `server/.env`, set `MONGODB_URI`, and replace `JWT_SECRET` with a random value of at least 32 characters.
2. In one terminal: `cd server && npm install && npm run dev`
3. In another terminal: `cd client && npm install && npm run dev`
4. Open the Vite URL shown in the client terminal.

The Vite development server proxies `/api` requests to the Express API on port 4000. For deployment, configure HTTPS and set `NODE_ENV=production`.
