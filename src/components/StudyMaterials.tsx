import { useState } from 'react';
import * as Icons from 'lucide-react';
import { ChevronDown, Clock } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { materials, type Material } from '@/data/materials';

const colorMap: Record<string, { bg: string; text: string; border: string; hover: string }> = {
  brand: { bg: 'bg-brand-50', text: 'text-brand-600', border: 'border-brand-100', hover: 'hover:border-brand-300' },
  accent: { bg: 'bg-accent-50', text: 'text-accent-600', border: 'border-accent-100', hover: 'hover:border-accent-300' },
  warm: { bg: 'bg-warm-50', text: 'text-warm-600', border: 'border-warm-100', hover: 'hover:border-warm-300' },
};

function MaterialCard({ material, index }: { material: Material; index: number }) {
  const { lang, t } = useLanguage();
  const [expanded, setExpanded] = useState(false);
  const colors = colorMap[material.color] ?? colorMap.brand;
  const IconComp = (Icons as unknown as Record<string, Icons.LucideIcon>)[material.icon] ?? Icons.BookOpen;

  return (
    <div
      className={`group bg-white rounded-2xl border ${colors.border} ${colors.hover} p-6 shadow-sm hover:shadow-lg transition-all duration-300 animate-fade-up`}
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className={`flex items-center justify-center w-14 h-14 rounded-2xl ${colors.bg} ${colors.text} group-hover:scale-110 transition-transform`}>
          <IconComp className="w-7 h-7" strokeWidth={2} />
        </div>
        <span className={`inline-flex items-center gap-1 text-xs font-medium text-ink-400 bg-ink-50 px-2.5 py-1 rounded-lg`}>
          <Clock className="w-3.5 h-3.5" />
          {material.readTime} min
        </span>
      </div>

      {/* Category */}
      <div className={`text-xs font-semibold uppercase tracking-wider ${colors.text} mb-2`}>
        {material.category[lang]}
      </div>

      {/* Title */}
      <h3 className="text-lg font-bold text-ink-900 leading-snug mb-2">
        {material.title[lang]}
      </h3>

      {/* Summary */}
      <p className="text-sm text-ink-500 leading-relaxed mb-4">
        {material.summary[lang]}
      </p>

      {/* Expandable content */}
      <div className={`grid transition-all duration-300 ${expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
        <div className="overflow-hidden">
          <div className="pt-3 border-t border-ink-100">
            <p className="text-sm text-ink-600 leading-relaxed">
              {material.content[lang]}
            </p>
          </div>
        </div>
      </div>

      {/* Toggle */}
      <button
        onClick={() => setExpanded(!expanded)}
        className={`mt-4 inline-flex items-center gap-1 text-sm font-semibold ${colors.text} hover:opacity-80 transition-opacity`}
      >
        {expanded ? t.materials.collapse : t.materials.readMore}
        <ChevronDown className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`} />
      </button>
    </div>
  );
}

export default function StudyMaterials() {
  const { t } = useLanguage();

  return (
    <section id="materials" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 mb-3">
            <Icons.Library className="w-4 h-4" />
            {t.nav.materials}
          </div>
          <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight text-ink-900 mb-3 text-balance">
            {t.materials.title}
          </h2>
          <p className="text-lg text-ink-500">{t.materials.subtitle}</p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {materials.map((material, i) => (
            <MaterialCard key={material.id} material={material} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
