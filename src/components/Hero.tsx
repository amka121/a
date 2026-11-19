import { Sparkles, BookOpen, Brain, Globe2, Lightbulb, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { materials } from '@/data/materials';
import { quizzes } from '@/data/quizzes';
import { facts } from '@/data/facts';
import { tips } from '@/data/tips';

export default function Hero() {
  const { t } = useLanguage();

  const stats = [
    { value: materials.length, label: t.hero.stats.topics, icon: BookOpen, color: 'text-brand-600 bg-brand-50' },
    { value: quizzes.length, label: t.hero.stats.quizzes, icon: Brain, color: 'text-accent-600 bg-accent-50' },
    { value: facts.length, label: t.hero.stats.facts, icon: Globe2, color: 'text-warm-600 bg-warm-50' },
    { value: tips.length, label: t.hero.stats.tips, icon: Lightbulb, color: 'text-success-600 bg-success-50' },
  ];

  return (
    <section
      id="home"
      className="relative pt-32 lg:pt-40 pb-20 lg:pb-28 overflow-hidden bg-gradient-to-b from-brand-50/50 via-white to-white"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 bg-grid opacity-60 pointer-events-none" />
      <div className="absolute top-20 -right-20 w-72 h-72 bg-brand-200/30 rounded-full blur-3xl animate-float pointer-events-none" />
      <div className="absolute top-40 -left-20 w-64 h-64 bg-accent-200/30 rounded-full blur-3xl animate-float pointer-events-none" style={{ animationDelay: '1s' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-100/80 border border-brand-200 text-brand-700 text-sm font-medium animate-fade-in">
            <Sparkles className="w-4 h-4" />
            {t.hero.badge}
          </div>

          {/* Title */}
          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-ink-900 leading-[1.1] animate-fade-up text-balance">
            {t.hero.title}
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-lg lg:text-xl text-ink-500 leading-relaxed max-w-2xl mx-auto animate-fade-up" style={{ animationDelay: '0.1s' }}>
            {t.hero.subtitle}
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <button
              onClick={() => document.getElementById('materials')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-base font-semibold text-white bg-brand-600 hover:bg-brand-700 shadow-lg shadow-brand-500/25 transition-all hover:shadow-xl hover:shadow-brand-500/30 hover:-translate-y-0.5"
            >
              {t.hero.cta}
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => document.getElementById('quiz')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-base font-semibold text-brand-700 bg-white border border-brand-200 hover:border-brand-300 hover:bg-brand-50 transition-all hover:-translate-y-0.5"
            >
              {t.hero.secondaryCta}
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 lg:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 animate-fade-up" style={{ animationDelay: '0.3s' }}>
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="flex items-center gap-4 bg-white rounded-2xl border border-ink-100 p-5 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className={`flex items-center justify-center w-12 h-12 rounded-xl ${stat.color}`}>
                  <Icon className="w-6 h-6" strokeWidth={2} />
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-ink-900">{stat.value}</div>
                  <div className="text-sm text-ink-500">{stat.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
