import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, GraduationCap, User, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [role, setRole] = useState('STUDENT');
  const [form, setForm] = useState({
    name: '', email: '', password: '', confirm: '',
    bio: '', expertise: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (form.password.length < 8) return setError('รหัสผ่านต้องอย่างน้อย 8 ตัวอักษร');
    if (form.password !== form.confirm) return setError('รหัสผ่านยืนยันไม่ตรงกัน');

    setLoading(true);
    try {
      const payload = {
        name: form.name,
        email: form.email,
        password: form.password,
        role,
        ...(role === 'INSTRUCTOR' && { bio: form.bio, expertise: form.expertise }),
      };
      await register(payload);
      navigate(role === 'INSTRUCTOR' ? '/instructor' : '/');
    } catch (err) {
      if (err?.code === 'ERR_NETWORK' || err?.response?.status === 404) {
        mockRegister();
      } else {
        setError(err.response?.data?.error ?? 'สมัครสมาชิกไม่สำเร็จ');
      }
    } finally {
      setLoading(false);
    }
  }

  function mockRegister() {
    const fake = {
      user: { id: 'demo', email: form.email, name: form.name, role },
      token: 'demo-token',
    };
    localStorage.setItem('learnhub.auth', JSON.stringify(fake));
    window.location.assign(role === 'INSTRUCTOR' ? '/instructor' : '/');
  }

  return (
    <div className="mx-auto grid min-h-[calc(100vh-12rem)] max-w-6xl items-center gap-10 px-4 py-12 md:grid-cols-2">
      <div className="card mx-auto w-full max-w-md p-8 md:order-2">
        <h1 className="text-2xl font-bold">สมัครสมาชิก</h1>
        <p className="mt-1 text-sm text-slate-500">มีบัญชีแล้ว? <Link to="/login" className="font-semibold text-brand-600 hover:text-brand-700">เข้าสู่ระบบ</Link></p>

        {/* Role toggle */}
        <div className="mt-6 grid grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-1">
          <RoleButton active={role === 'STUDENT'} onClick={() => setRole('STUDENT')} Icon={User} label="ผู้เรียน" />
          <RoleButton active={role === 'INSTRUCTOR'} onClick={() => setRole('INSTRUCTOR')} Icon={GraduationCap} label="ผู้สอน" />
        </div>

        {error && (
          <div className="mt-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            <AlertCircle size={16} className="mt-0.5" /> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="label">ชื่อที่แสดง</label>
            <input
              required className="input"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder={role === 'INSTRUCTOR' ? 'เช่น Alex Teacher' : 'เช่น Sam Learner'}
            />
          </div>
          <div>
            <label className="label">อีเมล</label>
            <input
              type="email" required autoComplete="email"
              className="input"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">รหัสผ่าน</label>
              <input
                type="password" required autoComplete="new-password" minLength={8}
                className="input"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </div>
            <div>
              <label className="label">ยืนยันรหัสผ่าน</label>
              <input
                type="password" required autoComplete="new-password"
                className="input"
                value={form.confirm}
                onChange={(e) => setForm({ ...form, confirm: e.target.value })}
              />
            </div>
          </div>

          {role === 'INSTRUCTOR' && (
            <div className="space-y-4 rounded-xl border border-brand-100 bg-brand-50/50 p-4">
              <div>
                <label className="label">ความเชี่ยวชาญ</label>
                <input
                  className="input"
                  placeholder="เช่น Web Development, UX Design"
                  value={form.expertise}
                  onChange={(e) => setForm({ ...form, expertise: e.target.value })}
                />
              </div>
              <div>
                <label className="label">แนะนำตัวสั้น ๆ (bio)</label>
                <textarea
                  rows={3}
                  className="input resize-none"
                  placeholder="ประสบการณ์ของคุณ, สอนเรื่องอะไรได้บ้าง"
                  value={form.bio}
                  onChange={(e) => setForm({ ...form, bio: e.target.value })}
                />
              </div>
            </div>
          )}

          <button type="submit" disabled={loading} className="btn-primary w-full">
            <UserPlus size={16} /> {loading ? 'กำลังสมัคร...' : `สมัครเป็น${role === 'INSTRUCTOR' ? 'ผู้สอน' : 'ผู้เรียน'}`}
          </button>

          <p className="text-center text-xs text-slate-400">
            เมื่อสมัครคุณยอมรับ <a className="underline">เงื่อนไขการใช้งาน</a> และ <a className="underline">นโยบายความเป็นส่วนตัว</a>
          </p>
        </form>
      </div>

      <div className="hidden md:block md:order-1">
        <div className="card relative overflow-hidden bg-deep p-10 text-white">
          <div className="absolute inset-0 bg-hero-mesh opacity-90" />
          <div className="relative">
            <h2 className="text-3xl font-bold leading-tight">
              {role === 'INSTRUCTOR' ? 'แชร์ความรู้ สร้างรายได้' : 'เรียนรู้สิ่งที่ใช่ ในแบบของคุณ'}
            </h2>
            <p className="mt-2 text-white/70">
              {role === 'INSTRUCTOR'
                ? 'สร้างคอร์สออนไลน์/ออฟไลน์ อัปโหลดวิดีโอตัวอย่าง และเข้าถึงผู้เรียนทั่วประเทศ'
                : 'เข้าถึงคอร์สคุณภาพหลากหลายหมวดหมู่ พร้อมระบบกรองที่ทรงพลัง'}
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs text-cyan-200 backdrop-blur">
              คุณกำลังเลือกสมัครเป็น <strong className="ml-1">{role === 'INSTRUCTOR' ? 'ผู้สอน' : 'ผู้เรียน'}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RoleButton({ active, onClick, Icon, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        'flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all',
        active
          ? 'bg-white text-brand-700 shadow-card'
          : 'text-slate-500 hover:text-deep',
      ].join(' ')}
    >
      <Icon size={16} /> {label}
    </button>
  );
}
