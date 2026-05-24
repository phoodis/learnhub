import { Link, NavLink, useNavigate } from 'react-router-dom';
import { GraduationCap, LogOut, LayoutDashboard, User, BookOpen, Plus } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-brand-gradient gradient-bar shadow-glow">
            <GraduationCap size={20} className="text-white" />
          </div>
          <span className="text-lg font-extrabold tracking-tight text-deep">
            Learn<span className="text-brand-600">Hub</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          <NavLink to="/" end className={navClass}>
            หน้าแรก
          </NavLink>
          <NavLink to="/browse" className={navClass}>
            คอร์สเรียน
          </NavLink>
          {user?.role === 'STUDENT' && (
            <NavLink to="/my-courses" className={navClass}>
              คอร์สของฉัน
            </NavLink>
          )}
          {user?.role === 'INSTRUCTOR' && (
            <NavLink to="/instructor" className={navClass}>
              Instructor
            </NavLink>
          )}
        </nav>

        <div className="flex items-center gap-2">
          {!user ? (
            <>
              <Link to="/login" className="btn-ghost">
                เข้าสู่ระบบ
              </Link>
              <Link to="/register" className="btn-primary">
                สมัครสมาชิก
              </Link>
            </>
          ) : (
            <>
              {user.role === 'INSTRUCTOR' && (
                <Link to="/instructor/courses/new" className="btn-secondary hidden sm:inline-flex">
                  <Plus size={16} /> เพิ่มคอร์ส
                </Link>
              )}
              <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-1.5 sm:flex">
                <User size={16} className="text-brand-600" />
                <span className="text-sm font-medium">{user.name}</span>
                <span className="badge bg-brand-50 text-brand-700">{roleLabel(user.role)}</span>
              </div>
              <button onClick={handleLogout} className="btn-ghost" title="ออกจากระบบ">
                <LogOut size={16} />
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

function navClass({ isActive }) {
  return [
    'rounded-xl px-3 py-2 text-sm font-medium transition-colors',
    isActive
      ? 'bg-brand-50 text-brand-700'
      : 'text-deep/70 hover:bg-slate-100 hover:text-deep',
  ].join(' ');
}

function roleLabel(role) {
  return role === 'INSTRUCTOR' ? 'ผู้สอน' : role === 'STUDENT' ? 'ผู้เรียน' : role;
}
