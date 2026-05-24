import { GraduationCap, Github, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-4">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-brand-gradient">
              <GraduationCap size={18} className="text-white" />
            </div>
            <span className="text-lg font-bold">LearnHub</span>
          </div>
          <p className="text-sm text-slate-500">
            ตลาดบทเรียนออนไลน์และออฟไลน์สำหรับคนยุคใหม่ — ค้นหา เรียนรู้ และเติบโตไปด้วยกัน
          </p>
        </div>
        <FooterCol title="สำหรับผู้เรียน" items={['ค้นหาคอร์ส', 'หมวดหมู่', 'คอร์สใหม่', 'คอร์สยอดนิยม']} />
        <FooterCol title="สำหรับผู้สอน" items={['เริ่มสอน', 'แนวทางคุณภาพ', 'รายได้และค่าธรรมเนียม', 'เครื่องมือผู้สอน']} />
        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-deep/70">ติดตาม</h4>
          <div className="flex gap-3">
            <a className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:text-brand-600" href="#"><Github size={18} /></a>
            <a className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:text-brand-600" href="#"><Twitter size={18} /></a>
            <a className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:text-brand-600" href="#"><Linkedin size={18} /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-100 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} LearnHub. Built with React + Express + Prisma.
      </div>
    </footer>
  );
}

function FooterCol({ title, items }) {
  return (
    <div>
      <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-deep/70">{title}</h4>
      <ul className="space-y-2 text-sm text-slate-500">
        {items.map((i) => (
          <li key={i}><a href="#" className="hover:text-brand-600">{i}</a></li>
        ))}
      </ul>
    </div>
  );
}
