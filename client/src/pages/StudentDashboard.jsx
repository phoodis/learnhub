import { Link } from 'react-router-dom';
import { BookOpen, PlayCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { MOCK_COURSES } from '../data/mockCourses.js';

export default function StudentDashboard() {
  const { user } = useAuth();
  // Demo: show first 3 mock courses as "enrolled"
  const enrolled = MOCK_COURSES.slice(0, 3).map((c) => ({ ...c, progress: Math.floor(Math.random() * 100) }));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <header className="mb-8">
        <h1 className="text-3xl font-bold">สวัสดี, {user?.name} 👋</h1>
        <p className="mt-1 text-slate-500">คอร์สของคุณและความคืบหน้าการเรียน</p>
      </header>

      {enrolled.length === 0 ? (
        <div className="card grid place-items-center p-16 text-center">
          <BookOpen size={48} className="text-slate-300" />
          <h2 className="mt-4 text-xl font-semibold">ยังไม่มีคอร์สที่ลงทะเบียน</h2>
          <p className="mt-1 text-sm text-slate-500">ลองไปดูคอร์สที่น่าสนใจกัน</p>
          <Link to="/browse" className="btn-primary mt-4">ค้นหาคอร์ส</Link>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {enrolled.map((c) => (
            <div key={c.id} className="card flex gap-4 overflow-hidden p-4">
              <img src={c.thumbnailUrl} alt="" className="h-24 w-32 flex-none rounded-lg object-cover" />
              <div className="flex flex-1 flex-col">
                <Link to={`/courses/${c.id}`} className="line-clamp-2 font-semibold hover:text-brand-700">
                  {c.title}
                </Link>
                <div className="mt-1 text-xs text-slate-500">โดย {c.instructor?.name}</div>

                <div className="mt-auto pt-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500">ความคืบหน้า</span>
                    <span className="font-semibold text-brand-700">{c.progress}%</span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-brand-gradient gradient-bar"
                      style={{ width: `${c.progress}%` }}
                    />
                  </div>
                </div>
              </div>
              <Link to={`/courses/${c.id}`} className="btn-ghost self-center" title="เรียนต่อ">
                <PlayCircle size={20} className="text-brand-600" />
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
