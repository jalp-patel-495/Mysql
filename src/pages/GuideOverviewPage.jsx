import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Compass, Layers } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import CodeBlock from '../components/CodeBlock';
import { CATEGORIES } from '../data/categories';
import { ALL_TOPICS, TOPIC_BY_NUMBER } from '../data/topics';
import {
  QUICK_REVISION_ORDER,
  RECOMMENDED_LEARNING_ORDER,
} from '../data/cheatSheetExtras';
import { useLearning } from '../context/LearningContext';

export default function GuideOverviewPage() {
  const { isCompleted, completedSlugs } = useLearning();

  return (
    <div className="flex min-h-[calc(100vh-4rem)] bg-white dark:bg-slate-950">
      <Sidebar />

      <main className="flex-1 min-w-0">
        <div className="w-full px-4 sm:px-6 lg:px-8 py-6 space-y-8">
          {/* Header */}
          <header className="pb-6 border-b border-[#E5E7EB] dark:border-slate-800">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400">
              Complete SQL Guide
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111827] dark:text-white mt-1">
              All 61 MySQL Topics
            </h1>
            <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-400 mt-2 max-w-2xl">
              Browse every MySQL statement, constraint, join, aggregate function, and database development pattern with syntax, examples using the <code className="px-1.5 py-0.5 rounded bg-[#F3F4F6] dark:bg-slate-800 text-[#2563EB] text-xs">College</code> database, expected outputs, and real-world uses.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-[#64748B] dark:text-slate-400">
              <span className="font-semibold text-[#111827] dark:text-white">
                Progress: {completedSlugs.length} / {ALL_TOPICS.length} completed
              </span>
              <Link
                to="/topic/mysql-create-database"
                className="inline-flex items-center gap-1.5 font-semibold text-[#2563EB] dark:text-blue-400 hover:underline"
              >
                <span>Jump to Topic #1</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </header>

          {/* Recommended Learning Order */}
          <section className="rounded-2xl border border-[#E5E7EB] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900 p-6">
            <div className="flex items-center gap-2 text-[#2563EB] dark:text-blue-400 mb-3">
              <Compass className="w-4 h-4" />
              <h2 className="text-base font-bold text-[#111827] dark:text-white">
                Recommended Learning Order
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {RECOMMENDED_LEARNING_ORDER.map((item) => (
                <Link
                  key={item.step}
                  to={`/topic/${item.slug}`}
                  className="flex items-center gap-2.5 p-3 rounded-xl border border-[#E5E7EB] dark:border-slate-800 bg-white dark:bg-slate-950 hover:border-[#2563EB] transition-colors"
                >
                  <span className="w-6 h-6 rounded-full bg-[#2563EB]/10 text-[#2563EB] dark:bg-blue-500/15 dark:text-blue-400 text-xs font-bold flex items-center justify-center shrink-0">
                    {item.step}
                  </span>
                  <span className="text-xs font-semibold text-[#111827] dark:text-slate-200 truncate">
                    {item.title}
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* All 8 Categories & 61 Topics */}
          <section className="space-y-8">
            {CATEGORIES.map((category) => (
              <div key={category.id} className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-[#2563EB]" />
                    <h2 className="text-lg font-bold text-[#111827] dark:text-white">
                      {category.name}
                    </h2>
                  </div>
                  <span className="text-xs text-[#64748B] dark:text-slate-400">
                    {category.topicNumbers.length} topics
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {category.topicNumbers.map((num) => {
                    const topic = TOPIC_BY_NUMBER[num];
                    if (!topic) return null;
                    const done = isCompleted(topic.slug);
                    return (
                      <Link
                        key={topic.slug}
                        to={`/topic/${topic.slug}`}
                        className="group rounded-xl border border-[#E5E7EB] dark:border-slate-800 bg-white dark:bg-slate-900 p-4 hover:border-[#2563EB] transition-colors flex flex-col justify-between gap-2"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-mono font-semibold text-[#2563EB] dark:text-blue-400">
                              #{String(topic.number).padStart(2, '0')}
                            </span>
                            {done && (
                              <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
                            )}
                          </div>
                          <h3 className="text-sm font-bold text-[#111827] dark:text-white group-hover:text-[#2563EB] mt-1">
                            {topic.title}
                          </h3>
                          <p className="text-xs text-[#64748B] dark:text-slate-400 mt-1 line-clamp-2">
                            {topic.whatIsIt}
                          </p>
                        </div>
                        <span className="text-[11px] font-semibold text-[#2563EB] dark:text-blue-400 inline-flex items-center gap-1 mt-1">
                          Read topic <ArrowRight className="w-3 h-3" />
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </section>

          {/* Quick Revision: Query Order */}
          <section className="space-y-4 pt-4 border-t border-[#E5E7EB] dark:border-slate-800">
            <h2 className="text-xl font-bold text-[#111827] dark:text-white">
              Quick Revision: Query Order
            </h2>
            <p className="text-sm text-[#64748B] dark:text-slate-400">
              A common SELECT query can use clauses in this order:
            </p>
            <CodeBlock
              code={QUICK_REVISION_ORDER.code}
              label="Standard SQL Clause Order"
              language="sql"
            />
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {QUICK_REVISION_ORDER.notes.map((n) => (
                <li
                  key={n.clause}
                  className="rounded-xl border border-[#E5E7EB] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900 p-3 text-xs"
                >
                  <span className="font-mono font-bold text-[#2563EB] block mb-1">
                    {n.clause}
                  </span>
                  <span className="text-[#64748B] dark:text-slate-300">
                    {n.rule}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
    </div>
  );
}
