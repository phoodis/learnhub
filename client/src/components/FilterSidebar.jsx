import { SlidersHorizontal, RotateCcw } from 'lucide-react';
import { MOCK_CATEGORIES } from '../data/mockCourses.js';

const LEVELS = ['BEGINNER', 'INTERMEDIATE', 'ADVANCED'];
const FORMATS = ['ONLINE', 'OFFLINE', 'HYBRID'];

export default function FilterSidebar({ filters, setFilters, onReset }) {
  function update(key, value) {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <aside className="card sticky top-20 h-fit p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="inline-flex items-center gap-2 text-base font-semibold">
          <SlidersHorizontal size={18} className="text-brand-600" /> ตัวกรอง
        </h3>
        <button onClick={onReset} className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-brand-600">
          <RotateCcw size={12} /> รีเซ็ต
        </button>
      </div>

      {/* Category */}
      <Section title="หมวดหมู่">
        <select
          className="input"
          value={filters.category}
          onChange={(e) => update('category', e.target.value)}
        >
          <option value="">ทั้งหมด</option>
          {MOCK_CATEGORIES.map((c) => (
            <option key={c.id} value={c.slug}>{c.name}</option>
          ))}
        </select>
      </Section>

      {/* Price range */}
      <Section title="ช่วงราคา (฿)">
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number" min="0" placeholder="ต่ำสุด"
            className="input"
            value={filters.minPrice}
            onChange={(e) => update('minPrice', e.target.value)}
          />
          <input
            type="number" min="0" placeholder="สูงสุด"
            className="input"
            value={filters.maxPrice}
            onChange={(e) => update('maxPrice', e.target.value)}
          />
        </div>
        <input
          type="range" min="0" max="10000" step="100"
          value={filters.maxPrice || 10000}
          onChange={(e) => update('maxPrice', e.target.value)}
          className="mt-3 w-full accent-brand-500"
        />
        <div className="mt-1 flex justify-between text-xs text-slate-500">
          <span>0</span><span>{Number(filters.maxPrice || 10000).toLocaleString()}</span>
        </div>
      </Section>

      {/* Level */}
      <Section title="ระดับ">
        <div className="flex flex-wrap gap-2">
          {LEVELS.map((l) => (
            <Chip
              key={l}
              active={filters.level === l}
              onClick={() => update('level', filters.level === l ? '' : l)}
            >
              {l}
            </Chip>
          ))}
        </div>
      </Section>

      {/* Format */}
      <Section title="รูปแบบการเรียน">
        <div className="flex flex-wrap gap-2">
          {FORMATS.map((f) => (
            <Chip
              key={f}
              active={filters.format === f}
              onClick={() => update('format', filters.format === f ? '' : f)}
            >
              {f}
            </Chip>
          ))}
        </div>
      </Section>
    </aside>
  );
}

function Section({ title, children }) {
  return (
    <div className="mb-5">
      <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-deep/60">{title}</div>
      {children}
    </div>
  );
}

function Chip({ active, children, onClick }) {
  return (
    <button
      onClick={onClick}
      className={[
        'rounded-full border px-3 py-1 text-xs font-medium transition-colors',
        active
          ? 'border-brand-500 bg-brand-50 text-brand-700'
          : 'border-slate-200 text-slate-600 hover:border-brand-300 hover:text-brand-700',
      ].join(' ')}
    >
      {children}
    </button>
  );
}
