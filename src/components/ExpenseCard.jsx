import React, { useState } from 'react';
import { CATEGORIES } from './ExpenseForm';
import { Trash2, Edit } from 'lucide-react';

export default function ExpenseCard({ expense, deleteExpense, editExpense, currency }) {
  const categoryData = CATEGORIES.find(c => c.id === expense.category) || CATEGORIES[4];
  const Icon = categoryData.icon;

  const formattedDate = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }).format(new Date(expense.date));

  return (
    <div className="bg-white/40 dark:bg-slate-800/40 backdrop-blur-md p-4 rounded-2xl border border-slate-200/50 dark:border-slate-700/50 shadow-sm hover:shadow-lg hover:bg-white/60 dark:hover:bg-slate-800/60 transition-all duration-300 group flex items-center justify-between hover:-translate-y-1">
      <div className="flex items-center gap-4 hidden-overflow">
        <div className={`p-3 rounded-xl ${categoryData.bg} ${categoryData.color}`}>
          <Icon size={24} />
        </div>
        <div>
          <h3 className="font-bold text-slate-800 dark:text-white capitalize truncate max-w-[200px]" title={expense.note}>
            {expense.note}
          </h3>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mt-0.5">
            {categoryData.id} • {formattedDate}
          </p>
        </div>
      </div>
      
      <div className="flex items-center gap-3 sm:gap-6">
        <div className="text-right">
          <p className="font-bold text-slate-800 dark:text-white text-lg">
            {currency}{expense.amount.toFixed(2)}
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-1 sm:gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
          <button 
            onClick={() => editExpense(expense.id)}
            className="p-2 text-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-lg transition-colors"
            title="Edit"
          >
            <Edit size={18} />
          </button>
          <button 
            onClick={() => deleteExpense(expense.id)}
            className="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/30 rounded-lg transition-colors"
            title="Delete"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
