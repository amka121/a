import { GraduationCap, Heart } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  const links = [
    { id: 'home', label: t.nav.home },
    { id: 'materials', label: t.nav.materials },
    { id: 'quiz', label: t.nav.quiz },
    { id: 'facts', label: t.nav.facts },
    { id: 'tips', label: t.nav.tips },
  ];

  return (
    <footer className="bg-ink-900 text-ink-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {/* About */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white">
                EDU<span className="text-brand-400">HUB</span>
              </span>
            </div>
            <p className="text-sm text-ink-400 leading-relaxed max-w-md mb-4">
              {t.footer.aboutText}
            </p>
            <p className="text-sm text-ink-500 italic">"{t.footer.tagline}"</p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5">
              {links.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => document.getElementById(link.id)?.scrollIntoView({ behavior: 'smooth' })}
                    className="text-sm text-ink-400 hover:text-brand-400 transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-ink-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-ink-500">
            © {new Date().getFullYear()} EDU HUB. {t.footer.rights}
          </p>
          <p className="text-xs text-ink-500 flex items-center gap-1.5">
            {t.footer.madeWith}
            <Heart className="w-3.5 h-3.5 text-warm-500 fill-warm-500" />
          </p>
        </div>
      </div>
    </footer>
  );
}
