import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ChevronRight,
  Circle,
  Code2,
  HelpCircle,
  Info,
  Lightbulb,
  Play,
  Terminal,
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import CodeBlock from '../components/CodeBlock';
import OutputViewer from '../components/OutputViewer';
import { CATEGORY_MAP } from '../data/categories';
import { getAdjacentTopics, getTopicBySlug } from '../data/topics';
import { useLearning } from '../context/LearningContext';

const DIFFICULTY_STYLES = {
  Beginner:
    'bg-[#16A34A]/10 text-[#16A34A] dark:bg-emerald-500/15 dark:text-emerald-400 border-[#16A34A]/20',
  Intermediate:
    'bg-[#2563EB]/10 text-[#2563EB] dark:bg-blue-500/15 dark:text-blue-400 border-[#2563EB]/20',
  Advanced:
    'bg-slate-100 text-[#111827] dark:bg-slate-800 dark:text-slate-200 border-[#E5E7EB] dark:border-slate-700',
};

function TopicArticle({ topic }) {
  const { isCompleted, toggleCompleted } = useLearning();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showInlineOutput, setShowInlineOutput] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [topic.slug]);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(100);
        return;
      }
      const pct = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
      setScrollProgress(pct);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [topic.slug]);

  const category = CATEGORY_MAP[topic.categoryId];
  const completed = isCompleted(topic.slug);
  const { prev, next } = getAdjacentTopics(topic.slug);

  return (
    <div className="flex min-h-[calc(100vh-4rem)] bg-white dark:bg-slate-950">
      {/* Reading Progress Bar */}
      <div
        className="fixed top-16 left-0 right-0 h-0.5 bg-transparent z-30 pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="h-full bg-[#2563EB] transition-[width] duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <Sidebar />

      <main className="flex-1 min-w-0">
        <article className="w-full px-4 sm:px-6 lg:px-8 py-6 space-y-6">
          {/* Breadcrumbs */}
          <nav
            className="flex items-center gap-1.5 text-xs text-[#64748B] dark:text-slate-400 flex-wrap"
            aria-label="Breadcrumb"
          >
            <Link to="/guide" className="hover:text-[#2563EB] transition-colors">
              SQL Guide
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span>{category?.name}</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#111827] dark:text-slate-200 font-medium">
              Topic #{topic.number}
            </span>
          </nav>

          {/* 1. Topic Heading */}
          <header className="pb-6 border-b border-[#E5E7EB] dark:border-slate-800 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#2563EB]/10 text-[#2563EB] dark:bg-blue-500/15 dark:text-blue-400">
                  Topic #{topic.number} of 61
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#F8FAFC] dark:bg-slate-800 border border-[#E5E7EB] dark:border-slate-700 text-[#64748B] dark:text-slate-300">
                  {category?.name}
                </span>
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                    DIFFICULTY_STYLES[topic.difficulty] || DIFFICULTY_STYLES.Beginner
                  }`}
                >
                  {topic.difficulty}
                </span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#111827] dark:text-white">
                {topic.title}
              </h1>
            </div>

            <button
              type="button"
              onClick={() => toggleCompleted(topic.slug)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-colors cursor-pointer shrink-0 ${
                completed
                  ? 'bg-[#16A34A]/10 border-[#16A34A]/40 text-[#16A34A] dark:bg-emerald-500/15 dark:text-emerald-400'
                  : 'bg-white dark:bg-slate-900 border-[#E5E7EB] dark:border-slate-700 text-[#111827] dark:text-slate-200 hover:border-[#16A34A] hover:text-[#16A34A]'
              }`}
            >
              {completed ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Completed</span>
                </>
              ) : (
                <>
                  <Circle className="w-4 h-4" />
                  <span>Mark as completed</span>
                </>
              )}
            </button>
          </header>

          {/* 2. What is it? & 3. Why is it used? */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <section className="rounded-2xl border border-[#E5E7EB] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900/70 p-5">
              <div className="flex items-center gap-2 text-[#2563EB] dark:text-blue-400 mb-2">
                <BookOpen className="w-4 h-4" />
                <h2 className="text-sm font-bold uppercase tracking-wide">
                  What is it?
                </h2>
              </div>
              <p className="text-sm sm:text-[15px] text-[#111827] dark:text-slate-200 leading-relaxed">
                {topic.whatIsIt}
              </p>
            </section>

            <section className="rounded-2xl border border-[#E5E7EB] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900/70 p-5">
              <div className="flex items-center gap-2 text-[#16A34A] dark:text-emerald-400 mb-2">
                <HelpCircle className="w-4 h-4" />
                <h2 className="text-sm font-bold uppercase tracking-wide">
                  Why is it used?
                </h2>
              </div>
              <p className="text-sm sm:text-[15px] text-[#111827] dark:text-slate-200 leading-relaxed">
                {topic.whyUsed}
              </p>
            </section>
          </div>

          {/* 4. Normal Query / Syntax */}
          <section className="space-y-3 pt-2">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#2563EB]/10 dark:bg-blue-500/15 text-[#2563EB] dark:text-blue-400 flex items-center justify-center">
                <Terminal className="w-4 h-4" />
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-[#111827] dark:text-white">
                Normal Query / Syntax
              </h2>
            </div>

            <div className="space-y-4">
              {topic.normalQueries.map((nq, idx) => (
                <CodeBlock
                  key={idx}
                  code={nq.code}
                  label={nq.label}
                  language={nq.language || 'sql'}
                />
              ))}
            </div>
          </section>

          {/* 5. Practical Example */}
          <section className="space-y-3 pt-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-[#16A34A]/10 dark:bg-emerald-500/15 text-[#16A34A] dark:text-emerald-400 flex items-center justify-center">
                  <Code2 className="w-4 h-4" />
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-[#111827] dark:text-white">
                  Practical Example (College Database)
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setShowInlineOutput((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E5E7EB] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-900 text-xs font-semibold text-[#16A34A] dark:text-emerald-400 hover:border-[#16A34A] transition-colors cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                <span>{showInlineOutput ? 'Hide Example Output' : 'Show Example Output'}</span>
              </button>
            </div>

            <div className="space-y-4">
              {topic.exampleQueries.map((eq, idx) => (
                <CodeBlock
                  key={idx}
                  code={eq.code}
                  label={eq.label}
                  language={eq.language || 'sql'}
                />
              ))}
            </div>

            {showInlineOutput && topic.expectedOutput && (
              <div className="space-y-2 pt-1">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#16A34A] dark:text-emerald-400 block">
                  Example Output
                </span>
                <OutputViewer output={topic.expectedOutput} />
              </div>
            )}

            {/* Preserved Notes & Warnings from Cheat Sheet */}
            {topic.notes?.map((note, idx) => (
              <div
                key={`note-${idx}`}
                className="flex items-start gap-3 rounded-xl border border-[#2563EB]/25 bg-[#2563EB]/5 dark:bg-blue-500/10 p-4 text-sm text-[#111827] dark:text-slate-200"
              >
                <Info className="w-4 h-4 text-[#2563EB] dark:text-blue-400 shrink-0 mt-0.5" />
                <p className="leading-relaxed">{note}</p>
              </div>
            ))}

            {topic.warnings?.map((warning, idx) => (
              <div
                key={`warn-${idx}`}
                className="flex items-start gap-3 rounded-xl border border-amber-300 dark:border-amber-700/60 bg-amber-50 dark:bg-amber-950/30 p-4 text-sm text-amber-950 dark:text-amber-200"
              >
                <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <p className="leading-relaxed font-medium">{warning}</p>
              </div>
            ))}
          </section>

          {/* 6. Expected Output */}
          <section className="space-y-3 pt-2">
            <h2 className="text-lg sm:text-xl font-bold text-[#111827] dark:text-white">
              Expected Output
            </h2>
            <OutputViewer output={topic.expectedOutput} />
          </section>

          {/* 7. Query Explanation */}
          <section className="space-y-3 pt-2">
            <div className="flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-[#2563EB] dark:text-blue-400" />
              <h2 className="text-lg sm:text-xl font-bold text-[#111827] dark:text-white">
                Query Explanation
              </h2>
            </div>

            <div className="rounded-2xl border border-[#E5E7EB] dark:border-slate-800 bg-white dark:bg-slate-900 divide-y divide-[#E5E7EB]/70 dark:divide-slate-800">
              {topic.explanation.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-4"
                >
                  <code className="font-mono text-xs font-semibold px-2.5 py-1 rounded-md bg-[#F3F4F6] dark:bg-slate-800 text-[#2563EB] dark:text-blue-400 shrink-0 self-start">
                    {item.term}
                  </code>
                  <p className="text-sm text-[#64748B] dark:text-slate-300 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 8. Real-world Use */}
          <section className="rounded-2xl border border-[#16A34A]/25 bg-[#16A34A]/5 dark:bg-emerald-500/10 p-5 sm:p-6">
            <div className="flex items-center gap-2 text-[#16A34A] dark:text-emerald-400 mb-2">
              <Briefcase className="w-4 h-4" />
              <h2 className="text-sm font-bold uppercase tracking-wide">
                Real-World Use
              </h2>
            </div>
            <p className="text-sm sm:text-[15px] text-[#111827] dark:text-slate-200 leading-relaxed">
              {topic.realWorldUse}
            </p>
          </section>

          {/* Previous / Next Navigation */}
          <nav
            className="pt-8 border-t border-[#E5E7EB] dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4"
            aria-label="Topic pagination"
          >
            {prev ? (
              <Link
                to={`/topic/${prev.slug}`}
                className="group rounded-xl border border-[#E5E7EB] dark:border-slate-800 bg-white dark:bg-slate-900 p-4 hover:border-[#2563EB] transition-colors flex items-center gap-3"
              >
                <ArrowLeft className="w-4 h-4 text-[#64748B] group-hover:text-[#2563EB] shrink-0" />
                <div className="min-w-0">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B] dark:text-slate-400 block">
                    Previous Topic
                  </span>
                  <span className="text-sm font-bold text-[#111827] dark:text-white group-hover:text-[#2563EB] truncate block">
                    #{prev.number} {prev.title}
                  </span>
                </div>
              </Link>
            ) : (
              <div />
            )}

            {next ? (
              <Link
                to={`/topic/${next.slug}`}
                className="group rounded-xl border border-[#E5E7EB] dark:border-slate-800 bg-white dark:bg-slate-900 p-4 hover:border-[#2563EB] transition-colors flex items-center justify-between gap-3 sm:text-right"
              >
                <div className="min-w-0 flex-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B] dark:text-slate-400 block">
                    Next Topic
                  </span>
                  <span className="text-sm font-bold text-[#111827] dark:text-white group-hover:text-[#2563EB] truncate block">
                    #{next.number} {next.title}
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-[#64748B] group-hover:text-[#2563EB] shrink-0" />
              </Link>
            ) : (
              <Link
                to="/practice"
                className="group rounded-xl border border-[#16A34A]/40 bg-[#16A34A]/5 p-4 hover:bg-[#16A34A]/10 transition-colors flex items-center justify-between gap-3 sm:text-right"
              >
                <div className="min-w-0 flex-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#16A34A] block">
                    Finished All Topics?
                  </span>
                  <span className="text-sm font-bold text-[#111827] dark:text-white truncate block">
                    Go to SQL Practice &amp; 20 MCQs
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-[#16A34A] shrink-0" />
              </Link>
            )}
          </nav>
        </article>
      </main>
    </div>
  );
}

export default function TopicPage() {
  const { slug } = useParams();
  const topic = getTopicBySlug(slug);

  if (!topic) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)] bg-white dark:bg-slate-950">
        <Sidebar />
        <main className="flex-1 px-6 py-16 max-w-3xl mx-auto text-center">
          <h1 className="text-2xl font-bold text-[#111827] dark:text-white">
            Topic Not Found
          </h1>
          <p className="text-sm text-[#64748B] dark:text-slate-400 mt-2">
            The MySQL topic you requested could not be found.
          </p>
          <Link
            to="/guide"
            className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 rounded-xl bg-[#2563EB] text-white text-sm font-semibold"
          >
            Back to SQL Guide
          </Link>
        </main>
      </div>
    );
  }

  return <TopicArticle key={topic.slug} topic={topic} />;
}
