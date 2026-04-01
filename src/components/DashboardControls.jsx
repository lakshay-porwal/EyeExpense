import React from 'react';
import { Calendar } from 'lucide-react';

export const TIME_RANGES = ['This Week', 'This Month', 'Last Month', 'This Year', 'All Time'];

export default function DashboardControls({ timeRange, setTimeRange }) {
  return (
    <div className="glass-card mb-8 px-5 py-4 rounded-3xl flex items-center justify-between sm:justify-start gap-3 sm:gap-6 shadow-sm">
      <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-300 font-bold tracking-wide">
        <div className="p-2 bg-indigo-100 dark:bg-indigo-500/20 rounded-xl text-indigo-600 dark:text-indigo-400">
          <Calendar size={20} />
        </div>
        <span className="hidden sm:inline">Dashboard View</span>
      </div>
      
      <div className="relative flex-1 sm:max-w-xs">
        <select 
          value={timeRange} 
          onChange={(e) => setTimeRange(e.target.value)}
          className="w-full pl-4 pr-10 py-2.5 appearance-none bg-slate-50/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700/50 rounded-2xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm font-bold outline-none text-slate-800 dark:text-white cursor-pointer backdrop-blur-sm transition-all"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='%23818cf8' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 1rem center" }}
        >
          {TIME_RANGES.map(range => (
            <option key={range} value={range}>{range}</option>
          ))}
        </select>
      </div>
    </div>
  );
}
