
==========================================
📦 DATABASE & TABLE CREATION FLOW (PRISMA)
==========================================

STEP 1: Define Schema (Blueprint)
--------------------------------
- All tables and relations are defined in:
  prisma/schema.prisma

- This file acts as the "blueprint" of the database.

Example:
User, Personal, Office models


STEP 2: Apply Schema to Database
--------------------------------

👉 During Development (frequent changes):
- Command:
  npx prisma db push

- Purpose:
  ✔ Directly updates database
  ✔ Fast and simple
  ❌ No migration history


👉 During Stable Phase:
- Command:
  npx prisma migrate dev --name <migration_name>

- Purpose:
  ✔ Creates migration file (history)
  ✔ Applies changes to database
  ✔ Generates Prisma Client


STEP 3: Migration Files
----------------------
- Location:
  prisma/migrations/

- Each folder represents one database change.

Example:
  001_init
  002_add_personal
  003_add_office

- Contains SQL queries like:
  CREATE TABLE, ALTER TABLE


STEP 4: Prisma Client Generation
--------------------------------
- Automatically generated after migration

- Used in code as:
  prisma.user
  prisma.personal
  prisma.office


STEP 5: Production Deployment
-----------------------------
- Command:
  npx prisma migrate deploy

- Purpose:
  ✔ Applies existing migrations only
  ✔ Safe for production
  ❌ Does not reset database


==========================================
⚠️ IMPORTANT RULES
==========================================

✔ db push → for development only (no history)
✔ migrate dev → for tracking changes (with history)
✔ migrate deploy → for production

❌ Never use migrate dev in production
❌ Changing column types may reset DB in dev


==========================================
🧠 SIMPLE MEMORY
==========================================

Development → db push
Stable → migrate dev
Production → migrate deploy

======================================================================================================================

PROJECT START
│
├── 1. DESIGN PHASE (Learning / Building)
│   │
│   ├── Write schema.prisma
│   │
│   ├── Change schema (add field / relation / table)
│   │
│   ├── Apply changes
│   │     └── npx prisma db push   ✅ (USE THIS)
│   │
│   ├── Run server
│   │     └── npm run dev
│   │
│   ├── Test API / DB
│   │
│   └── 🔁 Repeat loop
│         └── change → db push → test → repeat
│
│
├── 2. STABLE PHASE (Schema Final)
│   │
│   ├── Schema is ready ✅
│   │
│   ├── Create migration
│   │     └── npx prisma migrate dev --name init
│   │
│   ├── Migration folder created
│   │
│   └── Prisma client updated
│
│
├── 3. PRODUCTION PHASE
│   │
│   ├── Deploy project 🚀
│   │
│   ├── Apply migrations
│   │     └── npx prisma migrate deploy
│   │
│   └── Run server
│
│
└── ⚠️ RULES
    │
    ├── db push → fast, no history (dev only)
    ├── migrate dev → creates history
    ├── migrate deploy → production only
    │
    └── NEVER use migrate dev in production ❌

====================================================================================================

START
│
├── 1. DATABASE CREATION
│   │
│   ├── Install PostgreSQL
│   │
│   ├── Create Database
│   │     └── CREATE DATABASE fintle;
│   │
│   └── Add Connection URL (.env)
│         └── DATABASE_URL=postgresql://user:pass@localhost:5432/fintle
│
├── 2. PRISMA SETUP
│   │
│   ├── Install Prisma
│   │     └── npm install prisma @prisma/client
│   │
│   ├── Init Prisma
│   │     └── npx prisma init
│   │
│   ├── prisma.config.ts
│   │     └── datasource → DATABASE_URL
│   │
│   └── schema.prisma
│         └── provider = postgresql
│
├── 3. MODEL (TABLE DESIGN)
│   │
│   ├── Open schema.prisma
│   │
│   └── Define Model
│         └── model User {
│               id Int @id @default(autoincrement())
│               name String
│               email String @unique
│               password String
│               createdAt DateTime @default(now())
│             }
│
├── 4. MIGRATION (TABLE CREATION)
│   │
│   ├── Run Command
│   │     └── npx prisma migrate dev --name create-user
│   │
│   ├── Prisma Reads Schema
│   │
│   ├── Creates Table in DB
│   │
│   └── Generates Prisma Client
│
├── 5. VERIFY TABLE
│   │
│   ├── Prisma Studio
│   │     └── npx prisma studio
│   │
│   └── OR SQL
│         └── SELECT * FROM "User";
│
├── 6. DB CONNECTION (CODE)
│   │
│   ├── Create db.ts
│   │
│   └── Connect using PrismaClient
│
├── 7. USE TABLE IN CODE
│   │
│   ├── Service Layer
│   │     └── prisma.user.create()
│   │
│   ├── Controller
│   │     └── handles request
│   │
│   └── Route
│         └── API endpoint
│
└── END → DATA STORED IN DATABASE ✅

schema.prisma → migrate → table created