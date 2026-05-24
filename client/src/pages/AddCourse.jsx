import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, X, Globe2, Building2, Layers, PlayCircle, Image as ImageIcon, ChevronLeft } from 'lucide-react';
import { MOCK_CATEGORIES } from '../data/mockCourses.js';

const LEVELS = ['BEGINNER', 'INTERMEDIATE', 'ADVANCED'];

const FORMATS = [
  { value: 'ONLINE',  label: 'ออนไลน์',   desc: 'วิดีโอเรียนเองตลอดเวลา', Icon: Globe2 },
  { value: 'OFFLINE', label: 'ออฟไลน์',   desc: 'เวิร์กชอป/คลาสในสถานที่จริง', Icon: Building2 },
  { value: 'HYBRID',  label: 'ผสมผสาน',  desc: 'มีทั้งวิดีโอและคลาสสด', Icon: Layers },
];

export default function AddCourse() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '',
    description: '',
    categoryId: '',
    level: 'BEGINNER',
    format: 'ONLINE',
    price: '',
    thumbnailUrl: '',
    previewVideoUrl: '',
    location: '',
    startDate: '',
    endDate: '',
    seats: '',
    isPublished: false,
  });
  const [saving, setSaving] = useState(false);

  function setField(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    // Mock save — in real backend, POST /api/courses
    setTimeout(() => {
      alert(`สร้างคอร์ส "${form.title}" สำเร็จ! (mock — เชื่อม API จริงในเฟสถัดไป)`);
      navigate('/instructor');
    }, 600);
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-brand-600"
      >
        <ChevronLeft size={16} /> กลับ
      </button>

      <header className="mb-6">
        <h1 className="text-3xl font-bold">เพิ่มคอร์สใหม่</h1>
        <p className="mt-1 text-slate-500">กรอกข้อมูลคอร์สของคุณ — เผยแพร่ได้ทันทีหรือบันทึกเป็น draft</p>
      </header>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic info */}
        <section className="card p-6">
          <h2 className="mb-4 text-lg font-semibold">ข้อมูลพื้นฐาน</h2>
          <div className="space-y-4">
            <div>
              <label className="label">ชื่อคอร์ส *</label>
              <input
                required minLength={3}
                className="input"
                placeholder="เช่น React from Zero to Hero"
                value={form.title}
                onChange={(e) => setField('title', e.target.value)}
              />
            </div>
            <div>
              <label className="label">รายละเอียดคอร์ส *</label>
              <textarea
                required minLength={10} rows={4}
                className="input resize-none"
                placeholder="เนื้อหาที่จะสอน, สิ่งที่ผู้เรียนจะได้รับ"
                value={form.description}
                onChange={(e) => setField('description', e.target.value)}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="label">หมวดหมู่ *</label>
                <select
                  required
                  className="input"
                  value={form.categoryId}
                  onChange={(e) => setField('categoryId', e.target.value)}
                >
                  <option value="">-- เลือก --</option>
                  {MOCK_CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label">ระดับ *</label>
                <select
                  className="input"
                  value={form.level}
                  onChange={(e) => setField('level', e.target.value)}
                >
                  {LEVELS.map((l) => <option key={l} value={l}>{l}</option>)}
                </select>
              </div>
              <div>
                <label className="label">ราคา (฿) *</label>
                <input
                  type="number" min="0" required
                  className="input"
                  placeholder="0"
                  value={form.price}
                  onChange={(e) => setField('price', e.target.value)}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Format selector */}
        <section className="card p-6">
          <h2 className="mb-4 text-lg font-semibold">รูปแบบการเรียน</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {FORMATS.map((f) => (
              <button
                key={f.value}
                type="button"
                onClick={() => setField('format', f.value)}
                className={[
                  'flex items-start gap-3 rounded-2xl border-2 p-4 text-left transition-all',
                  form.format === f.value
                    ? 'border-brand-500 bg-brand-50/50 shadow-glow'
                    : 'border-slate-200 hover:border-brand-300',
                ].join(' ')}
              >
                <div className={[
                  'grid h-10 w-10 flex-none place-items-center rounded-xl',
                  form.format === f.value ? 'bg-brand-gradient text-white' : 'bg-slate-100 text-slate-600',
                ].join(' ')}>
                  <f.Icon size={18} />
                </div>
                <div>
                  <div className="font-semibold">{f.label}</div>
                  <div className="text-xs text-slate-500">{f.desc}</div>
                </div>
              </button>
            ))}
          </div>

          {/* Offline / hybrid extra fields */}
          {form.format !== 'ONLINE' && (
            <div className="mt-5 grid gap-4 rounded-xl border border-amber-200 bg-amber-50/50 p-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="label">สถานที่จัด *</label>
                <input
                  required={form.format !== 'ONLINE'}
                  className="input"
                  placeholder="เช่น Bangkok, Thailand"
                  value={form.location}
                  onChange={(e) => setField('location', e.target.value)}
                />
              </div>
              <div>
                <label className="label">วันที่เริ่ม</label>
                <input
                  type="date" className="input"
                  value={form.startDate}
                  onChange={(e) => setField('startDate', e.target.value)}
                />
              </div>
              <div>
                <label className="label">วันที่สิ้นสุด</label>
                <input
                  type="date" className="input"
                  value={form.endDate}
                  onChange={(e) => setField('endDate', e.target.value)}
                />
              </div>
              <div>
                <label className="label">จำนวนที่นั่ง</label>
                <input
                  type="number" min="1" className="input"
                  placeholder="เช่น 20"
                  value={form.seats}
                  onChange={(e) => setField('seats', e.target.value)}
                />
              </div>
            </div>
          )}
        </section>

        {/* Media */}
        <section className="card p-6">
          <h2 className="mb-4 text-lg font-semibold">สื่อประกอบ</h2>
          <div className="space-y-4">
            <div>
              <label className="label inline-flex items-center gap-1">
                <ImageIcon size={14} /> URL รูปปก
              </label>
              <input
                type="url"
                className="input"
                placeholder="https://..."
                value={form.thumbnailUrl}
                onChange={(e) => setField('thumbnailUrl', e.target.value)}
              />
            </div>
            <div>
              <label className="label inline-flex items-center gap-1">
                <PlayCircle size={14} /> URL วิดีโอตัวอย่าง (YouTube embed หรือ mp4)
              </label>
              <input
                type="url"
                className="input"
                placeholder="https://www.youtube.com/embed/..."
                value={form.previewVideoUrl}
                onChange={(e) => setField('previewVideoUrl', e.target.value)}
              />
              <p className="mt-1 text-xs text-slate-400">
                ผู้เรียนจะเห็นวิดีโอนี้ในหน้ารายละเอียดคอร์ส
              </p>
            </div>
            {form.previewVideoUrl && (
              <div className="card overflow-hidden">
                <div className="relative aspect-video bg-black">
                  <iframe
                    src={form.previewVideoUrl}
                    title="Preview"
                    className="absolute inset-0 h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Publish toggle + actions */}
        <section className="card flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
          <label className="inline-flex items-center gap-3 text-sm">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-400"
              checked={form.isPublished}
              onChange={(e) => setField('isPublished', e.target.checked)}
            />
            <span>เผยแพร่ทันที (ถ้าไม่ติ๊กจะบันทึกเป็น draft)</span>
          </label>
          <div className="flex gap-2">
            <button type="button" onClick={() => navigate('/instructor')} className="btn-secondary">
              <X size={16} /> ยกเลิก
            </button>
            <button type="submit" disabled={saving} className="btn-primary">
              <Save size={16} /> {saving ? 'กำลังบันทึก...' : 'บันทึกคอร์ส'}
            </button>
          </div>
        </section>
      </form>
    </div>
  );
}
