# Architecture & Design — LearnHub
# สถาปัตยกรรมและการออกแบบ — LearnHub

## 1. High-Level Architecture / สถาปัตยกรรมภาพรวม

```
+---------------------+        HTTPS/JSON         +---------------------+
|   Browser (React)   |  <----------------------> |  Express API Server |
|  Vite + Tailwind    |        REST + JWT         |    Node.js 18+      |
+---------------------+                           +----------+----------+
                                                             |
                                                             | Prisma ORM
                                                             v
                                                  +---------------------+
                                                  |   PostgreSQL 14+    |
                                                  +---------------------+
```

โครงสร้างแบบ **Monorepo** — แยกโฟลเดอร์ `client/` และ `server/` ออกจากกัน

## 2. Component Responsibilities / ความรับผิดชอบของแต่ละส่วน

### Frontend (`client/`)
- React 18 + Vite (dev server เร็ว, HMR)
- TailwindCSS — utility-first styling พร้อม blue tech theme
- React Router — client-side routing
- Context API — auth state (light, ไม่ต้องใช้ Redux)
- Axios — HTTP client คุยกับ API

### Backend (`server/`)
- Express — HTTP server + routing
- Prisma — ORM + type-safe DB access + migration tool
- JWT (jsonwebtoken) — stateless auth
- bcryptjs — password hashing
- Zod — input validation (light alternative ของ Joi)
- CORS middleware

### Database (PostgreSQL)
- เก็บ users, courses, categories, enrollments, reviews
- Indexes ที่ email (unique), course.categoryId, course.instructorId

## 3. Data Model (Prisma Schema) / โครงสร้างข้อมูล

ดูไฟล์เต็มที่ `server/prisma/schema.prisma`

**Entities หลัก:**
- `User` — id, email, password, name, role (STUDENT|INSTRUCTOR|ADMIN), avatarUrl
- `InstructorProfile` — bio, expertise (เชื่อม 1-1 กับ User ที่ role=INSTRUCTOR)
- `Course` — id, title, description, price, instructorId, categoryId, level, format (ONLINE|OFFLINE|HYBRID), previewVideoUrl, thumbnailUrl, location, startDate, isPublished, rating, enrollmentCount
- `Category` — id, name, slug
- `Enrollment` — id, studentId, courseId, status, enrolledAt
- `Review` — id, courseId, studentId, rating, comment

## 4. API Contract (ย่อ) / สัญญาของ API

| Method | Path | คำอธิบาย | Auth |
|---|---|---|---|
| POST | `/api/auth/register` | สมัครใหม่ (role ใน body) | - |
| POST | `/api/auth/login` | login → JWT | - |
| GET | `/api/auth/me` | ดูข้อมูลตัวเอง | JWT |
| GET | `/api/courses` | list คอร์ส + filter + sort + pagination | - |
| GET | `/api/courses/:id` | รายละเอียดคอร์ส | - |
| POST | `/api/courses` | สร้างคอร์สใหม่ | Instructor |
| PUT | `/api/courses/:id` | แก้ไขคอร์ส | Instructor (owner) |
| DELETE | `/api/courses/:id` | ลบคอร์ส | Instructor (owner) |
| GET | `/api/categories` | list หมวดหมู่ | - |
| POST | `/api/enrollments` | สมัครเรียน | Student |
| GET | `/api/enrollments/me` | คอร์สที่สมัครแล้ว | Student |
| GET | `/api/instructor/courses` | คอร์สของ instructor คนนี้ | Instructor |

**Query params สำหรับ `/api/courses`:**
- `category` (slug), `minPrice`, `maxPrice`, `level`, `format`, `q` (search),
  `sort` (newest|popular|priceAsc|priceDesc|rating), `page`, `limit`

## 5. Design Decisions (ADR ย่อ) / การตัดสินใจสำคัญ

### ADR-01: Monorepo vs Separated Repos
- **Chosen:** Monorepo (client/ + server/ ในโปรเจกต์เดียว)
- **Why:** ขนาดโปรเจกต์ยังไม่ใหญ่ ทีมเดียว สะดวกในการพัฒนาและสร้าง demo

### ADR-02: Prisma vs Sequelize vs TypeORM
- **Chosen:** Prisma
- **Why:** Type-safe, migration tool ดี, schema declarative อ่านง่าย, ecosystem ทันสมัย

### ADR-03: JWT vs Session
- **Chosen:** JWT (stateless)
- **Why:** สเกลง่าย, ไม่ต้องเก็บ session ใน server, ฟรอนต์เก็บ token ใน localStorage

### ADR-04: TailwindCSS vs styled-components vs CSS Modules
- **Chosen:** TailwindCSS
- **Why:** เขียน UI เร็ว, ปรับธีมจาก config เดียว, build size เล็กหลัง purge

### ADR-05: Two separate registration flows vs single form with role select
- **Chosen:** Single form + role toggle (segmented control)
- **Why:** ลด complexity ของ routes, UX ใกล้เคียง marketplace ส่วนใหญ่
  (ปุ่ม toggle "ผู้เรียน / ผู้สอน" ก่อนกรอกฟอร์ม)

## 6. Theme / ธีมสีฟ้าเทคโนโลยี

- **Primary:** `#0EA5E9` (sky-500) — main brand
- **Primary Dark:** `#0369A1` (sky-700) — hover/active
- **Accent:** `#22D3EE` (cyan-400) — highlights, gradients
- **Deep:** `#0F172A` (slate-900) — text, hero bg
- **Surface:** `#F8FAFC` (slate-50) — page background
- **Card:** `#FFFFFF` with subtle border `#E2E8F0`
- **Gradient hero:** `from-sky-600 via-cyan-500 to-blue-700`
- **Font:** Inter (sans-serif), system fallback

## 7. Folder Structure / โครงสร้างโฟลเดอร์

```
learnhub/
├── README.md
├── docs/                  # SRS, ARCHITECTURE, TRACEABILITY
├── client/                # React frontend
│   ├── src/
│   │   ├── components/    # Navbar, CourseCard, FilterSidebar, ...
│   │   ├── pages/         # Home, Browse, CourseDetail, Login, ...
│   │   ├── context/       # AuthContext
│   │   ├── services/      # api.js (axios wrapper)
│   │   ├── data/          # mockCourses.js (fallback ไม่ต้องต่อ DB)
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
└── server/                # Express backend
    ├── prisma/
    │   └── schema.prisma  # Data model
    ├── src/
    │   ├── routes/        # auth, course, user, enrollment, category
    │   ├── controllers/
    │   ├── middleware/    # auth, error
    │   ├── services/      # prisma client singleton
    │   ├── config/        # env loader
    │   └── index.js       # entry point
    ├── .env.example
    └── package.json
```
