fintle-backend/
│
├── src/                         → Main application code
│   │
│   ├── config/                  → App configuration (DB, env)
│   │   ├── db.ts
│   │   └── env.ts
│   │
│   ├── routes/                  → API endpoints (URL mapping)
│   │   └── auth.routes.ts
│   │
│   ├── middlewares/             → Request processing (auth, validation, errors)
│   │   ├── auth.middleware.ts
│   │   ├── validate.middleware.ts
│   │   └── error.middleware.ts
│   │
│   ├── controllers/             → Handle request & response
│   │   └── auth.controller.ts
│   │
│   ├── services/                → Business logic (core functionality)
│   │   └── auth.service.ts
│   │
│   ├── validations/             → Input validation schemas
│   │   └── auth.validator.ts
│   │
│   ├── providers/               → External services (OTP, Google, etc.)
│   │   ├── googleProvider.ts
│   │   └── twilioOtpProvider.ts
│   │
│   ├── utils/                   → Helper functions
│   │   ├── token.ts
│   │   └── logger.ts
│   │
│   ├── types/                   → TypeScript types/interfaces
│   │   └── auth.types.ts
│   │
│   ├── constants/               → Fixed values (roles, messages, etc.)
│   │   ├── roles.ts
│   │   └── messages.ts
│   │
│   ├── errors/                  → Custom error handling
│   │   ├── AppError.ts
│   │   └── errorHandler.ts
│   │
│   ├── jobs/                    → Background tasks / cron jobs
│   │   └── email.job.ts
│   │
│   ├── app.ts                   → App setup (middlewares + routes)
│   └── server.ts                → Start server
│
├── prisma/                      → Database schema & migrations
│   └── schema.prisma
│
├── docs/                        → Notes, mind maps, API docs
│   ├── api.md
│   └── mind-map.drawio
│
├── .env                         → Environment variables
├── .gitignore                   → Ignore files for git
├── package.json                 → Dependencies & scripts
├── tsconfig.json                → TypeScript configuration
├── nodemon.json                 → Dev server config
└── package-lock.json