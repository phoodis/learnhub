import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Zap, ShieldCheck, Trophy, Code, Palette, Briefcase, Megaphone, Camera, Music } from 'lucide-react';
import CourseCard from '../components/CourseCard.jsx';
import { MOCK_COURSES, MOCK_CATEGORIES } from '../data/mockCourses.js';

const ICONS = { code: Code, palette: Palette, briefcase: Briefcase, megaphone: Megaphone, camera: Camera, music: Music };

export default function Home() {
  const featured = [...MOCK_COURSES].sort((a, b) => b.enrollmentCount - a.enrollmentCount).slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-deep text-white">
        <div className="absolute inset-0 bg-hero-mesh opacity-90" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 md:py-28">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <span className="badge mb-4 border border-white/20 bg-white/10 text-cyan-200 backdrop-blur">
                <Sparkles size={12} /> เปิดตัวแล้ว — ระบบเรียนรู้ยุคใหม่
              </span>
              <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
                เรียนรู้จากผู้สอนตัวจริง
                <br />
                <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-blue-200 bg-clip-text text-transparent">
                  ในที่เดียว ครบทั้งออนไลน์และออฟไลน์
                </span>
              </h1>
              <p className="mt-5 max-w-xl text-base text-white/70 md:text-lg">
                ค้นหาคอร์สหลากหลายหมวดหมู่ พร้อมวิดีโอตัวอย่าง รีวิวจริง
                และระบบกรองที่ช่วยให้คุณเจอคอร์สที่ใช่ในไม่กี่คลิก
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/browse" className="btn-primary">
                  เริ่มเลือกคอร์ส <ArrowRight size={16} />
                </Link>
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-5 py-2.5 font-semibold backdrop-blur hover:bg-white/10"
                >
                  เป็นผู้สอนกับเรา
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/60">
                <Stat label="คอร์ส" value="1,200+" />
                <Stat label="ผู้สอน" value="350+" />
                <Stat label="ผู้เรียน" value="45k+" />
                <Stat label="คะแนนเฉลี่ย" value="4.8/5" />
              </div>
            </div>

            <div className="relative hidden md:block">
              <div className="absolute -left-6 -top-6 h-72 w-72 rounded-full bg-cyan-400/30 blur-3xl" />
              <div className="absolute -bottom-10 right-0 h-72 w-72 rounded-full bg-brand-500/40 blur-3xl" />
              <div className="relative grid grid-cols-2 gap-4">
                {featured.slice(0, 4).map((c, i) => (
                  <div
                    key={c.id}
                    className={`overflow-hidden rounded-2xl border border-white/15 bg-white/10 backdrop-blur transition-transform ${i % 2 === 0 ? 'translate-y-4' : ''}`}
                  >
                    <img src={c.thumbnailUrl} alt="" className="aspect-video w-full object-cover" />
                    <div className="p-3">
                      <div className="text-xs text-cyan-200">{c.category?.name}</div>
                      <div className="line-clamp-1 text-sm font-semibold">{c.title}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">หมวดหมู่ยอดนิยม</h2>
            <p className="mt-1 text-sm text-slate-500">เลือกสายที่คุณสนใจและเริ่มเดินทาง</p>
          </div>
          <Link to="/browse" className="hidden text-sm font-semibold text-brand-600 hover:text-brand-700 md:inline">
            ดูทั้งหมด →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {MOCK_CATEGORIES.map((c) => {
            const Icon = ICONS[c.iconName] ?? Code;
            return (
              <Link
                key={c.id}
                to={`/browse?category=${c.slug}`}
                className="group card flex flex-col items-center gap-2 p-5 text-center transition-all hover:-translate-y-1 hover:shadow-glow"
              >
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-gradient group-hover:text-white">
                  <Icon size={22} />
                </div>
                <div className="text-sm font-semibold">{c.name}</div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Features */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-14 md:grid-cols-3">
          <Feature
            Icon={Zap}
            title="ค้นหาเร็ว ตรงใจ"
            desc="ระบบกรองตามหมวดหมู่ ราคา ระดับ และรูปแบบการเรียน"
          />
          <Feature
            Icon={ShieldCheck}
            title="ผู้สอนคุณภาพ"
            desc="ตรวจสอบประวัติผู้สอนและมีระบบรีวิวจากผู้เรียนจริง"
          />
          <Feature
            Icon={Trophy}
            title="ออนไลน์ + ออฟไลน์"
            desc="รองรับคอร์สวิดีโอ เวิร์กชอป และ hybrid ได้ในที่เดียว"
          />
        </div>
      </section>

      {/* Featured courses */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">คอร์สยอดนิยม</h2>
            <p className="mt-1 text-sm text-slate-500">ที่ผู้เรียนเลือกมากที่สุดในเดือนนี้</p>
          </div>
          <Link to="/browse" className="text-sm font-semibold text-brand-600 hover:text-brand-700">
            ดูทั้งหมด →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((c) => <CourseCard key={c.id} course={c} />)}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-16">
        <div className="card relative overflow-hidden bg-brand-gradient gradient-bar p-10 text-white">
          <div className="relative z-10 grid items-center gap-6 md:grid-cols-[1fr_auto]">
            <div>
              <h3 className="text-2xl font-bold md:text-3xl">มีของดี? มาเป็นผู้สอนกับ LearnHub</h3>
              <p className="mt-2 max-w-2xl text-white/90">
                เผยแพร่คอร์สออนไลน์/ออฟไลน์ แนบวิดีโอตัวอย่าง และรับการชำระเงินจากผู้เรียนทั่วประเทศ
              </p>
            </div>
            <Link to="/register" className="btn-secondary !text-brand-700">
              สมัครเป็นผู้สอน <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div>
      <div className="text-2xl font-bold text-white">{value}</div>
      <div className="text-xs uppercase tracking-wider">{label}</div>
    </div>
  );
}

function Feature({ Icon, title, desc }) {
  return (
    <div className="card p-6">
      <div className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-brand-gradient text-white">
        <Icon size={20} />
      </div>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-slate-500">{desc}</p>
    </div>
  );
}
