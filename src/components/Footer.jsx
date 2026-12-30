import { Link } from 'react-router-dom';
import { Database } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-[#E5E7EB] dark:border-slate-800 bg-white dark:bg-slate-950">
      <div className="w-full px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#2563EB] text-white flex items-center justify-center">
            <Database className="w-4 h-4" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[#111827] dark:text-white">
              MySQL Learning Documentation
            </p>
            <p className="text-xs text-[#64748B] dark:text-slate-400">
              Complete 61-topic MySQL reference, College database examples &amp; SQL practice.
            </p>
          </div>
        </div>

        <nav className="flex flex-wrap items-center gap-6 text-sm" aria-label="Footer navigation">
          <Link
            to="/guide"
            className="text-[#64748B] dark:text-slate-400 hover:text-[#2563EB] dark:hover:text-blue-400 transition-colors font-medium"
          >
            All 61 Topics
          </Link>
          <Link
            to="/practice"
            className="text-[#64748B] dark:text-slate-400 hover:text-[#2563EB] dark:hover:text-blue-400 transition-colors font-medium"
          >
            Practice SQL
          </Link>
          <Link
            to="/about"
            className="text-[#64748B] dark:text-slate-400 hover:text-[#2563EB] dark:hover:text-blue-400 transition-colors font-medium"
          >
            About
          </Link>
        </nav>
      </div>
    </footer>
  );
}
