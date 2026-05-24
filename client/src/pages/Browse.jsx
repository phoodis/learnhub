import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import CourseCard from '../components/CourseCard.jsx';
import FilterSidebar from '../components/FilterSidebar.jsx';
import { MOCK_COURSES } from '../data/mockCourses.js';

const SORT_OPTIONS = [
  { value: 'newest',    label: 'ล่าสุด' },
  { value: 'popular',   label: 'ความนิยม' },
  { value: 'priceAsc',  label: 'ราคาต่ำ → สูง' },
  { value: 'priceDesc', label: 'ราคาสูง → ต่ำ' },
  { value: 'rating',    label: 'คะแนนสูงสุด' },
];

const defaultFilters = {
  category: '',
  minPrice: '',
  maxPrice: '',
  level: '',
  format: '',
};

export default function Browse() {
  const [params, setParams] = useSearchParams();
  const initialCategory = params.get('category') ?? '';
  const initialQ = params.get('q') ?? '';

  const [filters, setFilters] = useState({ ...defaultFilters, category: initialCategory });
  const [sort, setSort] = useState('newest');
  const [q, setQ] = useState(initialQ);

  // Keep URL in sync (for deep linking)
  useEffect(() => {
    const next = new URLSearchParams();
    if (filters.category) next.set('category', filters.category);
    if (q) next.set('q', q);
    setParams(next, { replace: true });
  }, [filters.category, q, setParams]);

  const results = useMemo(() => {
    let list = [...MOCK_COURSES];

    if (filters.category) list = list.filter((c) => c.category.slug === filters.category);
    if (filters.level)    list = list.filter((c) => c.level === filters.level);
    if (filters.format)   list = list.filter((c) => c.format === filters.format);
    if (filters.minPrice) list = list.filter((c) => c.price >= Number(filters.minPrice));
    if (filters.maxPrice) list = list.filter((c) => c.price <= Number(filters.maxPrice));

    if (q) {
      const needle = q.toLowerCase();
      list = list.filter(
        (c) =>
          c.title.toLowerCase().includes(needle) ||
          c.description.toLowerCase().includes(needle),
      );
    }

    list.sort((a, b) => {
      switch (sort) {
        case 'popular':   return b.enrollmentCount - a.enrollmentCount;
        case 'priceAsc':  return a.price - b.price;
        case 'priceDesc': return b.price - a.price;
        case 'rating':    return b.rating - a.rating;
        case 'newest':
        default:          return new Date(b.createdAt) - new Date(a.createdAt);
      }
    });

    return list;
  }, [filters, sort, q]);

  function resetAll() {
    setFilters(defaultFilters);
    setSort('newest');
    setQ('');
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <header className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-2xl font-bold md:text-3xl">เลือกคอร์สที่ใช่สำหรับคุณ</h1>
          <p className="mt-1 text-sm text-slate-500">
            พบ <span className="font-semibold text-deep">{results.length}</span> คอร์สจากตัวกรองปัจจุบัน
          </p>
        </div>

        <div className="flex flex-1 flex-col gap-3 sm:flex-row md:max-w-2xl">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              className="input pl-10 pr-9"
              placeholder="ค้นหาคอร์ส, ผู้สอน, หัวข้อ..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            {q && (
              <button
                onClick={() => setQ('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-100"
              >
                <X size={14} />
              </button>
            )}
          </div>
          <select className="input sm:w-48" value={sort} onChange={(e) => setSort(e.target.value)}>
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>เรียง: {o.label}</option>
            ))}
          </select>
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <FilterSidebar filters={filters} setFilters={setFilters} onReset={resetAll} />

        {results.length === 0 ? (
          <div className="card grid place-items-center p-16 text-center">
            <p className="text-lg font-semibold">ไม่พบคอร์สที่ตรงกับเงื่อนไข</p>
            <p className="mt-1 text-sm text-slate-500">ลองรีเซ็ตตัวกรองหรือเปลี่ยนคำค้นหา</p>
            <button onClick={resetAll} className="btn-primary mt-4">รีเซ็ตตัวกรอง</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((c) => <CourseCard key={c.id} course={c} />)}
          </div>
        )}
      </div>
    </div>
  );
}
