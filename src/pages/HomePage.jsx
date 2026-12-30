import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Code2,
  Database,
  Filter,
  GitMerge,
  GraduationCap,
  HelpCircle,
  Search,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { ALL_TOPICS, TOPIC_BY_NUMBER } from '../data/topics';

const CATEGORY_ICONS = {
  Database,
  ShieldCheck,
  Terminal,
  BarChart3,
  Filter,
  GitMerge,
  Sparkles,
  Code2,
};

const STATS = [
  {
    value: '61+ MySQL Topics',
    label: 'Complete coverage from CREATE DATABASE to Stored Procedures',
    icon: BookOpen,
  },
  {
    value: 'Beginner to Advanced',
    label: 'Structured into 8 logical learning categories',
    icon: GraduationCap,
  },
  {
    value: 'Practical SQL Examples',
    label: 'Real queries using the College practice database',
    icon: Code2,
  },
  {
    value: '20+ Practice Questions',
    label: 'Hands-on SQL exercises and 20 interactive MCQs',
    icon: HelpCircle,
  },
];

export default function HomePage() {
  const [heroQuery, setHeroQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

  const matches = useMemo(() => {
    const q = heroQuery.trim().toLowerCase();
    if (!q) return [];
    return ALL_TOPICS.filter(
      (topic) =>
        topic.title.toLowerCase().includes(q) ||
        topic.whatIsIt.toLowerCase().includes(q) ||
        String(topic.number) === q
    ).slice(0, 7);
  }, [heroQuery]);

  const handleHeroSubmit = (e) => {
    e.preventDefault();
    if (matches.length > 0) {
      navigate(`/topic/${matches[0].slug}`);
    } else {
      navigate('/guide');
    }
  };

  return (
    <div className="bg-white dark:bg-slate-950">
      {/* Hero Section */}
      <section className="border-b border-[#E5E7EB] dark:border-slate-800 bg-white dark:bg-slate-950">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-12 pb-14 sm:pt-14 sm:pb-16 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#E5E7EB] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900 text-xs font-medium text-[#2563EB] dark:text-blue-400 mb-6">
            <Database className="w-3.5 h-3.5" />
            <span>Complete 61-Topic MySQL Documentation</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#111827] dark:text-white leading-[1.15]">
            Master MySQL From Zero to Advanced
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#64748B] dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Learn SQL with practical examples, queries and real-world applications.
          </p>

          {/* Hero Live Search Bar */}
          <div className="mt-8 max-w-xl mx-auto relative">
            <form onSubmit={handleHeroSubmit} className="relative">
              <Search className="w-5 h-5 text-[#64748B] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={heroQuery}
                onFocus={() => setShowDropdown(true)}
                onBlur={() => setTimeout(() => setShowDropdown(false), 180)}
                onChange={(e) => {
                  setHeroQuery(e.target.value);
                  setShowDropdown(true);
                }}
                placeholder="Search any MySQL topic (e.g., JOIN, GROUP BY, PRIMARY KEY)..."
                aria-label="Search MySQL topics"
                className="w-full pl-12 pr-28 py-3.5 rounded-xl border border-[#E5E7EB] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-900 text-sm sm:text-base text-[#111827] dark:text-white placeholder:text-[#64748B] shadow-xs focus:outline-none focus:bg-white dark:focus:bg-slate-900 focus:border-[#2563EB] transition-colors"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs sm:text-sm font-medium transition-colors cursor-pointer"
              >
                Search
              </button>
            </form>

            {showDropdown && heroQuery.trim() && (
              <div className="absolute left-0 right-0 mt-2 rounded-xl border border-[#E5E7EB] dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg overflow-hidden z-30 text-left">
                {matches.length === 0 ? (
                  <div className="px-4 py-4 text-sm text-[#64748B] dark:text-slate-400">
                    No matching topics found for &ldquo;{heroQuery}&rdquo;.
                  </div>
                ) : (
                  <ul className="divide-y divide-[#E5E7EB]/60 dark:divide-slate-800">
                    {matches.map((topic) => (
                      <li key={topic.slug}>
                        <Link
                          to={`/topic/${topic.slug}`}
                          className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-[#F8FAFC] dark:hover:bg-slate-800/70 transition-colors"
                        >
                          <div className="min-w-0">
                            <span className="text-xs font-mono text-[#2563EB] mr-2">
                              #{topic.number}
                            </span>
                            <span className="text-sm font-semibold text-[#111827] dark:text-white">
                              {topic.title}
                            </span>
                            <p className="text-xs text-[#64748B] dark:text-slate-400 truncate mt-0.5">
                              {topic.whatIsIt}
                            </p>
                          </div>
                          <ArrowRight className="w-4 h-4 text-[#94A3B8] shrink-0" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* CTA Buttons */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to="/topic/mysql-create-database"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold shadow-xs transition-colors"
            >
              <span>Start Learning</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#categories"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#E5E7EB] dark:border-slate-700 bg-white dark:bg-slate-900 text-[#111827] dark:text-white hover:border-[#2563EB] hover:text-[#2563EB] dark:hover:text-blue-400 text-sm font-semibold transition-colors"
            >
              <span>Explore Topics</span>
            </a>
          </div>
        </div>
      </section>

      {/* Statistics Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.value}
                className="rounded-xl border border-[#E5E7EB] dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#2563EB]/10 dark:bg-blue-500/15 text-[#2563EB] dark:text-blue-400 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-[#111827] dark:text-white">
                      {stat.value}
                    </h2>
                    <p className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5 leading-snug">
                      {stat.label}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Learning Categories */}
      <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400">
              Structured Curriculum
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#111827] dark:text-white mt-1">
              Explore All 8 Learning Categories
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-400 mt-1.5">
              All 61 MySQL topics organized cleanly from database creation to stored procedures.
            </p>
          </div>
          <Link
            to="/guide"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] dark:text-blue-400 hover:underline shrink-0"
          >
            <span>Browse Full Index</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.icon] || Database;
            const firstTopic = TOPIC_BY_NUMBER[category.topicNumbers[0]];
            const previewTopics = category.topicNumbers
              .slice(0, 3)
              .map((num) => TOPIC_BY_NUMBER[num])
              .filter(Boolean);

            return (
              <div
                key={category.id}
                className="group rounded-2xl border border-[#E5E7EB] dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs hover:shadow-md hover:border-[#2563EB]/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#2563EB]/10 dark:bg-blue-500/15 text-[#2563EB] dark:text-blue-400 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#F8FAFC] dark:bg-slate-800 border border-[#E5E7EB] dark:border-slate-700 text-[#64748B] dark:text-slate-300">
                      {category.topicNumbers.length} topics
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[#111827] dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-blue-400 transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#64748B] dark:text-slate-400 mt-1.5 leading-relaxed">
                    {category.description}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-[#E5E7EB]/70 dark:border-slate-800 pt-3">
                    {previewTopics.map((topic) => (
                      <li key={topic.slug}>
                        <Link
                          to={`/topic/${topic.slug}`}
                          className="text-xs text-[#64748B] dark:text-slate-400 hover:text-[#2563EB] dark:hover:text-blue-400 flex items-center gap-1.5 truncate"
                        >
                          <span className="font-mono text-[11px] text-[#2563EB] dark:text-blue-400">
                            {String(topic.number).padStart(2, '0')}
                          </span>
                          <span className="truncate">{topic.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {firstTopic && (
                  <Link
                    to={`/topic/${firstTopic.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] dark:text-blue-400 hover:underline"
                  >
                    <span>Start {category.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Practice & Quick Reference Banner */}
      <section className="border-t border-[#E5E7EB] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16A34A] dark:text-emerald-400 uppercase tracking-wider">
              Hands-on Verification
            </span>
            <h2 className="text-2xl font-bold text-[#111827] dark:text-white mt-1">
              Test Your SQL Skills with Exercises &amp; 20 MCQs
            </h2>
            <p className="text-sm text-[#64748B] dark:text-slate-400 mt-1 max-w-2xl">
              Practice SELECT, WHERE, JOIN, and GROUP BY queries with instant answers, hints, and interactive multiple-choice quizzes.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/practice"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors"
            >
              <span>Open SQL Practice</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-slate-700 bg-white dark:bg-slate-900 text-[#111827] dark:text-white hover:border-[#2563EB] text-sm font-semibold transition-colors"
            >
              <span>View Cheat Sheet Tables</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
