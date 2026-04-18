START (npm run dev / npm start)
│
├── server.ts
│   ├── load env (.env)
│   ├── connectDB()
│   │     └── Prisma → DB connection
│   │
│   └── app.listen(PORT)
│         └── Server starts (http://localhost:5000)
│
├── app.ts (Express App)
│   ├── Middlewares
│   │     ├── express.json()
│   │     ├── logger middleware
│   │     ├── error middleware
│   │
│   └── Routes
│         └── /api/*
│
├── Routes Layer (routes/)
│   ├── auth.routes.ts
│   │     └── POST /register
│   │           └── call Controller
│   │
│   └── user.routes.ts
│
├── Controllers Layer (controllers/)
│   ├── auth.controller.ts
│   │     └── registerUser(req, res)
│   │           ├── get data from req.body
│   │           ├── call service
│   │           └── send response
│   │
│   └── user.controller.ts
│
├── Services Layer (services/)
│   ├── auth.service.ts
│   │     ├── validate data
│   │     ├── hash password
│   │     ├── call Prisma
│   │     └── return result
│   │
│   └── user.service.ts
│
├── Prisma Layer
│   ├── prisma client
│   ├── queries (create, find, update)
│   └── sends query to DB
│
├── Database (PostgreSQL)
│   ├── User Table
│   ├── Data stored
│   └── returns result
│
└── RESPONSE FLOW (reverse)
    └── DB → Prisma → Service → Controller → Route → Client