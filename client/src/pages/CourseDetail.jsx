import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, Users, Clock, MapPin, Calendar, PlayCircle, ShoppingCart, ShieldCheck, ChevronLeft } from 'lucide-react';
import { MOCK_COURSES } from '../data/mockCourses.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const course = MOCK_COURSES.find((c) => c.id === id);

  if (!course) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h2 className="text-2xl font-bold">ไม่พบคอร์สที่คุณค้นหา</h2>
        <Link to="/browse" className="btn-primary mt-6">กลับไปดูคอร์สอื่น</Link>
      </div>
    );
  }

  function handleEnroll() {
    if (!user) {
      navigate('/login', { state: { from: { pathname: `/courses/${id}` } } });
      return;
    }
    alert(`สมัครเรียน "${course.title}" สำเร็จ! (mock — เชื่อม API จริงในเฟสถัดไป)`);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-brand-600"
      >
        <ChevronLeft size={16} /> กลับ
      </button>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        {/* Left column */}
        <div>
          <div className="badge mb-3 bg-brand-50 text-brand-700">{course.category?.name}</div>
          <h1 className="text-3xl font-extrabold leading-tight md:text-4xl">{course.title}</h1>
          <p className="mt-3 text-slate-600">{course.description}</p>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
            <span className="inline-flex items-center gap-1.5">
              <Star size={16} className="fill-amber-400 text-amber-400" />
              <span className="font-semibold">{course.rating?.toFixed(1)}</span>
              <span className="text-slate-500">({course.ratingCount} รีวิว)</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-600">
              <Users size={16} /> {course.enrollmentCount?.toLocaleString()} ผู้เรียน
            </span>
            <span className="badge bg-slate-100 text-slate-700">{course.level}</span>
            <span className="badge bg-cyan-50 text-cyan-700">{course.format}</span>
          </div>

          {/* Preview video */}
          <div className="card mt-6 overflow-hidden">
            {course.previewVideoUrl ? (
              <div className="relative aspect-video bg-black">
                <iframe
                  src={course.previewVideoUrl}
                  title={`${course.title} preview`}
                  className="absolute inset-0 h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="relative aspect-video">
                <img src={course.thumbnailUrl} alt="" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 grid place-items-center bg-black/30 text-white">
                  <div className="flex items-center gap-2"><PlayCircle size={28} /> วิดีโอตัวอย่างยังไม่มี</div>
                </div>
              </div>
            )}
          </div>

          {/* Curriculum (stub) */}
          <section className="mt-8">
            <h2 className="text-xl font-bold">หลักสูตร / Curriculum</h2>
            <ul className="card mt-3 divide-y divide-slate-100">
              {[
                'แนะนำคอร์สและตั้งค่าเครื่องมือ',
                'พื้นฐานที่ต้องรู้ก่อนเริ่ม',
                'ปฏิบัติ: สร้างโปรเจกต์แรก',
                'เทคนิคขั้นสูงและ Best Practices',
                'สอบและรับใบประกาศนียบัตร',
              ].map((m, i) => (
                <li key={i} className="flex items-center justify-between px-5 py-3">
                  <span className="text-sm">
                    <span className="mr-3 inline-block w-6 text-slate-400">{String(i + 1).padStart(2, '0')}</span>
                    {m}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                    <Clock size={12} /> 25 นาที
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* Instructor */}
          <section className="mt-8">
            <h2 className="text-xl font-bold">ผู้สอน / Instructor</h2>
            <div className="card mt-3 flex items-center gap-4 p-5">
              <div className="grid h-14 w-14 place-items-center rounded-full bg-brand-gradient text-lg font-bold text-white">
                {course.instructor?.name?.[0] ?? '?'}
              </div>
              <div>
                <div className="font-semibold">{course.instructor?.name}</div>
                <div className="text-sm text-slate-500">ผู้เชี่ยวชาญในสาย {course.category?.name}</div>
              </div>
            </div>
          </section>
        </div>

        {/* Right sticky pricing card */}
        <aside className="lg:sticky lg:top-20 lg:h-fit">
          <div className="card overflow-hidden">
            <img src={course.thumbnailUrl} alt="" className="aspect-video w-full object-cover" />
            <div className="space-y-3 p-5">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold text-brand-700">
                  ฿{Number(course.price).toLocaleString()}
                </span>
              </div>

              {course.format !== 'ONLINE' && (
                <div className="space-y-1 text-sm text-slate-600">
                  {course.location && (
                    <div className="inline-flex items-center gap-1.5"><MapPin size={14} /> {course.location}</div>
                  )}
                  {course.startDate && (
                    <div className="inline-flex items-center gap-1.5"><Calendar size={14} /> เริ่ม {course.startDate}</div>
                  )}
                  {course.seats && (
                    <div className="inline-flex items-center gap-1.5"><Users size={14} /> ที่นั่ง {course.seats} คน</div>
                  )}
                </div>
              )}

              <button onClick={handleEnroll} className="btn-primary w-full">
                <ShoppingCart size={16} /> สมัครเรียนเลย
              </button>
              <button className="btn-secondary w-full">เพิ่มเข้ารายการสนใจ</button>

              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li className="inline-flex items-center gap-2"><ShieldCheck size={14} className="text-brand-600" /> รับประกันคืนเงินภายใน 7 วัน</li>
                <li className="inline-flex items-center gap-2"><Clock size={14} className="text-brand-600" /> เข้าถึงคอร์สตลอดชีพ</li>
                <li className="inline-flex items-center gap-2"><PlayCircle size={14} className="text-brand-600" /> วิดีโอ HD พร้อมซับไทย</li>
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
