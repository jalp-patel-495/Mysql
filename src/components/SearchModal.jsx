import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, Search, X } from 'lucide-react';
import { ALL_TOPICS } from '../data/topics';
import { CATEGORY_MAP } from '../data/categories';
import { useLearning } from '../context/LearningContext';

function SearchModalDialog({ onClose }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => inputRef.current?.focus(), 20);
    return () => clearTimeout(timer);
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ALL_TOPICS.slice(0, 12);
    return ALL_TOPICS.filter((topic) => {
      const catName = CATEGORY_MAP[topic.categoryId]?.name?.toLowerCase() || '';
      const codeText = [
        ...topic.normalQueries.map((nq) => nq.code),
        ...topic.exampleQueries.map((eq) => eq.code),
      ]
        .join(' ')
        .toLowerCase();
      return (
        topic.title.toLowerCase().includes(q) ||
        String(topic.number).includes(q) ||
        catName.includes(q) ||
        topic.whatIsIt.toLowerCase().includes(q) ||
        topic.whyUsed.toLowerCase().includes(q) ||
        codeText.includes(q)
      );
    });
  }, [query]);

  const handleSelect = (slug) => {
    onClose();
    navigate(`/topic/${slug}`);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) =>
        results.length ? (prev - 1 + results.length) % results.length : 0
      );
    } else if (e.key === 'Enter' && results[activeIndex]) {
      e.preventDefault();
      handleSelect(results[activeIndex].slug);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-slate-900/40 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-700 shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#E5E7EB] dark:border-slate-800">
          <Search className="w-5 h-5 text-[#64748B] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search all 61 MySQL topics, syntax, or keywords (e.g. JOIN, GROUP BY, CHECK)..."
            className="w-full bg-transparent text-sm sm:text-base text-[#111827] dark:text-white placeholder:text-[#64748B] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1 rounded-lg text-[#64748B] hover:text-[#111827] dark:hover:text-white hover:bg-[#F3F4F6] dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto divide-y divide-[#E5E7EB]/60 dark:divide-slate-800">
          {results.length === 0 ? (
            <div className="py-12 text-center text-sm text-[#64748B] dark:text-slate-400">
              No MySQL topics matched &ldquo;{query}&rdquo;.
            </div>
          ) : (
            results.map((topic, index) => {
              const category = CATEGORY_MAP[topic.categoryId];
              const active = index === activeIndex;
              return (
                <button
                  key={topic.slug}
                  type="button"
                  onClick={() => handleSelect(topic.slug)}
                  onMouseEnter={() => setActiveIndex(index)}
                  className={`w-full flex items-center justify-between gap-4 px-4 py-3 text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#2563EB]/8 dark:bg-blue-500/15'
                      : 'hover:bg-[#F8FAFC] dark:hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#2563EB]/10 text-[#2563EB] dark:bg-blue-500/20 dark:text-blue-300 text-xs font-semibold shrink-0 mt-0.5">
                      {topic.number}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-semibold text-[#111827] dark:text-white">
                          {topic.title}
                        </span>
                        <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#F3F4F6] dark:bg-slate-800 text-[#64748B] dark:text-slate-400">
                          {category?.name}
                        </span>
                      </div>
                      <p className="text-xs text-[#64748B] dark:text-slate-400 truncate mt-0.5">
                        {topic.whatIsIt}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 ${
                      active ? 'text-[#2563EB]' : 'text-[#94A3B8]'
                    }`}
                  />
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between px-4 py-2.5 bg-[#F8FAFC] dark:bg-slate-800/60 border-t border-[#E5E7EB] dark:border-slate-800 text-[11px] text-[#64748B] dark:text-slate-400">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5 text-[#2563EB]" />
              {results.length} {query ? 'matching' : 'featured'} of {ALL_TOPICS.length} topics
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <span>↑↓ navigate</span>
            <span>·</span>
            <span>↵ open</span>
            <span>·</span>
            <span>ESC close</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SearchModal() {
  const { searchOpen, setSearchOpen } = useLearning();
  if (!searchOpen) return null;
  return <SearchModalDialog onClose={() => setSearchOpen(false)} />;
}
