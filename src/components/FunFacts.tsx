import { useState } from 'react';
import * as Icons from 'lucide-react';
import { ChevronLeft, ChevronRight, Shuffle } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { facts } from '@/data/facts';

const colorMap: Record<string, { bg: string; text: string; accent: string }> = {
  brand: { bg: 'bg-brand-50', text: 'text-brand-600', accent: 'bg-brand-500' },
  accent: { bg: 'bg-accent-50', text: 'text-accent-600', accent: 'bg-accent-500' },
  warm: { bg: 'bg-warm-50', text: 'text-warm-600', accent: 'bg-warm-500' },
};

export default function FunFacts() {
  const { lang, t } = useLanguage();
  const [index, setIndex] = useState(0);
  const [order, setOrder] = useState<number[]>(() => facts.map((_, i) => i));

  const current = facts[order[index]];
  const colors = colorMap[current.color] ?? colorMap.brand;
  const IconComp = (Icons as unknown as Record<string, Icons.LucideIcon>)[current.icon] ?? Icons.Sparkles;

  const goNext = () => setIndex((prev) => (prev + 1) % facts.length);
  const goPrev = () => setIndex((prev) => (prev - 1 + facts.length) % facts.length);

  const shuffle = () => {
    const shuffled = [...facts.keys()].sort(() => Math.random() - 0.5);
    setOrder(shuffled);
    setIndex(0);
  };

  return (
    <section id="facts" className="py-20 lg:py-28 bg-gradient-to-b from-white to-ink-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-warm-600 mb-3">
            <Icons.Sparkles className="w-4 h-4" />
            {t.nav.facts}
          </div>
          <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight text-ink-900 mb-3 text-balance">
            {t.facts.title}
          </h2>
          <p className="text-lg text-ink-500">{t.facts.subtitle}</p>
        </div>

        {/* Fact card */}
        <div className="relative max-w-3xl mx-auto">
          <div className="bg-white rounded-3xl border border-ink-100 shadow-xl shadow-ink-200/30 overflow-hidden">
            {/* Top accent bar */}
            <div className={`h-1.5 ${colors.accent}`} />

            <div className="p-8 lg:p-12">
              <div className="flex items-start gap-5">
                <div className={`flex-shrink-0 flex items-center justify-center w-16 h-16 rounded-2xl ${colors.bg} ${colors.text}`}>
                  <IconComp className="w-8 h-8" strokeWidth={2} />
                </div>

                <div className="flex-1 min-w-0">
                  <span className={`inline-block text-xs font-semibold uppercase tracking-wider ${colors.text} mb-3`}>
                    {current.category[lang]}
                  </span>
                  <p key={current.id} className="text-lg lg:text-xl font-medium text-ink-800 leading-relaxed animate-fade-in">
                    {current.text[lang]}
                  </p>
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between px-8 lg:px-12 pb-8 lg:pb-12 pt-2 border-t border-ink-100">
              <div className="flex items-center gap-2">
                <button
                  onClick={goPrev}
                  className="flex items-center justify-center w-10 h-10 rounded-xl bg-ink-50 text-ink-600 hover:bg-ink-100 transition-colors"
                  aria-label={t.facts.previousFact}
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={goNext}
                  className="flex items-center justify-center w-10 h-10 rounded-xl bg-ink-50 text-ink-600 hover:bg-ink-100 transition-colors"
                  aria-label={t.facts.nextFact}
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-ink-400">
                  {index + 1} / {facts.length}
                </span>
                <button
                  onClick={shuffle}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-ink-800 hover:bg-ink-900 transition-colors"
                >
                  <Shuffle className="w-4 h-4" />
                  {t.facts.shuffle}
                </button>
              </div>
            </div>
          </div>

          {/* Dots */}
          <div className="flex items-center justify-center gap-1.5 mt-6">
            {facts.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all ${
                  i === index ? 'w-8 bg-brand-500' : 'w-2 bg-ink-200 hover:bg-ink-300'
                }`}
                aria-label={`Fact ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
