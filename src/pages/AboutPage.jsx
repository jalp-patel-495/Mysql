import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight, Database, Layers, Terminal } from 'lucide-react';
import CodeBlock from '../components/CodeBlock';
import {
  DELETE_TRUNCATE_DROP,
  QUICK_REVISION_ORDER,
  RECOMMENDED_LEARNING_ORDER,
  USEFUL_COMMANDS,
} from '../data/cheatSheetExtras';

export default function AboutPage() {
  return (
    <div className="bg-white dark:bg-slate-950 min-h-[calc(100vh-4rem)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-9">
        {/* Intro */}
        <header className="space-y-3 border-b border-[#E5E7EB] dark:border-slate-800 pb-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400">
            About &amp; Reference Tables
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111827] dark:text-white">
            About MySQL Learning Documentation
          </h1>
          <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-400 leading-relaxed max-w-3xl">
            Built directly from the complete 61-topic MySQL Cheat Sheet, this platform organizes every SQL statement, constraint, join, aggregate function, and database development best practice into a clean, searchable developer guide. The examples use a practice database named <code className="px-1.5 py-0.5 rounded bg-[#F3F4F6] dark:bg-slate-800 text-[#2563EB] text-xs">College</code> that you can run in SQLyog, MySQL Workbench, or the MySQL CLI.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              to="/topic/mysql-create-database"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors"
            >
              <span>Start Reading Topics</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/practice"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-slate-700 bg-white dark:bg-slate-900 text-[#111827] dark:text-white hover:border-[#2563EB] text-sm font-semibold transition-colors"
            >
              <span>Practice SQL &amp; MCQs</span>
            </Link>
          </div>
        </header>

        {/* Extra: Useful MySQL Commands */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Terminal className="w-5 h-5 text-[#2563EB]" />
            <h2 className="text-xl font-bold text-[#111827] dark:text-white">
              Extra: Useful MySQL Commands
            </h2>
          </div>

          <div className="rounded-2xl border border-[#E5E7EB] dark:border-slate-800 overflow-hidden bg-white dark:bg-slate-900">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#E5E7EB] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-800/70">
                    <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-slate-300">
                      Normal Query
                    </th>
                    <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-slate-300">
                      What It Does
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB]/70 dark:divide-slate-800">
                  {USEFUL_COMMANDS.map((cmd) => (
                    <tr key={cmd.query}>
                      <td className="px-4 py-3 font-mono text-xs text-[#2563EB] dark:text-blue-400 whitespace-nowrap">
                        {cmd.query}
                      </td>
                      <td className="px-4 py-3 text-sm text-[#111827] dark:text-slate-200">
                        {cmd.description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* DELETE vs TRUNCATE vs DROP */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-[#2563EB]" />
            <h2 className="text-xl font-bold text-[#111827] dark:text-white">
              DELETE vs TRUNCATE vs DROP
            </h2>
          </div>

          <div className="rounded-2xl border border-[#E5E7EB] dark:border-slate-800 overflow-hidden bg-white dark:bg-slate-900">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#E5E7EB] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-800/70">
                    <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-slate-300">
                      Query
                    </th>
                    <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-slate-300">
                      What is removed?
                    </th>
                    <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-slate-300">
                      Is table structure kept?
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB]/70 dark:divide-slate-800">
                  {DELETE_TRUNCATE_DROP.rows.map((row) => (
                    <tr key={row.query}>
                      <td className="px-4 py-3 font-mono text-xs text-[#2563EB] dark:text-blue-400 whitespace-nowrap">
                        {row.query}
                      </td>
                      <td className="px-4 py-3 text-sm text-[#111827] dark:text-slate-200">
                        {row.removed}
                      </td>
                      <td className="px-4 py-3 text-sm font-semibold">
                        <span
                          className={
                            row.structureKept === 'Yes'
                              ? 'text-[#16A34A] dark:text-emerald-400'
                              : 'text-red-600 dark:text-red-400'
                          }
                        >
                          {row.structureKept}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-amber-300 dark:border-amber-700/60 bg-amber-50 dark:bg-amber-950/30 p-4 text-sm text-amber-950 dark:text-amber-200">
            <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <p>
              <strong>Warning: </strong>
              {DELETE_TRUNCATE_DROP.warning}
            </p>
          </div>
        </section>

        {/* Recommended Learning Order & Quick Revision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-[#2563EB]" />
              <h2 className="text-xl font-bold text-[#111827] dark:text-white">
                Recommended Learning Order
              </h2>
            </div>
            <ol className="space-y-2">
              {RECOMMENDED_LEARNING_ORDER.map((item) => (
                <li key={item.step}>
                  <Link
                    to={`/topic/${item.slug}`}
                    className="flex items-center justify-between p-3 rounded-xl border border-[#E5E7EB] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900 hover:border-[#2563EB] transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-[#2563EB] text-white text-xs font-bold flex items-center justify-center">
                        {item.step}
                      </span>
                      <span className="text-sm font-semibold text-[#111827] dark:text-slate-200">
                        {item.title}
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#64748B]" />
                  </Link>
                </li>
              ))}
            </ol>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-[#111827] dark:text-white">
              Quick Revision: Query Order
            </h2>
            <CodeBlock
              code={QUICK_REVISION_ORDER.code}
              label="Clause Execution & Syntax Order"
              language="sql"
            />
            <ul className="space-y-2">
              {QUICK_REVISION_ORDER.notes.map((n) => (
                <li
                  key={n.clause}
                  className="text-sm text-[#64748B] dark:text-slate-300 flex items-center gap-2"
                >
                  <code className="px-2 py-0.5 rounded bg-[#F3F4F6] dark:bg-slate-800 text-[#2563EB] dark:text-blue-400 font-mono text-xs font-semibold">
                    {n.clause}
                  </code>
                  <span>{n.rule}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
