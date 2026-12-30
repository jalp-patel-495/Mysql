import { Terminal } from 'lucide-react';

export default function OutputViewer({ output, compact = false }) {
  if (!output) return null;

  if (output.type === 'table') {
    return (
      <div className="rounded-xl border border-[#E5E7EB] dark:border-slate-800 overflow-hidden bg-white dark:bg-slate-900">
        <div className="px-4 py-2.5 bg-[#F8FAFC] dark:bg-slate-800/70 border-b border-[#E5E7EB] dark:border-slate-800 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Terminal className="w-3.5 h-3.5 text-[#16A34A] dark:text-emerald-400 shrink-0" />
            <span className="text-xs font-semibold text-[#64748B] dark:text-slate-300 truncate">
              {output.title || 'Query Result'}
            </span>
          </div>
          <span className="text-[11px] font-mono text-[#16A34A] dark:text-emerald-400 shrink-0">
            {output.rows.length} {output.rows.length === 1 ? 'row' : 'rows'} in set
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#E5E7EB] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900">
                {output.columns.map((col) => (
                  <th
                    key={col}
                    className={`${compact ? 'px-3 py-2' : 'px-4 py-2.5'} font-mono text-xs font-semibold text-[#111827] dark:text-slate-200 whitespace-nowrap`}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]/70 dark:divide-slate-800">
              {output.rows.map((row, rIdx) => (
                <tr
                  key={rIdx}
                  className="hover:bg-[#F8FAFC] dark:hover:bg-slate-800/40"
                >
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`${compact ? 'px-3 py-2' : 'px-4 py-2.5'} font-mono text-xs whitespace-nowrap ${
                        cell === 'NULL'
                          ? 'text-[#64748B] italic'
                          : 'text-[#111827] dark:text-slate-200'
                      }`}
                    >
                      {String(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[#E5E7EB] dark:border-slate-800 bg-[#F3F4F6] dark:bg-slate-900 px-4 py-3.5 flex items-start gap-2.5">
      <Terminal className="w-4 h-4 text-[#16A34A] dark:text-emerald-400 shrink-0 mt-0.5" />
      <p className="font-mono text-xs sm:text-sm text-[#16A34A] dark:text-emerald-400 leading-relaxed">
        {output.message}
      </p>
    </div>
  );
}
