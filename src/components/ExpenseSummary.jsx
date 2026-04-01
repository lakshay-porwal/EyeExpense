import React, { useState } from 'react';
import { Wallet, AlertTriangle, Download, Check, Edit2 } from 'lucide-react';
import { exportToCSV } from '../utils/csvExport';

export default function ExpenseSummary({ expenses, budgetLimit, setBudgetLimit, currency, timeRange }) {
  const [isEditingBudget, setIsEditingBudget] = useState(false);
  const [tempLimit, setTempLimit] = useState(budgetLimit.toString());

  const totalExpense = expenses.reduce((sum, exp) => sum + parseFloat(exp.amount), 0);
  const isOverBudget = budgetLimit > 0 && totalExpense > budgetLimit;
  const progressPercentage = budgetLimit > 0 ? Math.min((totalExpense / budgetLimit) * 100, 100) : 0;

  const handleSaveBudget = () => {
    const parsed = parseFloat(tempLimit);
    if (!isNaN(parsed) && parsed >= 0) {
      setBudgetLimit(parsed);
    } else {
      setTempLimit(budgetLimit.toString());
    }
    setIsEditingBudget(false);
  };

  return (
    <div className="glass-card rounded-3xl p-6 sm:p-8 mb-8 transition-all duration-300 relative overflow-hidden group hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.2)]">
      {/* Decorative gradient blur */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-indigo-500/10 dark:bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="flex flex-col lg:flex-row gap-8 justify-between relative z-10">
        
        {/* Total Expense Display */}
        <div className="flex-1 transition-transform duration-300 group-hover:scale-[1.02]">
          <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400 mb-2">
            <Wallet size={24} className="text-indigo-500" />
            <span className="font-semibold text-sm tracking-wider">Total Spend ({timeRange})</span>
          </div>
          <p className="text-4xl sm:text-5xl font-bold text-slate-800 dark:text-white">
            {currency}{totalExpense.toFixed(2)}
          </p>

          {budgetLimit > 0 && timeRange === 'This Month' && (
            <div className="mt-6">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-500 dark:text-slate-400 font-medium">Budget Progress</span>
                <span className={`font-semibold ${isOverBudget ? 'text-rose-500' : 'text-slate-700 dark:text-slate-300'}`}>
                  {progressPercentage.toFixed(0)}%
                </span>
              </div>
              <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ${isOverBudget ? 'bg-rose-500' : 'bg-emerald-500'}`}
                  style={{ width: `${progressPercentage}%` }}
                ></div>
              </div>
            </div>
          )}
        </div>

        <div className="hidden lg:block w-px bg-slate-200 dark:bg-slate-700"></div>

        {/* Budget Limit & Export Controls */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3 border-b border-slate-100 dark:border-slate-700 pb-3">
              <span className="text-slate-600 dark:text-slate-300 font-medium tracking-wide">Monthly Budget</span>
              {isEditingBudget ? (
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold">{currency}</span>
                    <input 
                      type="number" 
                      className="w-28 pl-7 pr-3 py-1.5 border-2 border-indigo-400 rounded-xl bg-slate-50 dark:bg-slate-900 dark:text-white outline-none font-semibold text-sm"
                      value={tempLimit}
                      onChange={(e) => setTempLimit(e.target.value)}
                      autoFocus
                      onKeyDown={(e) => e.key === 'Enter' && handleSaveBudget()}
                    />
                  </div>
                  <button onClick={handleSaveBudget} className="p-2 bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300 rounded-xl hover:bg-indigo-200 dark:hover:bg-indigo-800 transition-colors">
                    <Check size={18} />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <span className="text-xl font-bold text-slate-800 dark:text-white">
                    {budgetLimit > 0 ? `${currency}${budgetLimit.toFixed(2)}` : 'Not Set'}
                  </span>
                  <button onClick={() => setIsEditingBudget(true)} className="p-1.5 text-slate-400 hover:text-indigo-500 transition-colors bg-slate-50 dark:bg-slate-700 rounded-lg">
                    <Edit2 size={16} />
                  </button>
                </div>
              )}
            </div>

            {isOverBudget && timeRange === 'This Month' && (
              <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-900/20 p-3 rounded-2xl animate-pulse">
                <AlertTriangle size={20} className="shrink-0" />
                <span className="text-sm font-semibold tracking-wide">Warning: Budget exceeded by {currency}{(totalExpense - budgetLimit).toFixed(2)}</span>
              </div>
            )}
          </div>

          <button 
            onClick={() => exportToCSV(expenses)}
            disabled={expenses.length === 0}
            className="mt-6 lg:mt-0 w-full flex items-center justify-center gap-2 py-3 px-4 bg-slate-100 dark:bg-slate-700/50 hover:bg-indigo-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 font-semibold rounded-2xl transition-all disabled:opacity-50 disabled:hover:bg-transparent"
          >
            <Download size={18} />
            Export Data as CSV
          </button>
        </div>
      </div>
    </div>
  );
}
