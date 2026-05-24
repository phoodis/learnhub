import { Link } from 'react-router-dom';
import { Plus, BookOpen, Users, DollarSign, TrendingUp, Edit, Trash2, Eye } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { MOCK_COURSES } from '../data/mockCourses.js';

export default function InstructorDashboard() {
  const { user } = useAuth();

  // Demo: pretend all mock courses belong to this instructor
  const myCourses = MOCK_COURSES.slice(0, 5);
  const totalStudents = myCourses.reduce((s, c) => s + c.enrollmentCount, 0);
  const totalRevenue = myCourses.reduce((s, c) => s + c.enrollmentCount * c.price * 0.7, 0);
  const avgRating =
    myCourses.reduce((s, c) => s + c.rating, 0) / (myCourses.length || 1);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <header className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">หน้าผู้สอน</h1>
          <p className="mt-1 text-slate-500">จัดการคอร์ส ดูสถิติ และอัปเดตเนื้อหา</p>
        </div>
        <Link to="/instructor/courses/new" className="btn-primary self-start">
          <Plus size={16} /> เพิ่มคอร์สใหม่
        </Link>
      </header>

      {/* Stats */}
      <section className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat Icon={BookOpen} label="คอร์สทั้งหมด"   value={myCourses.length} accent="bg-brand-50 text-brand-700" />
        <Stat Icon={Users}    label="ผู้เรียนรวม"     value={totalStudents.toLocaleString()} accent="bg-cyan-50 text-cyan-700" />
        <Stat Icon={DollarSign} label="รายได้สุทธิ" value={`฿${Math.round(totalRevenue).toLocaleString()}`} accent="bg-emerald-50 text-emerald-700" />
        <Stat Icon={TrendingUp} label="คะแนนเฉลี่ย" value={avgRating.toFixed(2)} accent="bg-amber-50 text-amber-700" />
      </section>

      {/* Course table */}
      <section className="card overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <h2 className="font-semibold">คอร์สของฉัน</h2>
          <Link to="/instructor/courses/new" className="btn-secondary text-sm">
            <Plus size={14} /> เพิ่ม
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-3">คอร์ส</th>
                <th className="px-5 py-3">หมวดหมู่</th>
                <th className="px-5 py-3">รูปแบบ</th>
                <th className="px-5 py-3 text-right">ราคา</th>
                <th className="px-5 py-3 text-right">ผู้เรียน</th>
                <th className="px-5 py-3 text-right">คะแนน</th>
                <th className="px-5 py-3 text-right">จัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {myCourses.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <img src={c.thumbnailUrl} alt="" className="h-10 w-16 rounded object-cover" />
                      <Link to={`/courses/${c.id}`} className="font-medium hover:text-brand-700">{c.title}</Link>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-slate-600">{c.category?.name}</td>
                  <td className="px-5 py-3"><span className="badge bg-slate-100 text-slate-700">{c.format}</span></td>
                  <td className="px-5 py-3 text-right font-semibold">฿{c.price.toLocaleString()}</td>
                  <td className="px-5 py-3 text-right">{c.enrollmentCount.toLocaleString()}</td>
                  <td className="px-5 py-3 text-right">{c.rating.toFixed(1)}</td>
                  <td className="px-5 py-3">
                    <div className="flex justify-end gap-1">
                      <button title="ดู" className="btn-ghost p-2"><Eye size={16} /></button>
                      <button title="แก้ไข" className="btn-ghost p-2"><Edit size={16} /></button>
                      <button title="ลบ" className="btn-ghost p-2 text-red-500 hover:bg-red-50"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function Stat({ Icon, label, value, accent }) {
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between">
        <div className={`grid h-10 w-10 place-items-center rounded-xl ${accent}`}>
          <Icon size={18} />
        </div>
      </div>
      <div className="mt-3 text-2xl font-extrabold">{value}</div>
      <div className="text-sm text-slate-500">{label}</div>
    </div>
  );
}
