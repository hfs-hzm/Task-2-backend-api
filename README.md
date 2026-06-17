# Backend API — DecodeLabs Project 2

A production-structured REST API built with **Node.js + Express**.  
Covers endpoints, validation, authentication, error handling, and clean response design.

---

## Tech Stack

| Layer        | Tool                  |
|--------------|-----------------------|
| Runtime      | Node.js               |
| Framework    | Express 4             |
| Validation   | express-validator     |
| Security     | helmet, cors          |
| Logging      | morgan + custom       |
| Config       | dotenv                |
| Dev server   | nodemon               |

---

## Getting Started

```bash
# 1. Clone / open in VS Code
cd backend-api

# 2. Install dependencies
npm install

# 3. Copy env file and fill in values
cp .env.example .env

# 4. Start dev server (auto-restarts on save)
npm run dev

# 5. Production start
npm start
```

Server runs at: `http://localhost:3000`

---

## Environment Variables (`.env`)

```
PORT=3000
NODE_ENV=development
API_VERSION=v1
API_SECRET=decodelabs_secret_2024
```

---

## API Overview

Base URL: `http://localhost:3000/api/v1`

### Response Shape

Every response follows the same envelope:

```json
{
  "success": true,
  "message": "Human-readable status",
  "data": { },
  "meta": { "total": 10 }
}
```

Errors:

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [ { "field": "email", "msg": "Must be valid" } ]
}
```

---

## Endpoints

### Auth — `/api/v1/auth`

| Method | Path            | Auth | Description              |
|--------|-----------------|------|--------------------------|
| POST   | `/token`        | No   | Get API key              |
| GET    | `/status`       | No   | Check if key is valid    |

**Get token:**
```bash
curl -X POST http://localhost:3000/api/v1/auth/token \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

Demo credentials:
- `admin / admin123` → role: admin
- `user  / user123`  → role: user

---

### Users — `/api/v1/users`

| Method | Path       | Auth     | Role  | Description         |
|--------|-----------|----------|-------|---------------------|
| GET    | `/`       | No       | —     | List all users      |
| GET    | `/:id`    | No       | —     | Get user by ID      |
| POST   | `/`       | Required | any   | Create user         |
| PUT    | `/:id`    | Required | any   | Update user         |
| DELETE | `/:id`    | Required | admin | Delete user         |

**Query params for GET /users:**
- `?role=admin` — filter by role
- `?search=alice` — search name/email

**Create user:**
```bash
curl -X POST http://localhost:3000/api/v1/users \
  -H "Content-Type: application/json" \
  -H "x-api-key: decodelabs_secret_2024" \
  -d '{"name":"Hafsa","email":"hafsa@example.com","role":"user"}'
```

---

### Products — `/api/v1/products`

| Method | Path       | Auth     | Role  | Description         |
|--------|-----------|----------|-------|---------------------|
| GET    | `/`       | No       | —     | List all products   |
| GET    | `/:id`    | No       | —     | Get product by ID   |
| POST   | `/`       | Required | any   | Create product      |
| PUT    | `/:id`    | Required | any   | Update product      |
| DELETE | `/:id`    | Required | admin | Delete product      |

**Query params for GET /products:**
- `?category=electronics`
- `?minPrice=10&maxPrice=100`
- `?search=keyboard`

**Create product:**
```bash
curl -X POST http://localhost:3000/api/v1/products \
  -H "Content-Type: application/json" \
  -H "x-api-key: decodelabs_secret_2024" \
  -d '{"name":"Mouse Pad","price":12.99,"category":"accessories","stock":300}'
```

---

## Authentication

Protected routes require an API key in the request header:

```
x-api-key: decodelabs_secret_2024
```

Admin-only routes also need:

```
x-user-role: admin
```

---

## HTTP Status Codes Used

| Code | Meaning               |
|------|-----------------------|
| 200  | OK                    |
| 201  | Created               |
| 204  | No Content (deleted)  |
| 400  | Bad Request           |
| 401  | Unauthorized          |
| 403  | Forbidden             |
| 404  | Not Found             |
| 500  | Internal Server Error |

---

## Project Structure

```
backend-api/
├── src/
│   ├── server.js            # Entry point
│   ├── app.js               # Express setup, middleware, routes
│   ├── routes/
│   │   ├── auth.js
│   │   ├── users.js
│   │   └── products.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── userController.js
│   │   └── productController.js
│   ├── middleware/
│   │   ├── auth.js          # API key + role guards
│   │   ├── errorHandler.js  # 404 & global error handler
│   │   └── requestLogger.js # Colored request logs
│   ├── validators/
│   │   ├── userValidator.js
│   │   └── productValidator.js
│   └── utils/
│       ├── response.js      # Standardised response helpers
│       └── store.js         # In-memory data store
├── .env
├── .env.example
├── .gitignore
└── README.md
```

---

## Key Concepts Demonstrated

- **RESTful naming** — resources are nouns, HTTP methods are verbs
- **Input validation** — syntactic (express-validator) before business logic
- **Consistent responses** — same envelope for every success and error
- **Semantic status codes** — 201 for creates, 204 for deletes, 400/401/403/404 where appropriate
- **Middleware chain** — auth → validation → controller
- **Separation of concerns** — routes, controllers, validators all in separate files

---

## Testing with VS Code REST Client

Install the **REST Client** extension and create a file `test.http`:

```http
### Health check
GET http://localhost:3000/api/v1

### Get all users
GET http://localhost:3000/api/v1/users

### Get token
POST http://localhost:3000/api/v1/auth/token
Content-Type: application/json

{"username":"admin","password":"admin123"}

### Create user (requires token in x-api-key)
POST http://localhost:3000/api/v1/users
Content-Type: application/json
x-api-key: decodelabs_secret_2024

{"name":"New User","email":"new@example.com","role":"user"}
```
