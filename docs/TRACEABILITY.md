# Traceability Matrix — LearnHub
# ตารางตรวจสอบย้อนกลับ — LearnHub

โยง Requirement → Design → Code → How to verify

| Req ID | Requirement | Design / API | Frontend file | Backend file | How to verify |
|---|---|---|---|---|---|
| FR-01 | สมัครเลือก role STUDENT/INSTRUCTOR | `POST /api/auth/register` | `client/src/pages/Register.jsx` | `server/src/controllers/auth.controller.js` (`register`) | กรอกฟอร์มแล้วได้ token + user.role ตรงกับที่เลือก |
| FR-02 | Login + JWT | `POST /api/auth/login` | `client/src/pages/Login.jsx`, `AuthContext.jsx` | `auth.controller.js` (`login`) | ส่ง email+password ที่ถูก → ได้ token; ถ้าผิด → 401 |
| FR-03 | ป้องกัน route ตาม role | middleware `requireAuth`, `requireRole` | `client/src/components/ProtectedRoute.jsx` | `server/src/middleware/auth.middleware.js` | เข้า `/instructor` ตอนเป็น STUDENT → redirect; เรียก POST /api/courses ไม่มี role → 403 |
| FR-04 | ดู course list | `GET /api/courses` | `client/src/pages/Browse.jsx`, `Home.jsx` | `course.controller.js` (`listCourses`) | เปิดหน้า Browse → เห็นการ์ดคอร์ส |
| FR-05 | Filter หมวด/ราคา/ระดับ/รูปแบบ | query params | `client/src/components/FilterSidebar.jsx` | `listCourses` (where) | เลือกตัวกรอง → จำนวนผลลัพธ์เปลี่ยน |
| FR-06 | Sort popular/newest/price/rating | `sort` query | sort dropdown ใน Browse | `listCourses` (orderBy) | เปลี่ยน sort → ลำดับการ์ดเปลี่ยน |
| FR-07 | ค้นหาด้วยคำค้น | `?q=` | input ใน Browse | `listCourses` (OR contains) | พิมพ์คำในช่องค้นหา → กรองตาม title/description |
| FR-08 | Course detail + preview video | `GET /api/courses/:id` | `client/src/pages/CourseDetail.jsx` | `getCourse` | คลิกการ์ด → เห็นรายละเอียด + iframe วิดีโอ |
| FR-09 | Instructor CRUD course | `POST/PUT/DELETE /api/courses[/:id]` | `client/src/pages/AddCourse.jsx`, `InstructorDashboard.jsx` | `createCourse`, `updateCourse`, `deleteCourse` | สมัครเป็น instructor → เปิด `/instructor/courses/new` → กรอก → submit |
| FR-10 | Format ONLINE/OFFLINE/HYBRID | enum `CourseFormat` | format selector ใน AddCourse | `schema.prisma`, `CourseCreateSchema` | เลือก format → ฟิลด์ location/startDate ปรากฏเมื่อไม่ใช่ ONLINE |
| FR-11 | Preview video URL | field `previewVideoUrl` | input + iframe preview ใน AddCourse, CourseDetail | `Course.previewVideoUrl` | กรอก URL → preview iframe แสดง |
| FR-12 | Instructor dashboard | `GET /api/instructor/courses` | `client/src/pages/InstructorDashboard.jsx` | `listMyCourses` | login เป็น instructor → เปิด `/instructor` → เห็นสถิติ + ตาราง |
| FR-13 | Enrollment | `POST /api/enrollments` | ปุ่ม "สมัครเรียน" ใน CourseDetail | `enrollment.controller.js` (`enroll`) | กดปุ่ม → enrollment record ถูกสร้าง |
| FR-14 | My Courses (student) | `GET /api/enrollments/me` | `client/src/pages/StudentDashboard.jsx` | `myEnrollments` | login เป็น student → `/my-courses` |
| NFR-01 | Performance | Vite + code-split friendly + DB indexes | — | `schema.prisma` (`@@index`) | dev server เปิด < 2s; lighthouse score |
| NFR-02 | Security | bcrypt, JWT, validation, helmet, CORS | — | `auth.controller.js`, `middleware/*`, `index.js` | password hash; token verify; helmet headers |
| NFR-03 | Responsive UI | TailwindCSS responsive utilities | ทุกหน้าใช้ `md:`/`lg:` breakpoints | — | resize browser; ไม่มี horizontal scroll |
| NFR-04 | Blue tech theme | Custom palette ใน tailwind config | `client/tailwind.config.js`, `index.css` | — | ตรวจ palette `brand.*` + gradients |
| NFR-05 | Maintainability | แยก concern, Prisma, ESLint-friendly | โครงสร้างโฟลเดอร์ | โครงสร้างโฟลเดอร์ | code review checklist |
| NFR-06 | Scalability | Stateless JWT, indexed DB | — | `schema.prisma` indexes | EXPLAIN ANALYZE บน list query |

## ความครอบคลุม / Coverage Summary

- **Functional requirements:** 14/14 (100%) — ครอบคลุมโดย UI + API skeleton (CRUD route stubs พร้อมใช้)
- **Non-functional requirements:** 6/6 (100%) — มีการออกแบบรองรับ ยังต้องวัดผลจริงเมื่อ deploy
- **ส่วนที่ยังเป็น mock ในรอบ Skeleton:**
  - การ enroll และ My Courses ใน UI ใช้ mock data (backend stub พร้อมทำงาน เมื่อมี DB จริง)
  - File upload สำหรับ video/thumbnail ใช้ URL-based (รอเฟสถัดไป)
  - Payment integration ไม่ได้อยู่ในขอบเขตรอบนี้
