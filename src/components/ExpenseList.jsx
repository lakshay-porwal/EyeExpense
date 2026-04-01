import React, { useState, useMemo } from 'react';
import { Search, Filter, SortDesc, SortAsc, Inbox } from 'lucide-react';
import ExpenseCard from './ExpenseCard';

export default function ExpenseList({ expenses, deleteExpense, editExpense, currency }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('date-desc'); // date-desc, date-asc, amount-desc, amount-asc
  const [filterCategory, setFilterCategory] = useState('All');

  const filteredAndSorted = useMemo(() => {
    return expenses
      .filter(exp => {
        const matchesSearch = exp.note.toLowerCase().includes(searchTerm.toLowerCase()) || 
                              exp.category.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = filterCategory === 'All' || exp.category === filterCategory;
        return matchesSearch && matchesCategory;
      })
      .sort((a, b) => {
        if (sortBy === 'date-desc') return new Date(b.date) - new Date(a.date);
        if (sortBy === 'date-asc') return new Date(a.date) - new Date(b.date);
        if (sortBy === 'amount-desc') return b.amount - a.amount;
        if (sortBy === 'amount-asc') return a.amount - b.amount;
        return 0;
      });
  }, [expenses, searchTerm, sortBy, filterCategory]);

  if (expenses.length === 0) {
    return (
      <div className="glass-card rounded-3xl p-12 text-center h-full flex flex-col items-center justify-center transition-all duration-300">
        <div className="w-24 h-24 bg-indigo-50/80 dark:bg-indigo-500/10 rounded-full flex items-center justify-center mb-6 animate-bounce">
          <Inbox size={48} className="text-indigo-400" />
        </div>
        <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">No expenses yet</h3>
        <p className="text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
          Start adding your expenses using the form to see your spending overview.
        </p>
      </div>
    );
  }

  return (
    <div className="glass-card rounded-3xl p-6 flex flex-col h-full transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.2)]">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h2 className="text-xl font-bold text-slate-800 dark:text-white">Recent Expenses</h2>
        
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          {/* Search */}
          <div className="relative w-full sm:w-64">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search note or category..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700/50 rounded-xl focus:ring-2 focus:ring-indigo-500/50 text-sm font-medium outline-none text-slate-800 dark:text-white backdrop-blur-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex gap-2">
            {/* Filter */}
            <select 
              className="px-4 py-2 pr-8 appearance-none bg-slate-50/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700/50 rounded-xl focus:ring-2 focus:ring-indigo-500/50 text-sm font-medium outline-none text-slate-800 dark:text-white cursor-pointer backdrop-blur-sm"
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 0.5rem center" }}
            >
              <option value="All">All Categories</option>
              <option value="Food">Food</option>
              <option value="Travel">Travel</option>
              <option value="Shopping">Shopping</option>
              <option value="Bills">Bills</option>
              <option value="Other">Other</option>
            </select>

            {/* Sort */}
            <select 
              className="px-4 py-2 pr-8 appearance-none bg-slate-50/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700/50 rounded-xl focus:ring-2 focus:ring-indigo-500/50 text-sm font-medium outline-none text-slate-800 dark:text-white cursor-pointer backdrop-blur-sm"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 0.5rem center" }}
            >
              <option value="date-desc">Latest Date</option>
              <option value="date-asc">Oldest Date</option>
              <option value="amount-desc">Highest Amount</option>
              <option value="amount-asc">Lowest Amount</option>
            </select>
          </div>
        </div>
      </div>

      {filteredAndSorted.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-slate-50/50 dark:bg-slate-900/50 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700">
          <p className="text-slate-500 font-medium">No expenses match your filters.</p>
        </div>
      ) : (
        <div className="space-y-3 overflow-y-auto pr-1 flex-1 min-h-[400px]">
          {filteredAndSorted.map(expense => (
            <ExpenseCard 
              key={expense.id} 
              expense={expense} 
              deleteExpense={deleteExpense} 
              editExpense={editExpense}
              currency={currency}
            />
          ))}
        </div>
      )}
    </div>
  );
}
