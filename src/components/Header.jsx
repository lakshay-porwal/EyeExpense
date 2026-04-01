import React from 'react';
import { Moon, Sun } from 'lucide-react';

export default function Header({ title }) {
  return (
    <header className="glass-card mb-8 p-4 sm:p-6 rounded-3xl flex items-center justify-between transition-all duration-300 shrink-0">
      <h2 className="text-xl md:text-3xl font-extrabold text-slate-800 dark:text-white capitalize flex items-center gap-3 tracking-tight">
        {title === 'Dashboard' ? 'Overview' : title}
      </h2>
      
      <div className="w-10 h-10 md:w-12 md:h-12 bg-indigo-100 dark:bg-slate-800 rounded-full border-2 border-white dark:border-slate-700 flex flex-col overflow-hidden items-center justify-end shadow-md flex-shrink-0 cursor-pointer hover:border-indigo-300 dark:hover:border-indigo-500 transition-all active:scale-95 group">
         <div className="w-3.5 h-3.5 md:w-4 md:h-4 rounded-full bg-indigo-300 dark:bg-slate-500 mb-0.5 group-hover:bg-indigo-400 dark:group-hover:bg-indigo-400 transition-colors" />
         <div className="w-6 h-3 md:w-8 md:h-4 rounded-t-full bg-indigo-300 dark:bg-slate-500 group-hover:bg-indigo-400 dark:group-hover:bg-indigo-400 transition-colors" />
      </div>
    </header>
  );
}
