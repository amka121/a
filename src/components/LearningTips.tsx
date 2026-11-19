import { useState } from 'react';
import * as Icons from 'lucide-react';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { tips, type Tip } from '@/data/tips';

const colorMap: Record<string, { bg: string; text: string; accent: string }> = {
  brand: { bg: 'bg-brand-50', text: 'text-brand-600', accent: 'bg-brand-500' },
  accent: { bg: 'bg-accent-50', text: 'text-accent-600', accent: 'bg-accent-500' },
  warm: { bg: 'bg-warm-50', text: 'text-warm-600', accent: 'bg-warm-500' },
};

function TipCard({ tip, index }: { tip: Tip; index: number }) {
  const { lang, t } = useLanguage();
  const [expanded, setExpanded] = useState(false);
  const colors = colorMap[tip.color] ?? colorMap.brand;
  const IconComp = (Icons as unknown as Record<string, Icons.LucideIcon>)[tip.icon] ?? Icons.Lightbulb;

  return (
    <div
      className={`group relative bg-white rounded-2xl border border-ink-100 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 animate-fade-up`}
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      {/* Left accent bar */}
      <div className={`absolute left-0 top-0 bottom-0 w-1 ${colors.accent}`} />

      <div className="p-6 pl-7">
        <div className="flex items-start gap-4 mb-4">
          <div className={`flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl ${colors.bg} ${colors.text} group-hover:scale-110 transition-transform`}>
            <IconComp className="w-6 h-6" strokeWidth={2} />
          </div>
          <div className="flex-1 min-w-0">
            <span className="text-xs font-bold text-ink-300 tabular-nums">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="text-base lg:text-lg font-bold text-ink-900 leading-snug">
              {tip.title[lang]}
            </h3>
          </div>
        </div>

        <p className="text-sm text-ink-500 leading-relaxed">
          {tip.short[lang]}
        </p>

        {/* Expandable */}
        <div className={`grid transition-all duration-300 ${expanded ? 'grid-rows-[1fr] opacity-100 mt-4' : 'grid-rows-[0fr] opacity-0'}`}>
          <div className="overflow-hidden">
            <div className="pt-4 border-t border-ink-100">
              <p className="text-sm text-ink-600 leading-relaxed">
                {tip.details[lang]}
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={() => setExpanded(!expanded)}
          className={`mt-4 inline-flex items-center gap-1 text-sm font-semibold ${colors.text} hover:opacity-80 transition-opacity`}
        >
          {expanded ? t.tips.collapse : t.tips.readMore}
          <ChevronDown className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`} />
        </button>
      </div>
    </div>
  );
}

export default function LearningTips() {
  const { t } = useLanguage();

  return (
    <section id="tips" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-success-600 mb-3">
            <Icons.TrendingUp className="w-4 h-4" />
            {t.nav.tips}
          </div>
          <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight text-ink-900 mb-3 text-balance">
            {t.tips.title}
          </h2>
          <p className="text-lg text-ink-500">{t.tips.subtitle}</p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tips.map((tip, i) => (
            <TipCard key={tip.id} tip={tip} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
