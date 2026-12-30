import { useState } from 'react';
import { NavLink, useParams } from 'react-router-dom';
import {
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Search,
  X,
} from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { ALL_TOPICS, TOPIC_BY_NUMBER } from '../data/topics';
import { useLearning } from '../context/LearningContext';

export default function Sidebar() {
  const { slug } = useParams();
  const {
    completedSlugs,
    isCompleted,
    sidebarCollapsed,
    setSidebarCollapsed,
    mobileSidebarOpen,
    setMobileSidebarOpen,
  } = useLearning();

  const [filterText, setFilterText] = useState('');
  const [openCategories, setOpenCategories] = useState(() =>
    Object.fromEntries(CATEGORIES.map((c) => [c.id, true]))
  );
  const [prevSlug, setPrevSlug] = useState(slug);

  if (slug !== prevSlug) {
    setPrevSlug(slug);
    const activeCat = CATEGORIES.find((cat) =>
      cat.topicNumbers.some((num) => TOPIC_BY_NUMBER[num]?.slug === slug)
    );
    if (activeCat && !openCategories[activeCat.id]) {
      setOpenCategories((prev) => ({ ...prev, [activeCat.id]: true }));
    }
  }

  const toggleCategory = (catId) => {
    setOpenCategories((prev) => ({ ...prev, [catId]: !prev[catId] }));
  };

  const completionPct = Math.round(
    (completedSlugs.length / ALL_TOPICS.length) * 100
  );

  const normalizedFilter = filterText.trim().toLowerCase();

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#F8FAFC] dark:bg-slate-900 border-r border-[#E5E7EB] dark:border-slate-800">
      {/* Sidebar Header + Progress */}
      <div className="p-4 border-b border-[#E5E7EB] dark:border-slate-800 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
              SQL Curriculum
            </p>
            <p className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5">
              {completedSlugs.length} of {ALL_TOPICS.length} completed ({completionPct}%)
            </p>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setSidebarCollapsed(true)}
              aria-label="Collapse sidebar"
              title="Collapse sidebar"
              className="hidden lg:inline-flex p-1.5 rounded-lg text-[#64748B] hover:text-[#111827] dark:hover:text-white hover:bg-[#E5E7EB]/60 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(false)}
              aria-label="Close sidebar"
              className="lg:hidden p-1.5 rounded-lg text-[#64748B] hover:text-[#111827] dark:hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Completion Progress Bar */}
        <div className="w-full h-1.5 rounded-full bg-[#E5E7EB] dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-[#16A34A] transition-all duration-300"
            style={{ width: `${completionPct}%` }}
          />
        </div>

        {/* Quick Topic Filter */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder="Filter 61 topics..."
            className="w-full pl-8 pr-7 py-1.5 text-xs rounded-lg border border-[#E5E7EB] dark:border-slate-700 bg-white dark:bg-slate-950 text-[#111827] dark:text-slate-100 placeholder:text-[#64748B] focus:outline-none focus:border-[#2563EB]"
          />
          {filterText && (
            <button
              type="button"
              onClick={() => setFilterText('')}
              aria-label="Clear filter"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#111827] cursor-pointer"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>

      {/* Category Accordions */}
      <nav
        className="flex-1 overflow-y-auto p-3 space-y-2"
        aria-label="MySQL topics sidebar"
      >
        {CATEGORIES.map((category) => {
          const topics = category.topicNumbers
            .map((num) => TOPIC_BY_NUMBER[num])
            .filter(Boolean)
            .filter(
              (topic) =>
                !normalizedFilter ||
                topic.title.toLowerCase().includes(normalizedFilter) ||
                String(topic.number).includes(normalizedFilter)
            );

          if (normalizedFilter && topics.length === 0) return null;

          const isOpen = normalizedFilter ? true : !!openCategories[category.id];
          const completedInCat = category.topicNumbers.filter((num) =>
            isCompleted(TOPIC_BY_NUMBER[num]?.slug)
          ).length;

          return (
            <div key={category.id} className="space-y-1">
              <button
                type="button"
                onClick={() => toggleCategory(category.id)}
                className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-left text-xs font-semibold uppercase tracking-wide text-[#111827] dark:text-slate-200 hover:bg-[#E5E7EB]/50 dark:hover:bg-slate-800/70 transition-colors cursor-pointer"
              >
                <span className="truncate">{category.name}</span>
                <span className="flex items-center gap-1.5 shrink-0">
                  <span className="text-[10px] font-medium text-[#64748B] dark:text-slate-400">
                    {completedInCat}/{category.topicNumbers.length}
                  </span>
                  {isOpen ? (
                    <ChevronDown className="w-3.5 h-3.5 text-[#64748B] transition-transform duration-200" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 text-[#64748B] transition-transform duration-200" />
                  )}
                </span>
              </button>

              <div
                className={`overflow-hidden transition-all duration-200 ${
                  isOpen ? 'max-h-[1200px] opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <ul className="space-y-0.5 pl-1.5">
                  {topics.map((topic) => {
                    const done = isCompleted(topic.slug);
                    return (
                      <li key={topic.slug}>
                        <NavLink
                          to={`/topic/${topic.slug}`}
                          onClick={() => setMobileSidebarOpen(false)}
                          className={({ isActive }) =>
                            `flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-[13px] transition-colors border-l-2 ${
                              isActive
                                ? 'bg-[#2563EB]/10 dark:bg-blue-500/15 text-[#2563EB] dark:text-blue-400 font-semibold border-[#2563EB]'
                                : 'border-transparent text-[#64748B] dark:text-slate-300 hover:text-[#111827] dark:hover:text-white hover:bg-[#E5E7EB]/45 dark:hover:bg-slate-800/50'
                            }`
                          }
                        >
                          <span className="truncate">
                            <span className="text-[11px] font-mono opacity-75 mr-1.5">
                              {String(topic.number).padStart(2, '0')}
                            </span>
                            {topic.title.replace(/^MySQL\s+/, '')}
                          </span>
                          {done && (
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A] dark:text-emerald-400 shrink-0" />
                          )}
                        </NavLink>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          );
        })}
      </nav>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      {!sidebarCollapsed && (
        <aside className="hidden lg:block w-64 shrink-0 sticky top-16 h-[calc(100vh-4rem)]">
          {sidebarContent}
        </aside>
      )}

      {/* Mobile / Tablet Slide-over Drawer */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          onClick={() => setMobileSidebarOpen(false)}
        >
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs" />
          <aside
            className="relative w-80 max-w-[85vw] h-full z-10 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
