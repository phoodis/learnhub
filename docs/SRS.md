# Software Requirements Specification — LearnHub
# เอกสารข้อกำหนดความต้องการซอฟต์แวร์ — LearnHub

**Project:** LearnHub — Online Course Marketplace (เว็บไซต์ตลาดบทเรียนออนไลน์)
**Version:** 0.1 (Skeleton + UI หลัก)
**Tier:** 2 — Standard
**Date:** 2026-05-24
**Owner:** Phoodis

---

## 1. Purpose / วัตถุประสงค์
สร้าง marketplace ที่ให้ **ผู้เรียน (Student)** มาเลือกซื้อคอร์สและให้ **ผู้สอน (Instructor)**
มาเผยแพร่/ขายคอร์ส ทั้งแบบออนไลน์และออฟไลน์ พร้อมระบบกรอง ค้นหา และวิดีโอตัวอย่าง

## 2. Scope / ขอบเขต
- **In Scope:** Auth (2 roles), browse + filter courses, course detail + preview video,
  instructor dashboard + add course (online/offline), backend skeleton เชื่อมต่อ PostgreSQL
- **Out of Scope (รอบนี้):** Payment gateway จริง, live class streaming, mobile app, การส่งใบเสร็จ

## 3. Stakeholders / ผู้มีส่วนได้ส่วนเสีย
| ผู้ใช้ / Actor | บทบาท |
|---|---|
| Guest | คนเข้าชมที่ยังไม่ได้สมัคร |
| Student | ผู้ใช้ทั่วไปที่มาหาซื้อคอร์ส |
| Instructor | ผู้สอนที่มาขายคอร์ส |
| Admin | ผู้ดูแลระบบ (ออกแบบเผื่อ แต่ยังไม่ทำ UI) |

## 4. Functional Requirements / ความต้องการเชิงหน้าที่

### 4.1 Authentication & User Management
- **FR-01** ระบบต้องให้ผู้ใช้สมัครบัญชีโดยเลือก role ระหว่าง `STUDENT` หรือ `INSTRUCTOR`
- **FR-02** ระบบต้องให้ผู้ใช้ login ด้วย email + password และคืน JWT token
- **FR-03** ระบบต้องป้องกัน route ที่ต้องการสิทธิ์ (เช่น instructor pages)

### 4.2 Course Browsing (Student)
- **FR-04** ผู้ใช้ทั่วไป (รวม Guest) ต้องดูรายการคอร์สทั้งหมดได้
- **FR-05** ระบบต้องมีตัวกรอง: หมวดหมู่ (category), ช่วงราคา (price range), ระดับ (level), รูปแบบ (online/offline)
- **FR-06** ระบบต้องมีตัวเรียง: ความนิยม (popularity), ล่าสุด (newest), ราคาต่ำ→สูง, ราคาสูง→ต่ำ, คะแนน
- **FR-07** ระบบต้องมีช่องค้นหาตามคำค้น (title, description)
- **FR-08** ผู้ใช้ดูรายละเอียดคอร์ส (course detail) ได้: รายละเอียด ราคา ผู้สอน คะแนน วิดีโอตัวอย่าง

### 4.3 Course Management (Instructor)
- **FR-09** Instructor ต้องเพิ่ม/แก้ไข/ลบ คอร์สของตัวเองได้
- **FR-10** Instructor ต้องระบุได้ว่าคอร์สเป็นแบบ `ONLINE`, `OFFLINE`, หรือ `HYBRID`
- **FR-11** Instructor ต้องอัปโหลด/ระบุ URL ของวิดีโอตัวอย่าง (preview video) ได้
- **FR-12** Instructor ต้องเห็น dashboard สรุปคอร์สและยอดขาย (mock ในรอบนี้)

### 4.4 Enrollment (Student)
- **FR-13** Student ต้องเพิ่มคอร์สเข้าตะกร้า/สมัครเรียน (enrollment record) ได้
- **FR-14** Student ต้องดูคอร์สที่ตัวเองสมัครแล้วใน "My Courses" ได้

## 5. Non-Functional Requirements / ความต้องการนอกหน้าที่
- **NFR-01 Performance:** หน้าหลักต้อง render ภายใน 2 วินาทีบนเครือข่าย 4G ทั่วไป
- **NFR-02 Security:** เก็บ password เป็น bcrypt hash; ใช้ JWT พร้อม expiry; validate input ทุก endpoint
- **NFR-03 Usability:** UI responsive (mobile-first), รองรับ desktop + tablet + mobile
- **NFR-04 Theme:** สีฟ้าเทคโนโลยีทันสมัย (deep blue + cyan accents), font sans-serif อ่านง่าย
- **NFR-05 Maintainability:** แยก concern (frontend/backend), ใช้ Prisma ORM, ESLint friendly
- **NFR-06 Scalability:** Stateless API ที่สเกล horizontally ได้, DB indexed ที่ field สำคัญ

## 6. Acceptance Criteria / เกณฑ์การตรวจรับ
1. โครงสร้างโปรเจกต์รันได้ทั้ง `client` และ `server` ด้วยคำสั่งมาตรฐาน (`npm install` → `npm run dev`)
2. UI หลักครบ: Home, Browse (+filter/sort), CourseDetail, Login, Register, InstructorDashboard, AddCourse
3. Theme สีฟ้าทันสมัย ใช้ Tailwind config palette ที่กำหนดเอง
4. Backend มี route stubs สำหรับ auth/users/courses และ Prisma schema ที่พร้อม `prisma migrate dev`
5. มี README + .env.example + docs ครบ

## 7. Constraints / ข้อจำกัด
- รอบนี้เน้น **Skeleton + UI หลัก** — backend ตอบด้วย mock data หรือ DB ก็ได้ (ทั้งสองทำงานได้)
- ไม่มี payment integration จริง
- File upload สำหรับวิดีโอใช้เป็น URL ก่อน (จะต่อกับ S3/Cloudinary ในเฟสถัดไป)

## 8. Assumptions / สมมติฐาน
- ผู้ใช้มี Node.js 18+ และ PostgreSQL 14+ ในเครื่อง dev
- ผู้ใช้รู้พื้นฐาน npm, git, และ database

## 9. Risks / ความเสี่ยง
| ID | Risk | Mitigation |
|---|---|---|
| R-01 | Schema เปลี่ยนระหว่างพัฒนา ทำ migration ยุ่ง | ใช้ Prisma migrate, commit migration ทุกครั้ง |
| R-02 | Video upload กิน bandwidth | เริ่มจาก URL-based, ขยับไป object storage ภายหลัง |
| R-03 | Auth flow มีช่องโหว่ | ใช้ bcrypt + JWT มาตรฐาน, validate ทุก input |
