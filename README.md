# LearnHub — Online Course Marketplace
# LearnHub — ตลาดบทเรียนออนไลน์ / ออฟไลน์

> Tier 2 — Standard CMMI delivery: SRS-lite, architecture doc, traceability matrix, runnable skeleton.

Marketplace ที่ผู้เรียน (Student) มาหาซื้อคอร์ส และผู้สอน (Instructor) มาขายคอร์ส
รองรับคอร์สทั้งแบบ **ออนไลน์, ออฟไลน์, และ hybrid** พร้อมระบบกรอง ค้นหา และวิดีโอตัวอย่าง

**Stack:**
- Frontend: React 18 + Vite + TailwindCSS + React Router + Axios
- Backend:  Node.js + Express + Prisma + Zod + JWT + bcrypt
- Database: PostgreSQL

---

## 1. โครงสร้าง / Structure

```
learnhub/
├── README.md                ← คุณอยู่ที่นี่
├── docs/
│   ├── SRS.md               ← ข้อกำหนดความต้องการ (FR/NFR)
│   ├── ARCHITECTURE.md      ← สถาปัตยกรรม + ADRs + API contract
│   └── TRACEABILITY.md      ← ตาราง requirement → code → verify
├── client/                  ← React + Vite + Tailwind
└── server/                  ← Express + Prisma + PostgreSQL
```

## 2. การเตรียมเครื่อง / Prerequisites

- Node.js **18 LTS หรือใหม่กว่า** (`node -v`)
- npm 9+ (`npm -v`)
- PostgreSQL 14+ (local) **หรือ** ใช้ Docker:
  ```bash
  docker run --name learnhub-db -e POSTGRES_PASSWORD=postgres -p 5432:5432 -d postgres:16
  ```
- (แนะนำ) VS Code + Extensions: `Prisma`, `Tailwind CSS IntelliSense`, `ESLint`

## 3. การเปิดโปรเจกต์ใน VS Code

```bash
# 1) เปิดโฟลเดอร์โปรเจกต์ใน VS Code
code learnhub

# 2) เปิด 2 terminal — terminal 1 สำหรับ server, terminal 2 สำหรับ client
```

## 4. ติดตั้งและรัน / Setup & Run

### 4.1 Backend (server/)

```bash
cd server
npm install
cp .env.example .env          # แล้วแก้ DATABASE_URL ให้ตรงกับเครื่องคุณ
npx prisma generate
npx prisma migrate dev --name init
node prisma/seed.js           # (optional) สร้าง demo data + 2 user
npm run dev                   # → http://localhost:4000
```

ทดสอบรวดเร็ว: เปิด `http://localhost:4000/health` ต้องได้ JSON `{"ok": true, ...}`

Demo accounts หลังรัน seed:
- Student: `student@demo.com` / `password123`
- Instructor: `instructor@demo.com` / `password123`

### 4.2 Frontend (client/)

```bash
cd client
npm install
npm run dev                   # → http://localhost:5173
```

Vite proxy ถูกตั้งให้ส่ง `/api` ไปที่ `http://localhost:4000` แล้ว ไม่ต้องตั้งค่าเพิ่ม

> ถ้ายังไม่ได้ตั้ง backend ก็เปิด client ดู UI ได้เลย — Login/Register จะเข้าโหมด demo อัตโนมัติ
> และคอร์สที่แสดงเป็น mock data ใน `client/src/data/mockCourses.js`

## 5. ฟีเจอร์ที่มี / What's included

| สำหรับผู้ใช้ทั่วไป (Student) | สำหรับผู้สอน (Instructor) |
|---|---|
| สมัครสมาชิก / Login | สมัครเป็นผู้สอน (มีฟอร์ม bio + expertise) |
| Browse คอร์ส + ตัวกรอง: หมวดหมู่, ราคา, ระดับ, รูปแบบ | Dashboard: สถิติ + ตารางคอร์สของฉัน |
| Sort: ล่าสุด, ความนิยม, ราคา, คะแนน | เพิ่มคอร์ส (ออนไลน์ / ออฟไลน์ / hybrid) |
| Course detail + วิดีโอตัวอย่าง (iframe) | กรอก preview video URL + thumbnail |
| ปุ่มสมัครเรียน → เพิ่มเข้า "My Courses" | ระบุสถานที่ / วันที่ / ที่นั่ง (สำหรับ offline) |

## 6. API Endpoints (สรุป)

| Method | Path | Auth |
|---|---|---|
| POST | `/api/auth/register` | - |
| POST | `/api/auth/login` | - |
| GET  | `/api/auth/me` | JWT |
| GET  | `/api/courses` (`?category&minPrice&maxPrice&level&format&q&sort&page&limit`) | - |
| GET  | `/api/courses/:id` | - |
| POST | `/api/courses` | Instructor |
| PUT  | `/api/courses/:id` | Instructor (owner) |
| DELETE | `/api/courses/:id` | Instructor (owner) |
| GET  | `/api/instructor/courses` | Instructor |
| GET  | `/api/categories` | - |
| POST | `/api/enrollments` | Student |
| GET  | `/api/enrollments/me` | Student |

ดู API contract เต็มใน [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)

## 7. Theme / ธีม

สีฟ้าเทคโนโลยีทันสมัย — palette กำหนดใน `client/tailwind.config.js`:
- **Primary:** `#1F90FF` (brand-500)
- **Primary Dark:** `#0A56B3` (brand-700)
- **Accent:** `#22D3EE` (cyan)
- **Deep:** `#0F172A` (text / dark hero)
- **Gradient hero:** `from-brand-600 via-cyanx-400 to-brand-500`

## 8. การทดสอบด้วยมือ / Manual smoke test

1. เปิด `/` → ต้องเห็น hero, หมวดหมู่, คอร์สยอดนิยม
2. ไป `/browse` → เปลี่ยน filter หลายแบบ → จำนวนผลลัพธ์ตอบสนอง
3. คลิกคอร์ส → เห็นรายละเอียด + วิดีโอตัวอย่าง
4. ไป `/register` → toggle "ผู้สอน" → สมัคร → ถูก redirect ไป `/instructor`
5. กด "เพิ่มคอร์ส" → กรอก, เลือก format = OFFLINE → location/date/seats ปรากฏ → submit
6. logout → register ใหม่เป็น "ผู้เรียน" → กดสมัครเรียน → ดู `/my-courses`

## 9. แผนต่อยอด / Roadmap (เฟสถัดไป)

- เชื่อม backend จริงเข้ากับ UI (แทน mock data ใน `mockCourses.js`)
- File upload สำหรับ video/thumbnail (S3/Cloudinary)
- Payment gateway (Stripe/Omise)
- Live class streaming สำหรับ hybrid
- Admin panel
- Search engine optimization (move to Next.js หรือเพิ่ม pre-render)
- E2E tests (Playwright)

## 10. เอกสารอ้างอิง / Documents

- [SRS](./docs/SRS.md) — Software Requirements Specification (FR/NFR/Acceptance)
- [Architecture](./docs/ARCHITECTURE.md) — System design + ADRs + API contract
- [Traceability](./docs/TRACEABILITY.md) — Requirement ↔ code ↔ verify mapping

---

Built with discipline (CMMI Tier 2). ส่งมอบเป็น skeleton ที่รันได้จริง พร้อมต่อ database
