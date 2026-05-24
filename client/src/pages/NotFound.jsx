import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="mx-auto grid min-h-[60vh] max-w-xl place-items-center px-4 text-center">
      <div>
        <Compass size={56} className="mx-auto text-brand-500" />
        <h1 className="mt-4 text-6xl font-extrabold text-deep">404</h1>
        <p className="mt-2 text-slate-500">ไม่พบหน้าที่คุณต้องการ</p>
        <Link to="/" className="btn-primary mt-6">กลับหน้าแรก</Link>
      </div>
    </div>
  );
}
