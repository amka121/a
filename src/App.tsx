import { LanguageProvider } from '@/i18n/LanguageContext';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import StudyMaterials from '@/components/StudyMaterials';
import InteractiveQuiz from '@/components/InteractiveQuiz';
import FunFacts from '@/components/FunFacts';
import LearningTips from '@/components/LearningTips';
import Footer from '@/components/Footer';

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-white text-ink-900">
        <Navbar />
        <main>
          <Hero />
          <StudyMaterials />
          <InteractiveQuiz />
          <FunFacts />
          <LearningTips />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
