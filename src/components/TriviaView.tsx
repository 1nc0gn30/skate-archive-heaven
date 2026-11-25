import React, { useMemo, useState } from 'react';
import { Award, CheckCircle2, Flame, RotateCcw, Shuffle, Trash2, XCircle } from 'lucide-react';
import type { TriviaQuestion } from '../data-history';
import type { QuizStats } from '../lib/archive';

type QuizDeckFilter = 'all' | 'classic' | 'modern';

interface TriviaViewProps {
  questions: TriviaQuestion[];
  stats: QuizStats;
  onAnswerRecorded: (correct: boolean, runStreak: number) => void;
  onQuizFinished: (correctCount: number, totalCount: number, bestRunStreak: number) => void;
  onResetStats: () => void;
}

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function TriviaView({
  questions,
  stats,
  onAnswerRecorded,
  onQuizFinished,
  onResetStats,
}: TriviaViewProps) {
  const [deckFilter, setDeckFilter] = useState<QuizDeckFilter>('all');
  const [seed, setSeed] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [bestRunStreak, setBestRunStreak] = useState(0);
  const [finished, setFinished] = useState(false);

  const activeDeck = useMemo(() => {
    const filtered = questions.filter((q) => {
      if (deckFilter === 'classic') {
        return q.decade === '1960s' || q.decade === '1970s' || q.decade === '1980s' || q.decade === '1990s';
      }
      if (deckFilter === 'modern') {
        return q.decade === '2000s' || q.decade === '2010s' || q.decade === '2020s';
      }
      return true;
    });
    return seed === 0 ? filtered : shuffleArray(filtered);
  }, [questions, deckFilter, seed]);

  const currentQuestion = activeDeck[currentIndex];

  const restartQuiz = (nextDeck: QuizDeckFilter = deckFilter, shuffle = false) => {
    setDeckFilter(nextDeck);
    if (shuffle) {
      setSeed((s) => s + 1);
    }
    setCurrentIndex(0);
    setSelectedOption(null);
    setCorrectCount(0);
    setCurrentStreak(0);
    setBestRunStreak(0);
    setFinished(false);
  };

  const handleSelectOption = (optionIndex: number) => {
    if (!currentQuestion || selectedOption !== null) return;
    setSelectedOption(optionIndex);

    const isCorrect = optionIndex === currentQuestion.correctIndex;
    const nextStreak = isCorrect ? currentStreak + 1 : 0;
    const nextBest = Math.max(bestRunStreak, nextStreak);
    const nextCorrect = isCorrect ? correctCount + 1 : correctCount;

    setCorrectCount(nextCorrect);
    setCurrentStreak(nextStreak);
    setBestRunStreak(nextBest);
    onAnswerRecorded(isCorrect, nextStreak);
  };

  const handleNext = () => {
    if (currentIndex + 1 >= activeDeck.length) {
      setFinished(true);
      onQuizFinished(correctCount, activeDeck.length, bestRunStreak);
    } else {
      setCurrentIndex((i) => i + 1);
      setSelectedOption(null);
    }
  };

  const overallAccuracy =
    stats.totalAnswered > 0 ? Math.round((stats.totalCorrect / stats.totalAnswered) * 100) : 0;

  return (
    <section aria-label="Skate History Knowledge Check" className="space-y-6">
      {/* Persistent Scoreboard */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        <StatTile label="Best Quiz Score" value={`${stats.bestPercent}%`} sub={`${stats.bestScore} correct`} />
        <StatTile label="Best Streak" value={`${stats.bestStreak}`} sub="consecutive hits" highlight />
        <StatTile label="Quizzes Completed" value={`${stats.quizzesCompleted}`} sub="saved in browser" />
        <StatTile label="Lifetime Accuracy" value={`${overallAccuracy}%`} sub={`${stats.totalCorrect}/${stats.totalAnswered} answered`} />
      </div>

      {/* Mode Controls */}
      <div className="archive-panel rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="font-game text-[10px] text-[#f4d03f] uppercase tracking-wider mb-1">
            KNOWLEDGE CHECK // LOCAL SCOREBOARD
          </p>
          <h2 className="text-xl md:text-2xl font-bold text-white">Skate History Trivia</h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: 'all', label: `All Eras (${questions.length})` },
              { id: 'classic', label: 'Classic 70s–90s' },
              { id: 'modern', label: 'Modern 00s–20s' },
            ] as const
          ).map((deck) => (
            <button
              key={deck.id}
              type="button"
              onClick={() => restartQuiz(deck.id, false)}
              aria-pressed={deckFilter === deck.id}
              className={`min-h-[40px] px-3.5 rounded-lg font-mono text-xs border transition-colors ${
                deckFilter === deck.id
                  ? 'bg-[#f4d03f] text-black border-[#f4d03f] font-semibold'
                  : 'bg-black/40 text-[#b8c2d6] border-white/15 hover:border-white/35 hover:text-white'
              }`}
            >
              {deck.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => restartQuiz(deckFilter, true)}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-lg font-mono text-xs bg-white/5 border border-white/15 text-white hover:border-[#f4d03f] hover:text-[#f4d03f] transition-colors"
          >
            <Shuffle size={14} aria-hidden="true" />
            Shuffle
          </button>
        </div>
      </div>

      {/* Active Question or Final Summary */}
      {finished || !currentQuestion ? (
        <div className="archive-panel rounded-xl p-6 md:p-8 text-center space-y-6">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#f4d03f]/15 border border-[#f4d03f]/40 text-[#f4d03f] mx-auto">
            <Award size={28} aria-hidden="true" />
          </div>
          <div>
            <p className="font-game text-xs text-[#f4d03f] uppercase tracking-widest mb-2">
              SESSION COMPLETE
            </p>
            <h3 className="text-3xl md:text-4xl font-bold text-white">
              {correctCount} / {activeDeck.length} Correct (
              {activeDeck.length > 0 ? Math.round((correctCount / activeDeck.length) * 100) : 0}%)
            </h3>
            <p className="text-sm text-[#b8c2d6] mt-2">
              Best streak this run: <strong className="text-white">{bestRunStreak}</strong>. Your progress is automatically saved in browser localStorage.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => restartQuiz(deckFilter, true)}
              className="inline-flex items-center gap-2 min-h-[44px] px-6 rounded-lg bg-[#f4d03f] text-black font-semibold text-sm hover:bg-white transition-colors"
            >
              <RotateCcw size={16} aria-hidden="true" />
              Play Shuffled Round
            </button>
            <button
              type="button"
              onClick={onResetStats}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-lg bg-white/5 border border-white/15 text-[#b8c2d6] text-sm hover:text-white hover:border-white/35 transition-colors"
            >
              <Trash2 size={15} aria-hidden="true" />
              Reset Saved Stats
            </button>
          </div>
        </div>
      ) : (
        <div className="archive-panel rounded-xl p-5 md:p-8 space-y-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className="text-[#f4d03f] font-semibold">
                  QUESTION {currentIndex + 1} / {activeDeck.length}
                </span>
                <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[#b8c2d6]">
                  {currentQuestion.decade}
                </span>
                <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[#b8c2d6]">
                  {currentQuestion.difficulty}
                </span>
              </div>
              <div className="flex items-center gap-3 text-[#b8c2d6]">
                <span>Run Score: {correctCount}</span>
                <span className="inline-flex items-center gap-1 text-[#f4d03f]">
                  <Flame size={14} aria-hidden="true" />
                  Streak: {currentStreak}
                </span>
              </div>
            </div>
            <div className="w-full h-2 rounded-full bg-black/60 border border-white/10 overflow-hidden">
              <div
                className="h-full bg-[#f4d03f] transition-all duration-300"
                style={{ width: `${((currentIndex + (selectedOption !== null ? 1 : 0)) / activeDeck.length) * 100}%` }}
              />
            </div>
          </div>

          <h3 className="text-xl md:text-2xl font-bold text-white leading-snug max-w-3xl">
            {currentQuestion.question}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {currentQuestion.options.map((option, idx) => {
              const answered = selectedOption !== null;
              const isSelected = selectedOption === idx;
              const isCorrect = idx === currentQuestion.correctIndex;

              let styleClass =
                'bg-black/45 border-white/15 text-white hover:border-[#f4d03f] hover:bg-white/5';
              if (answered) {
                if (isCorrect) {
                  styleClass = 'bg-emerald-500/15 border-emerald-400 text-emerald-200';
                } else if (isSelected && !isCorrect) {
                  styleClass = 'bg-red-500/15 border-red-400 text-red-200';
                } else {
                  styleClass = 'bg-black/30 border-white/10 text-white/45';
                }
              }

              return (
                <button
                  key={option}
                  type="button"
                  disabled={answered}
                  onClick={() => handleSelectOption(idx)}
                  className={`min-h-[54px] w-full text-left px-4 py-3.5 rounded-xl border transition-all flex items-center justify-between gap-3 ${styleClass}`}
                >
                  <span className="flex items-center gap-3 text-sm md:text-base font-medium">
                    <span className="font-mono text-xs opacity-70 w-5">{String.fromCharCode(65 + idx)}.</span>
                    <span>{option}</span>
                  </span>
                  {answered && isCorrect && <CheckCircle2 size={18} className="text-emerald-400 shrink-0" aria-hidden="true" />}
                  {answered && isSelected && !isCorrect && <XCircle size={18} className="text-red-400 shrink-0" aria-hidden="true" />}
                </button>
              );
            })}
          </div>

          {selectedOption !== null && (
            <div className="rounded-xl bg-black/55 border border-[#f4d03f]/35 p-4 md:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="font-mono text-xs uppercase tracking-wider text-[#f4d03f]">
                  {selectedOption === currentQuestion.correctIndex ? 'Correct — +1,000 PTS' : 'Archive Note'}
                </p>
                <p className="text-sm md:text-base text-white/90 leading-relaxed max-w-2xl">
                  {currentQuestion.explanation}
                </p>
              </div>
              <button
                type="button"
                onClick={handleNext}
                className="min-h-[44px] px-6 rounded-lg bg-[#f4d03f] text-black font-semibold text-sm hover:bg-white transition-colors shrink-0"
              >
                {currentIndex + 1 >= activeDeck.length ? 'View Final Score' : 'Next Question'}
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

function StatTile({
  label,
  value,
  sub,
  highlight = false,
}: {
  label: string;
  value: string;
  sub: string;
  highlight?: boolean;
}) {
  return (
    <div className="archive-panel rounded-xl p-4">
      <p className="font-mono text-[11px] uppercase tracking-wider text-[#8a96ad]">{label}</p>
      <p className={`text-2xl md:text-3xl font-bold mt-1 ${highlight ? 'text-[#f4d03f]' : 'text-white'}`}>
        {value}
      </p>
      <p className="font-mono text-xs text-[#8a96ad] mt-0.5">{sub}</p>
    </div>
  );
}
