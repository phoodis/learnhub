import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { LogIn, Mail, Lock, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname ?? '/';

  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate(from, { replace: true });
    } catch (err) {
      // Backend not running? Allow demo-mode mock login.
      if (err?.code === 'ERR_NETWORK' || err?.response?.status === 404) {
        mockLogin();
      } else {
        setError(err.response?.data?.error ?? 'เข้าสู่ระบบไม่สำเร็จ');
      }
    } finally {
      setLoading(false);
    }
  }

  // Demo-only fallback when API isn't running yet.
  function mockLogin() {
    const role = form.email.includes('instructor') ? 'INSTRUCTOR' : 'STUDENT';
    const fake = {
      user: { id: 'demo', email: form.email, name: form.email.split('@')[0], role },
      token: 'demo-token',
    };
    localStorage.setItem('learnhub.auth', JSON.stringify(fake));
    window.location.assign(from);
  }

  return (
    <div className="mx-auto grid min-h-[calc(100vh-12rem)] max-w-6xl items-center gap-10 px-4 py-12 md:grid-cols-2">
      <div className="hidden md:block">
        <div className="card relative overflow-hidden bg-deep p-10 text-white">
          <div className="absolute inset-0 bg-hero-mesh opacity-90" />
          <div className="relative">
            <h2 className="text-3xl font-bold leading-tight">ยินดีต้อนรับกลับ</h2>
            <p className="mt-2 text-white/70">
              เข้าสู่ระบบเพื่อเรียนคอร์สต่อ ดูประวัติการเรียน หรือจัดการคอร์สของคุณ
            </p>
            <ul className="mt-6 space-y-2 text-sm text-white/80">
              <li>• เข้าถึงคอร์สที่ซื้อไว้ทุกที่ทุกเวลา</li>
              <li>• ติดตามความคืบหน้าและใบประกาศนียบัตร</li>
              <li>• สำหรับผู้สอน: เพิ่ม/แก้ไขคอร์ส และดูยอดขาย</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="card mx-auto w-full max-w-md p-8">
        <h1 className="text-2xl font-bold">เข้าสู่ระบบ</h1>
        <p className="mt-1 text-sm text-slate-500">ยังไม่มีบัญชี? <Link to="/register" className="font-semibold text-brand-600 hover:text-brand-700">สมัครสมาชิก</Link></p>

        {error && (
          <div className="mt-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            <AlertCircle size={16} className="mt-0.5" /> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="label">อีเมล</label>
            <div className="relative">
              <Mail size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="email" required autoComplete="email"
                className="input pl-10"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
              />
            </div>
          </div>
          <div>
            <label className="label">รหัสผ่าน</label>
            <div className="relative">
              <Lock size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="password" required autoComplete="current-password"
                className="input pl-10"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••"
              />
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full">
            <LogIn size={16} /> {loading ? 'กำลังเข้าสู่ระบบ...' : 'เข้าสู่ระบบ'}
          </button>

          <p className="text-center text-xs text-slate-400">
            หากยังไม่ได้ตั้ง backend ระบบจะเข้าโหมด demo อัตโนมัติ
            (ใช้ "instructor@..." เพื่อจำลอง role ผู้สอน)
          </p>
        </form>
      </div>
    </div>
  );
}
