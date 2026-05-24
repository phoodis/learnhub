import { Link } from 'react-router-dom';
import { Star, Users, MapPin, Globe2, Building2, Layers } from 'lucide-react';

const formatBadge = {
  ONLINE:  { label: 'Online',  Icon: Globe2,    cls: 'bg-cyan-50 text-cyan-700' },
  OFFLINE: { label: 'Offline', Icon: Building2, cls: 'bg-amber-50 text-amber-700' },
  HYBRID:  { label: 'Hybrid',  Icon: Layers,    cls: 'bg-indigo-50 text-indigo-700' },
};

export default function CourseCard({ course }) {
  const f = formatBadge[course.format] ?? formatBadge.ONLINE;
  return (
    <Link
      to={`/courses/${course.id}`}
      className="group card overflow-hidden transition-all hover:-translate-y-1 hover:shadow-glow"
    >
      <div className="relative aspect-video overflow-hidden bg-slate-100">
        <img
          src={course.thumbnailUrl}
          alt={course.title}
          className="h-full w-full object-cover transition-transform group-hover:scale-105"
          loading="lazy"
        />
        <span className={`badge absolute left-3 top-3 ${f.cls}`}>
          <f.Icon size={12} /> {f.label}
        </span>
        <span className="badge absolute right-3 top-3 bg-white/90 text-deep">
          {course.level}
        </span>
      </div>
      <div className="space-y-2 p-4">
        <div className="text-xs font-medium uppercase tracking-wide text-brand-600">
          {course.category?.name}
        </div>
        <h3 className="line-clamp-2 min-h-[3rem] text-base font-semibold leading-tight text-deep group-hover:text-brand-700">
          {course.title}
        </h3>
        <div className="flex items-center gap-3 text-sm text-slate-500">
          <span className="inline-flex items-center gap-1">
            <Star size={14} className="fill-amber-400 text-amber-400" />
            {course.rating?.toFixed(1) ?? '—'}
            <span className="text-slate-400">({course.ratingCount ?? 0})</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <Users size={14} /> {Intl.NumberFormat().format(course.enrollmentCount ?? 0)}
          </span>
        </div>
        {course.format !== 'ONLINE' && course.location && (
          <div className="inline-flex items-center gap-1 text-xs text-slate-500">
            <MapPin size={12} /> {course.location}
          </div>
        )}
        <div className="flex items-end justify-between pt-1">
          <div className="text-xs text-slate-500">โดย {course.instructor?.name}</div>
          <div className="text-lg font-bold text-brand-700">
            ฿{Number(course.price).toLocaleString()}
          </div>
        </div>
      </div>
    </Link>
  );
}
