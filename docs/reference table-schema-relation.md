// ==========================================
// 👤 USER - Main Table
// ==========================================
// Stores basic user information.
// One user can have:
//   - One Personal record (1:1)
//   - One Office record (1:1)

model User {
  id        String   @id @default(uuid()) // UUID primary key
  name      String                          // User name
  email     String   @unique                // Unique email
  password  String                          // Password

  // 🔗 One-to-One Relations (Virtual fields, not DB columns)
  personal  Personal?   // One personal record (optional)
  office    Office?     // One office record (optional)

  createdAt DateTime @default(now()) // Record creation time
  updatedAt DateTime @updatedAt      // Auto update time
}


// ==========================================
// 🏠 PERSONAL - User Personal Details
// ==========================================
// Stores personal info like address, phone, etc.
// Connected to User using userId.
// @unique ensures ONE-TO-ONE relation.

model Personal {
  id       String @id @default(uuid()) // UUID primary key
  address  String                      // Address
  phone    String                      // Phone number
  age      Int                         // Age
  gender   String                      // Gender

  userId   String @unique              // Foreign key (1:1)

  // 🔗 Relation to User
  user     User   @relation(fields: [userId], references: [id])

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}


// ==========================================
// 🏢 OFFICE - User Work Details
// ==========================================
// Stores job/company info.
// Connected to User using userId.
// @unique ensures ONE-TO-ONE relation.

model Office {
  id          String @id @default(uuid()) // UUID primary key
  companyName String                      // Company name
  role        String                      // Job role
  salary      Float                       // Salary
  location    String                      // Work location

  userId      String @unique              // Foreign key (1:1)

  // 🔗 Relation to User
  user        User   @relation(fields: [userId], references: [id])

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}