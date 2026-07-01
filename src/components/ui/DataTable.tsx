interface DataTableProps<T> {
  columns: { key: string; label: string; render?: (item: T) => React.ReactNode }[];
  data: T[];
  keyField: keyof T;
}

export default function DataTable<T extends object>({ columns, data, keyField }: DataTableProps<T>) {
  return (
    <div className={`premium-card overflow-hidden animate-fade-in-up ring-1 ring-slate-100/80 dark:ring-slate-700/50`}>
      <div className="hidden md:block overflow-x-auto scrollbar-thin">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gradient-to-r from-slate-50 to-red-50/50 dark:from-slate-800 dark:to-slate-800/80 border-b border-slate-100 dark:border-slate-700">
              {columns.map((col) => (
                <th key={col.key} className="text-left px-5 py-4 font-bold text-slate-500 dark:text-slate-300 text-[11px] uppercase tracking-widest whitespace-nowrap">
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-5 py-16 text-center text-slate-400 dark:text-slate-300 text-sm">
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-3xl opacity-30">📋</span>
                    No records found
                  </div>
                </td>
              </tr>
            ) : (
              data.map((item, i) => (
                <tr
                  key={String(item[keyField as keyof T])}
                  className={`border-b border-slate-50 dark:border-slate-700/50 hover:bg-red-50/40 dark:hover:bg-red-950/30 transition-colors ${i % 2 === 0 ? 'bg-white dark:bg-slate-800/40' : 'bg-slate-50/30 dark:bg-slate-800/20'}`}
                >
                  {columns.map((col) => (
                    <td key={col.key} className="px-5 py-4 text-slate-700 dark:text-slate-200 text-sm font-medium">
                      {col.render ? col.render(item) : String((item as Record<string, unknown>)[col.key] ?? '')}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="md:hidden divide-y divide-slate-100 dark:divide-slate-700">
        {data.length === 0 ? (
          <p className="px-5 py-16 text-center text-slate-400 dark:text-slate-300 text-sm">No records found</p>
        ) : (
          data.map((item) => (
            <div key={String(item[keyField as keyof T])} className="p-4 space-y-2.5 hover:bg-red-50/30 dark:hover:bg-red-950/20 transition-colors">
              {columns.filter((c) => c.key !== 'actions').map((col) => (
                <div key={col.key} className="flex justify-between items-start gap-3 text-sm">
                  <span className="text-slate-400 dark:text-slate-300 text-xs font-bold uppercase tracking-wide shrink-0">{col.label}</span>
                  <span className="text-slate-800 dark:text-slate-200 text-right font-semibold">
                    {col.render ? col.render(item) : String((item as Record<string, unknown>)[col.key] ?? '')}
                  </span>
                </div>
              ))}
              {columns.find((c) => c.key === 'actions') && (
                <div className="pt-2 flex justify-end border-t border-slate-50 dark:border-slate-700/50">
                  {columns.find((c) => c.key === 'actions')!.render!(item)}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
