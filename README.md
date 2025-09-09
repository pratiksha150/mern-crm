## Mini CRM (MERN)

This is a minimal yet complete CRM built with MongoDB, Express.js, React, and Node.js.

### Features
- User registration and login (JWT)
- Customers CRUD with pagination and search
- Leads CRUD under customers with status filtering
- Simple dashboard (pie chart)
- Role-ready auth middleware (admin/user)
- Unit test (Jest + Supertest) for auth

### Tech Stack
- Backend: Node.js, Express.js, Mongoose, JWT, Joi (light inline validation)
- Frontend: React (Vite), React Router, Axios, Zustand, Recharts
- DB: MongoDB (Atlas or local)

---

## Setup

### Prerequisites
- Node.js 18+
- MongoDB (Atlas URI or local `mongodb://127.0.0.1:27017/mern_crm`)

### 1) Backend

```bash
cd backend
npm install

# Create .env (or use defaults)
copy .env.example .env   # Windows
# or: cp .env.example .env

# Run dev server
npm run dev

# Run tests
npm test
```

Env (.env):
```
PORT=4000
MONGO_URI=mongodb://127.0.0.1:27017/mern_crm
JWT_SECRET=your_jwt_secret
```

API base: `http://localhost:4000/api`

### 2) Frontend

```bash
cd frontend
npm install

# Create .env.local (or use default http://localhost:4000)
copy .env.example .env.local   # Windows
# or: cp .env.example .env.local

npm run dev
```

Env (.env.local):
```
VITE_API_URL=http://localhost:4000/api
```

Open: `http://localhost:5173`

---

## Usage Flow
1. Register a user on `/register`
2. Login on `/login` (stores JWT in localStorage)
3. Go to Customers: add customers, search, paginate
4. Open a customer to add/manage leads and filter by status
5. Dashboard shows a simple pie as a demo

---

## API Overview
- POST `/api/auth/register`
- POST `/api/auth/login`
- POST `/api/customers`
- GET `/api/customers? page=&limit=&q=`
- GET `/api/customers/:id`
- PUT `/api/customers/:id`
- DELETE `/api/customers/:id`
- POST `/api/customers/:customerId/leads`
- GET `/api/customers/:customerId/leads?status=`
- PUT `/api/customers/:customerId/leads/:leadId`
- DELETE `/api/customers/:customerId/leads/:leadId`

Auth: send `Authorization: Bearer <token>` for protected routes.

---

## Schema Diagram (simplified)
```
User
 - _id (ObjectId)
 - name (string)
 - email (string, unique)
 - passwordHash (string)
 - role ("admin"|"user")

Customer
 - _id (ObjectId)
 - name (string)
 - email (string)
 - phone (string)
 - company (string)
 - ownerId (ObjectId -> User)

Lead
 - _id (ObjectId)
 - customerId (ObjectId -> Customer)
 - title (string)
 - description (string)
 - status (New|Contacted|Converted|Lost)
 - value (number)
 - createdAt (date)
```

---

## Notes
- CORS enabled (allow all) in backend
- Pagination and search implemented server-side for customers
- Tests use `mongodb-memory-server`
- You can extend role checks by calling `auth('admin')` in routes

---

## Deploy (optional)
- Backend: Render/Heroku/DigitalOcean with `PORT` and `MONGO_URI`
- Frontend: Netlify/Vercel with `VITE_API_URL`


