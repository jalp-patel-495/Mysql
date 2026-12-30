import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  HelpCircle,
  Lightbulb,
  Play,
  RotateCcw,
  Terminal,
  XCircle,
} from 'lucide-react';
import CodeBlock from '../components/CodeBlock';
import OutputViewer from '../components/OutputViewer';
import { PRACTICE_MCQS, SQL_EXERCISES } from '../data/practiceData';

const EXERCISE_CATEGORIES = [
  'All',
  'Beginner SQL',
  'SELECT Exercises',
  'WHERE Exercises',
  'JOIN Exercises',
  'GROUP BY Exercises',
];

export default function PracticePage() {
  const [activeTab, setActiveTab] = useState('exercises');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [revealedAnswers, setRevealedAnswers] = useState({});
  const [revealedHints, setRevealedHints] = useState({});
  const [revealedOutputs, setRevealedOutputs] = useState({});
  const [userDrafts, setUserDrafts] = useState({});

  // MCQ state
  const [selectedOptions, setSelectedOptions] = useState({});
  const [revealedMcqs, setRevealedMcqs] = useState({});

  const filteredExercises = useMemo(() => {
    if (selectedCategory === 'All') return SQL_EXERCISES;
    return SQL_EXERCISES.filter((ex) => ex.category === selectedCategory);
  }, [selectedCategory]);

  const toggleAnswer = (id) => {
    setRevealedAnswers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleHint = (id) => {
    setRevealedHints((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleOutput = (id) => {
    setRevealedOutputs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSelectOption = (mcqId, optionIdx) => {
    setSelectedOptions((prev) => ({ ...prev, [mcqId]: optionIdx }));
    setRevealedMcqs((prev) => ({ ...prev, [mcqId]: true }));
  };

  const toggleMcqAnswer = (mcqId) => {
    setRevealedMcqs((prev) => ({ ...prev, [mcqId]: !prev[mcqId] }));
  };

  const resetMcqs = () => {
    setSelectedOptions({});
    setRevealedMcqs({});
  };

  const answeredCount = Object.keys(selectedOptions).length;
  const correctCount = PRACTICE_MCQS.reduce((acc, q) => {
    return acc + (selectedOptions[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  return (
    <div className="bg-white dark:bg-slate-950 min-h-[calc(100vh-4rem)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
        {/* Header */}
        <header className="space-y-3 border-b border-[#E5E7EB] dark:border-slate-800 pb-6">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400">
            Interactive SQL Lab
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111827] dark:text-white">
            SQL Practice &amp; 20 MCQs
          </h1>
          <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-400 max-w-2xl">
            Sharpen your MySQL skills across Beginner SQL, SELECT, WHERE, JOIN, and GROUP BY exercises, or test yourself with 20 multiple-choice questions.
          </p>

          {/* Mode Tabs */}
          <div className="pt-2 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('exercises')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                activeTab === 'exercises'
                  ? 'bg-[#2563EB] border-[#2563EB] text-white'
                  : 'bg-[#F8FAFC] dark:bg-slate-900 border-[#E5E7EB] dark:border-slate-700 text-[#111827] dark:text-slate-200 hover:border-[#2563EB]'
              }`}
            >
              <Terminal className="w-4 h-4" />
              <span>SQL Query Exercises ({SQL_EXERCISES.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('mcqs')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                activeTab === 'mcqs'
                  ? 'bg-[#2563EB] border-[#2563EB] text-white'
                  : 'bg-[#F8FAFC] dark:bg-slate-900 border-[#E5E7EB] dark:border-slate-700 text-[#111827] dark:text-slate-200 hover:border-[#2563EB]'
              }`}
            >
              <HelpCircle className="w-4 h-4" />
              <span>20 Multiple Choice Questions</span>
            </button>
          </div>
        </header>

        {/* TAB 1: SQL EXERCISES */}
        {activeTab === 'exercises' && (
          <div className="space-y-6">
            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {EXERCISE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#2563EB]/10 border-[#2563EB] text-[#2563EB] dark:bg-blue-500/20 dark:text-blue-300'
                      : 'bg-white dark:bg-slate-900 border-[#E5E7EB] dark:border-slate-700 text-[#64748B] dark:text-slate-300 hover:border-[#2563EB]/50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Exercise Cards */}
            <div className="space-y-5">
              {filteredExercises.map((ex, idx) => {
                const showAns = !!revealedAnswers[ex.id];
                const showHint = !!revealedHints[ex.id];
                const showOut = !!revealedOutputs[ex.id];
                return (
                  <div
                    key={ex.id}
                    className="rounded-2xl border border-[#E5E7EB] dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-xs space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-md bg-[#2563EB]/10 text-[#2563EB] dark:bg-blue-500/15 dark:text-blue-400">
                          Q{idx + 1}
                        </span>
                        <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-[#F8FAFC] dark:bg-slate-800 border border-[#E5E7EB] dark:border-slate-700 text-[#64748B] dark:text-slate-300">
                          {ex.category}
                        </span>
                        <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-[#16A34A]/10 text-[#16A34A] dark:bg-emerald-500/15 dark:text-emerald-400">
                          {ex.difficulty}
                        </span>
                      </div>
                    </div>

                    <div>
                      <h2 className="text-base sm:text-lg font-bold text-[#111827] dark:text-white">
                        {ex.title}
                      </h2>
                      <p className="text-sm text-[#64748B] dark:text-slate-300 mt-1 leading-relaxed">
                        {ex.prompt}
                      </p>
                    </div>

                    {/* Optional Scratchpad */}
                    <div>
                      <label
                        htmlFor={`draft-${ex.id}`}
                        className="block text-xs font-semibold text-[#64748B] dark:text-slate-400 mb-1.5"
                      >
                        Your SQL Query Draft (optional)
                      </label>
                      <textarea
                        id={`draft-${ex.id}`}
                        rows={3}
                        value={userDrafts[ex.id] || ''}
                        onChange={(e) =>
                          setUserDrafts((prev) => ({ ...prev, [ex.id]: e.target.value }))
                        }
                        placeholder="Write your MySQL query here before checking the solution..."
                        className="w-full rounded-xl border border-[#E5E7EB] dark:border-slate-700 bg-[#F3F4F6] dark:bg-slate-950 p-3 font-mono text-xs sm:text-sm text-[#111827] dark:text-slate-100 placeholder:text-[#94A3B8] focus:outline-none focus:border-[#2563EB]"
                      />
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => toggleAnswer(ex.id)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                      >
                        {showAns ? (
                          <>
                            <EyeOff className="w-4 h-4" />
                            <span>Hide Answer</span>
                          </>
                        ) : (
                          <>
                            <Eye className="w-4 h-4" />
                            <span>Show Answer</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleHint(ex.id)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E5E7EB] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 text-[#111827] dark:text-slate-200 hover:border-[#2563EB] text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                      >
                        <Lightbulb className="w-4 h-4 text-[#2563EB]" />
                        <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleOutput(ex.id)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E5E7EB] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 text-[#111827] dark:text-slate-200 hover:border-[#16A34A] hover:text-[#16A34A] text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5 text-[#16A34A]" />
                        <span>{showOut ? 'Hide Output' : 'Show Example Output'}</span>
                      </button>
                    </div>

                    {showHint && (
                      <div className="rounded-xl border border-[#2563EB]/25 bg-[#2563EB]/5 dark:bg-blue-500/10 px-4 py-3 text-xs sm:text-sm text-[#111827] dark:text-slate-200">
                        <strong className="text-[#2563EB] dark:text-blue-400">Hint: </strong>
                        {ex.hint}
                      </div>
                    )}

                    {showOut && !showAns && ex.expectedOutput && (
                      <div className="space-y-2 pt-2 border-t border-[#E5E7EB] dark:border-slate-800">
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#16A34A] dark:text-emerald-400 block">
                          Expected Example Output
                        </span>
                        <OutputViewer output={ex.expectedOutput} compact />
                      </div>
                    )}

                    {showAns && (
                      <div className="space-y-3 pt-2 border-t border-[#E5E7EB] dark:border-slate-800">
                        <CodeBlock
                          code={ex.answer}
                          label="Recommended SQL Solution"
                          language="sql"
                        />
                        {ex.expectedOutput && (
                          <OutputViewer output={ex.expectedOutput} compact />
                        )}
                        <p className="text-xs sm:text-sm text-[#16A34A] dark:text-emerald-400 font-medium">
                          {ex.explanation}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: 20 MCQS */}
        {activeTab === 'mcqs' && (
          <div className="space-y-6">
            {/* Score Banner */}
            <div className="rounded-2xl border border-[#E5E7EB] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <span className="font-bold text-[#111827] dark:text-white">
                  Score: {correctCount} / {PRACTICE_MCQS.length}
                </span>
                <span className="text-[#64748B] dark:text-slate-400">
                  Answered: {answeredCount} of {PRACTICE_MCQS.length}
                </span>
              </div>
              <button
                type="button"
                onClick={resetMcqs}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E5E7EB] dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-[#111827] dark:text-slate-200 hover:border-[#2563EB] transition-colors cursor-pointer self-start sm:self-auto"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Quiz</span>
              </button>
            </div>

            {/* All 20 MCQ Cards */}
            <div className="space-y-5">
              {PRACTICE_MCQS.map((mcq) => {
                const chosen = selectedOptions[mcq.id];
                const isRevealed = !!revealedMcqs[mcq.id];
                const hasChosen = chosen !== undefined;
                const isCorrect = hasChosen && chosen === mcq.correctIndex;

                return (
                  <div
                    key={mcq.id}
                    className="rounded-2xl border border-[#E5E7EB] dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-xs space-y-4"
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-md bg-[#2563EB]/10 text-[#2563EB] dark:bg-blue-500/15 dark:text-blue-400">
                          MCQ {mcq.id} / {PRACTICE_MCQS.length}
                        </span>
                        <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#F8FAFC] dark:bg-slate-800 border border-[#E5E7EB] dark:border-slate-700 text-[#64748B] dark:text-slate-300">
                          {mcq.category}
                        </span>
                      </div>

                      {hasChosen && (
                        <span
                          className={`inline-flex items-center gap-1 text-xs font-semibold ${
                            isCorrect
                              ? 'text-[#16A34A] dark:text-emerald-400'
                              : 'text-red-600 dark:text-red-400'
                          }`}
                        >
                          {isCorrect ? (
                            <>
                              <CheckCircle2 className="w-4 h-4" />
                              <span>Correct</span>
                            </>
                          ) : (
                            <>
                              <XCircle className="w-4 h-4" />
                              <span>Incorrect</span>
                            </>
                          )}
                        </span>
                      )}
                    </div>

                    <h2 className="text-base font-bold text-[#111827] dark:text-white leading-snug">
                      {mcq.question}
                    </h2>

                    <div className="space-y-2">
                      {mcq.options.map((opt, oIdx) => {
                        const isSelected = chosen === oIdx;
                        const isRightOption = oIdx === mcq.correctIndex;

                        let optionStyle =
                          'border-[#E5E7EB] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-950 text-[#111827] dark:text-slate-200 hover:border-[#2563EB]';

                        if (isRevealed) {
                          if (isRightOption) {
                            optionStyle =
                              'border-[#16A34A] bg-[#16A34A]/10 dark:bg-emerald-500/15 text-[#111827] dark:text-white font-semibold';
                          } else if (isSelected && !isRightOption) {
                            optionStyle =
                              'border-red-500 bg-red-50 dark:bg-red-950/30 text-red-900 dark:text-red-200';
                          }
                        }

                        return (
                          <button
                            key={oIdx}
                            type="button"
                            onClick={() => handleSelectOption(mcq.id, oIdx)}
                            className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl border text-left text-sm transition-colors cursor-pointer ${optionStyle}`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span className="w-6 h-6 rounded-full border border-current/25 flex items-center justify-center text-xs font-mono shrink-0">
                                {String.fromCharCode(65 + oIdx)}
                              </span>
                              <span>{opt}</span>
                            </div>
                            {isRevealed && isRightOption && (
                              <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                            )}
                            {isRevealed && isSelected && !isRightOption && (
                              <XCircle className="w-4 h-4 text-red-500 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex items-center justify-between gap-4 pt-1">
                      <button
                        type="button"
                        onClick={() => toggleMcqAnswer(mcq.id)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-[#E5E7EB] dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-[#2563EB] dark:text-blue-400 hover:border-[#2563EB] transition-colors cursor-pointer"
                      >
                        {isRevealed ? (
                          <>
                            <EyeOff className="w-3.5 h-3.5" />
                            <span>Hide Answer</span>
                          </>
                        ) : (
                          <>
                            <Eye className="w-3.5 h-3.5" />
                            <span>Show Answer</span>
                          </>
                        )}
                      </button>
                    </div>

                    {isRevealed && (
                      <div className="rounded-xl border border-[#16A34A]/25 bg-[#16A34A]/5 dark:bg-emerald-500/10 px-4 py-3 text-xs sm:text-sm text-[#111827] dark:text-slate-200">
                        <strong className="text-[#16A34A] dark:text-emerald-400">
                          Explanation:{' '}
                        </strong>
                        {mcq.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
