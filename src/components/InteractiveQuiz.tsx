import { useState, useEffect, useCallback } from 'react';
import * as Icons from 'lucide-react';
import {
  Brain,
  CheckCircle2,
  XCircle,
  Trophy,
  RotateCcw,
  ArrowLeft,
  ArrowRight,
  Save,
  Users,
  Target,
  TrendingUp,
} from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { quizzes, type Quiz } from '@/data/quizzes';
import { supabase, type QuizResult } from '@/lib/supabase';

const colorMap: Record<string, { bg: string; text: string; border: string; solid: string }> = {
  brand: { bg: 'bg-brand-50', text: 'text-brand-600', border: 'border-brand-200', solid: 'bg-brand-600' },
  accent: { bg: 'bg-accent-50', text: 'text-accent-600', border: 'border-accent-200', solid: 'bg-accent-600' },
  warm: { bg: 'bg-warm-50', text: 'text-warm-600', border: 'border-warm-200', solid: 'bg-warm-600' },
};

type Phase = 'select' | 'playing' | 'result';

type CommunityStats = {
  totalAttempts: number;
  avgAccuracy: number;
  topQuizId: string | null;
  recent: QuizResult[];
};

export default function InteractiveQuiz() {
  const { lang, t } = useLanguage();
  const [phase, setPhase] = useState<Phase>('select');
  const [selectedQuiz, setSelectedQuiz] = useState<Quiz | null>(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [takerName, setTakerName] = useState('');
  const [scoreSaved, setScoreSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [stats, setStats] = useState<CommunityStats | null>(null);

  const loadStats = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('quiz_results')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) throw error;
      if (!data || data.length === 0) {
        setStats({ totalAttempts: 0, avgAccuracy: 0, topQuizId: null, recent: [] });
        return;
      }

      const totalAttempts = data.length;
      const totalCorrect = data.reduce((sum, r) => sum + r.score, 0);
      const totalQs = data.reduce((sum, r) => sum + r.total, 0);
      const avgAccuracy = totalQs > 0 ? Math.round((totalCorrect / totalQs) * 100) : 0;

      const counts: Record<string, number> = {};
      data.forEach((r) => {
        counts[r.quiz_id] = (counts[r.quiz_id] || 0) + 1;
      });
      const topQuizId = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;

      setStats({ totalAttempts, avgAccuracy, topQuizId, recent: data.slice(0, 5) });
    } catch {
      setStats({ totalAttempts: 0, avgAccuracy: 0, topQuizId: null, recent: [] });
    }
  }, []);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  const startQuiz = (quiz: Quiz) => {
    setSelectedQuiz(quiz);
    setCurrentQ(0);
    setAnswers([]);
    setSelected(null);
    setRevealed(false);
    setScoreSaved(false);
    setPhase('playing');
  };

  const selectAnswer = (idx: number) => {
    if (revealed) return;
    setSelected(idx);
    setRevealed(true);
  };

  const nextQuestion = () => {
    if (!selectedQuiz || selected === null) return;
    const newAnswers = [...answers, selected];
    setAnswers(newAnswers);
    setSelected(null);
    setRevealed(false);

    if (currentQ + 1 < selectedQuiz.questions.length) {
      setCurrentQ(currentQ + 1);
    } else {
      setPhase('result');
    }
  };

  const computeScore = () => {
    if (!selectedQuiz) return 0;
    return selectedQuiz.questions.reduce(
      (sum, q, i) => sum + (answers[i] === q.correctIndex ? 1 : 0),
      0
    );
  };

  const saveScore = async () => {
    if (!selectedQuiz || scoreSaved) return;
    setSaving(true);
    const score = computeScore();
    const total = selectedQuiz.questions.length;
    try {
      const { error } = await supabase.from('quiz_results').insert({
        quiz_id: selectedQuiz.id,
        quiz_title: selectedQuiz.title.en,
        score,
        total,
        taker_name: takerName.trim() || 'Anonymous',
      });
      if (error) throw error;
      setScoreSaved(true);
      loadStats();
    } catch {
      // Show error state to user
    } finally {
      setSaving(false);
    }
  };

  const resetToSelect = () => {
    setPhase('select');
    setSelectedQuiz(null);
    setCurrentQ(0);
    setAnswers([]);
    setSelected(null);
    setRevealed(false);
    setScoreSaved(false);
    setTakerName('');
  };

  // ---- Select Phase ----
  if (phase === 'select') {
    return (
      <section id="quiz" className="py-20 lg:py-28 bg-ink-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-accent-600 mb-3">
              <Brain className="w-4 h-4" />
              {t.nav.quiz}
            </div>
            <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight text-ink-900 mb-3 text-balance">
              {t.quiz.title}
            </h2>
            <p className="text-lg text-ink-500">{t.quiz.subtitle}</p>
          </div>

          {/* Community Stats */}
          {stats && stats.totalAttempts > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
              <div className="bg-white rounded-2xl border border-ink-100 p-5 flex items-center gap-4 shadow-sm">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-brand-50 text-brand-600">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-ink-900">{stats.totalAttempts}</div>
                  <div className="text-sm text-ink-500">{t.quiz.totalAttempts}</div>
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-ink-100 p-5 flex items-center gap-4 shadow-sm">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-accent-50 text-accent-600">
                  <Target className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-ink-900">{stats.avgAccuracy}%</div>
                  <div className="text-sm text-ink-500">{t.quiz.avgAccuracy}</div>
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-ink-100 p-5 flex items-center gap-4 shadow-sm">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-warm-50 text-warm-600">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm font-extrabold text-ink-900 truncate max-w-[140px]">
                    {stats.topQuizId
                      ? quizzes.find((q) => q.id === stats.topQuizId)?.title[lang] ?? '—'
                      : '—'}
                  </div>
                  <div className="text-sm text-ink-500">{t.quiz.topQuiz}</div>
                </div>
              </div>
            </div>
          )}

          {/* Quiz cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {quizzes.map((quiz, i) => {
              const colors = colorMap[quiz.color] ?? colorMap.brand;
              const IconComp = (Icons as unknown as Record<string, Icons.LucideIcon>)[quiz.icon] ?? Icons.Brain;
              const attemptCount = stats?.recent
                ? stats.recent.filter((r) => r.quiz_id === quiz.id).length
                : 0;

              return (
                <div
                  key={quiz.id}
                  className="group bg-white rounded-2xl border border-ink-100 p-6 shadow-sm hover:shadow-lg transition-all duration-300 animate-fade-up"
                  style={{ animationDelay: `${i * 0.08}s` }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={`flex items-center justify-center w-14 h-14 rounded-2xl ${colors.bg} ${colors.text} group-hover:scale-110 transition-transform`}>
                      <IconComp className="w-7 h-7" strokeWidth={2} />
                    </div>
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full ${colors.bg} ${colors.text}`}>
                      {quiz.difficulty[lang]}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-ink-900 mb-1">
                    {quiz.title[lang]}
                  </h3>
                  <p className="text-sm text-ink-500 leading-relaxed mb-4">
                    {quiz.description[lang]}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-ink-100">
                    <span className="text-sm text-ink-400">
                      {quiz.questions.length} {t.quiz.questions}
                    </span>
                    <button
                      onClick={() => startQuiz(quiz)}
                      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white ${colors.solid} hover:opacity-90 transition-opacity shadow-md`}
                    >
                      {t.quiz.start}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  // ---- Playing Phase ----
  if (phase === 'playing' && selectedQuiz) {
    const colors = colorMap[selectedQuiz.color] ?? colorMap.brand;
    const IconComp = (Icons as unknown as Record<string, Icons.LucideIcon>)[selectedQuiz.icon] ?? Icons.Brain;
    const question = selectedQuiz.questions[currentQ];
    const isLast = currentQ + 1 === selectedQuiz.questions.length;
    const progress = ((currentQ + (revealed ? 1 : 0)) / selectedQuiz.questions.length) * 100;

    return (
      <section id="quiz" className="py-20 lg:py-28 bg-ink-50/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={resetToSelect}
              className="inline-flex items-center gap-2 text-sm font-medium text-ink-500 hover:text-ink-800 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              {t.quiz.backToQuizzes}
            </button>
            <div className={`flex items-center gap-2 ${colors.text}`}>
              <IconComp className="w-5 h-5" />
              <span className="text-sm font-semibold">{selectedQuiz.title[lang]}</span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-ink-500">
                {t.quiz.question} {currentQ + 1} {t.quiz.of} {selectedQuiz.questions.length}
              </span>
              <span className="text-sm font-medium text-ink-400">
                {Math.round(progress)}%
              </span>
            </div>
            <div className="h-2 bg-ink-100 rounded-full overflow-hidden">
              <div
                className={`h-full ${colors.solid} rounded-full transition-all duration-500`}
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Question card */}
          <div key={currentQ} className="bg-white rounded-2xl border border-ink-100 shadow-lg shadow-ink-200/20 p-6 lg:p-8 animate-fade-up">
            <h3 className="text-xl lg:text-2xl font-bold text-ink-900 leading-snug mb-6 text-balance">
              {question.question[lang]}
            </h3>

            {/* Options */}
            <div className="space-y-3">
              {question.options.map((opt, idx) => {
                const isSelected = selected === idx;
                const isCorrect = idx === question.correctIndex;
                const showResult = revealed;

                let stateClass = 'border-ink-200 bg-white hover:border-brand-300 hover:bg-brand-50/50';
                if (showResult && isCorrect) {
                  stateClass = 'border-success-500 bg-success-50';
                } else if (showResult && isSelected && !isCorrect) {
                  stateClass = 'border-error-500 bg-error-50';
                } else if (showResult) {
                  stateClass = 'border-ink-200 bg-white opacity-60';
                }

                return (
                  <button
                    key={idx}
                    onClick={() => selectAnswer(idx)}
                    disabled={revealed}
                    className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all ${stateClass} ${!revealed ? 'cursor-pointer' : 'cursor-default'}`}
                  >
                    <span className={`flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-lg text-sm font-bold ${
                      showResult && isCorrect
                        ? 'bg-success-500 text-white'
                        : showResult && isSelected && !isCorrect
                        ? 'bg-error-500 text-white'
                        : 'bg-ink-100 text-ink-600'
                    }`}>
                      {showResult && isCorrect ? (
                        <CheckCircle2 className="w-5 h-5" />
                      ) : showResult && isSelected && !isCorrect ? (
                        <XCircle className="w-5 h-5" />
                      ) : (
                        String.fromCharCode(65 + idx)
                      )}
                    </span>
                    <span className="text-sm lg:text-base font-medium text-ink-800 flex-1">
                      {opt[lang]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Explanation */}
            {revealed && (
              <div className="mt-6 p-4 rounded-xl bg-ink-50 border border-ink-100 animate-fade-up">
                <p className="text-sm text-ink-600 leading-relaxed">
                  <span className="font-semibold text-ink-800">
                    {selected === question.correctIndex ? '✓ ' : '→ '}
                  </span>
                  {question.explanation[lang]}
                </p>
              </div>
            )}

            {/* Next button */}
            {revealed && (
              <button
                onClick={nextQuestion}
                className={`mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-base font-semibold text-white ${colors.solid} hover:opacity-90 transition-opacity shadow-md animate-fade-up`}
              >
                {isLast ? t.quiz.submit : t.quiz.next}
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>
    );
  }

  // ---- Result Phase ----
  if (phase === 'result' && selectedQuiz) {
    const colors = colorMap[selectedQuiz.color] ?? colorMap.brand;
    const score = computeScore();
    const total = selectedQuiz.questions.length;
    const percentage = Math.round((score / total) * 100);

    const verdict =
      percentage >= 80
        ? t.quiz.excellent
        : percentage >= 60
        ? t.quiz.good
        : t.quiz.keepLearning;

    const verdictColor =
      percentage >= 80
        ? 'text-success-600'
        : percentage >= 60
        ? 'text-brand-600'
        : 'text-warm-600';

    return (
      <section id="quiz" className="py-20 lg:py-28 bg-ink-50/50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-ink-100 shadow-xl shadow-ink-200/20 overflow-hidden text-center animate-scale-in">
            {/* Trophy header */}
            <div className={`py-10 ${colors.bg}`}>
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-white shadow-lg mb-4">
                <Trophy className={`w-10 h-10 ${colors.text}`} strokeWidth={2} />
              </div>
              <p className={`text-sm font-semibold uppercase tracking-wider ${colors.text}`}>
                {t.quiz.yourScore}
              </p>
              <div className="mt-2 flex items-baseline justify-center gap-2">
                <span className="text-5xl font-extrabold text-ink-900">{score}</span>
                <span className="text-2xl font-bold text-ink-400">/ {total}</span>
              </div>
            </div>

            {/* Body */}
            <div className="p-8">
              <h3 className={`text-2xl font-extrabold ${verdictColor} mb-2`}>{verdict}</h3>
              <p className="text-ink-500 mb-6">
                {score} {t.quiz.correct} — {percentage}%
              </p>

              {/* Review answers */}
              <div className="space-y-2 mb-6 text-left">
                {selectedQuiz.questions.map((q, i) => {
                  const userAns = answers[i];
                  const correct = userAns === q.correctIndex;
                  return (
                    <div
                      key={i}
                      className="flex items-center gap-3 p-3 rounded-xl bg-ink-50 border border-ink-100"
                    >
                      <span className={`flex-shrink-0 ${correct ? 'text-success-600' : 'text-error-500'}`}>
                        {correct ? <CheckCircle2 className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
                      </span>
                      <span className="text-sm text-ink-600 flex-1 line-clamp-2">
                        {q.question[lang]}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Save score */}
              {!scoreSaved ? (
                <div className="flex flex-col sm:flex-row gap-3 mb-4">
                  <input
                    type="text"
                    value={takerName}
                    onChange={(e) => setTakerName(e.target.value)}
                    placeholder={t.quiz.enterName}
                    maxLength={40}
                    className="flex-1 px-4 py-3 rounded-xl border border-ink-200 text-sm text-ink-800 placeholder:text-ink-400 focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition-colors"
                  />
                  <button
                    onClick={saveScore}
                    disabled={saving}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-ink-800 hover:bg-ink-900 transition-colors disabled:opacity-50"
                  >
                    <Save className="w-4 h-4" />
                    {saving ? '...' : t.quiz.saveScore}
                  </button>
                </div>
              ) : (
                <div className="mb-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-success-50 text-success-700 text-sm font-semibold animate-scale-in">
                  <CheckCircle2 className="w-4 h-4" />
                  {t.quiz.scoreSaved}
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => startQuiz(selectedQuiz)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 transition-colors shadow-md"
                >
                  <RotateCcw className="w-4 h-4" />
                  {t.quiz.retry}
                </button>
                <button
                  onClick={resetToSelect}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-ink-700 bg-ink-100 hover:bg-ink-200 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  {t.quiz.backToQuizzes}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return null;
}
