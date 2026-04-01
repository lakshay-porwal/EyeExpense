import React from 'react';
import { Moon, Sun, DollarSign, Download, Upload, AlertTriangle, Monitor, Globe } from 'lucide-react';
import { exportToCSV } from '../utils/csvExport';

export default function SettingsView({ 
  isDarkMode, setIsDarkMode, 
  currency, setCurrency, 
  budgetLimit, setBudgetLimit, 
  expenses 
}) {

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-8">
      
      {/* Visual & Preferences Section */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.2)]">
        <h3 className="font-extrabold text-xl text-slate-800 dark:text-white border-b border-slate-100 dark:border-slate-700/50 pb-4 mb-6 flex items-center gap-2">
          <Monitor className="text-indigo-500" />
          Appearance
        </h3>
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h4 className="font-bold text-slate-800 dark:text-white text-lg">Theme Preference</h4>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Switch between light and dark visual modes.</p>
          </div>
          
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="group relative w-20 h-10 flex items-center bg-slate-200 dark:bg-slate-700 rounded-full p-1 cursor-pointer transition-colors duration-300 focus:outline-none focus:ring-4 focus:ring-indigo-500/30"
            aria-label="Toggle Dark Mode"
          >
            <span 
              className={`absolute left-1 w-8 h-8 rounded-full bg-white shadow-md transform transition-transform duration-300 flex items-center justify-center ${isDarkMode ? 'translate-x-10' : 'translate-x-0'}`}
            >
              {isDarkMode ? <Moon size={18} className="text-indigo-600" /> : <Sun size={18} className="text-amber-500" />}
            </span>
          </button>
        </div>
      </div>

      {/* Localization Section */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.2)]">
        <h3 className="font-extrabold text-xl text-slate-800 dark:text-white border-b border-slate-100 dark:border-slate-700/50 pb-4 mb-6 flex items-center gap-2">
          <Globe className="text-indigo-500" />
          Localization
        </h3>
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h4 className="font-bold text-slate-800 dark:text-white text-lg">Active Currency</h4>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Change the currency symbol used across the dashboard.</p>
          </div>
          
          <button 
            onClick={() => setCurrency('')}
            className="px-6 py-3 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 dark:from-indigo-500/20 dark:to-purple-500/20 hover:from-indigo-500/20 hover:to-purple-500/20 border border-indigo-200 dark:border-indigo-500/30 rounded-xl font-bold flex items-center gap-3 text-indigo-600 dark:text-indigo-400 transition-all active:scale-95 shadow-sm"
          >
            <span className="w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-500/30 flex items-center justify-center text-lg">{currency}</span>
            Change Currency
          </button>
        </div>
      </div>

      {/* Financial Section */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.2)]">
        <h3 className="font-extrabold text-xl text-slate-800 dark:text-white border-b border-slate-100 dark:border-slate-700/50 pb-4 mb-6 flex items-center gap-2">
          <DollarSign className="text-indigo-500" />
          Financial Goals
        </h3>
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex-1">
            <h4 className="font-bold text-slate-800 dark:text-white text-lg">Monthly Budget Limit</h4>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Set a ceiling to receive visual warnings when your monthly spending exceeds this target.</p>
          </div>
          
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-slate-400">{currency}</span>
            <input 
              type="number"
              value={budgetLimit}
              onChange={(e) => setBudgetLimit(Number(e.target.value))}
              placeholder="0.00"
              className="w-48 pl-10 pr-4 py-3 bg-slate-50/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700/50 rounded-xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 text-lg font-bold text-slate-800 dark:text-white transition-all outline-none backdrop-blur-sm shadow-sm"
            />
          </div>
        </div>
      </div>

      {/* Data Management Section */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.2)]">
        <h3 className="font-extrabold text-xl text-slate-800 dark:text-white border-b border-slate-100 dark:border-slate-700/50 pb-4 mb-6 flex items-center gap-2">
          <Download className="text-indigo-500" />
          Data Export
        </h3>
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h4 className="font-bold text-slate-800 dark:text-white text-lg">Export to CSV</h4>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Download all your historical expenses for use in Excel or Google Sheets.</p>
          </div>
          
          <button 
            onClick={() => exportToCSV(expenses)}
            disabled={expenses.length === 0}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold flex items-center justify-center gap-3 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-indigo-500/20"
          >
            <Download size={20} />
            Export Data
          </button>
        </div>
      </div>

      <div className="text-center mt-12 mb-4 opacity-50 text-sm font-semibold flex items-center justify-center gap-2">
         <div className="w-6 h-6 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center text-white text-xs">$</div>
         EyeExpense v2.0
      </div>

    </div>
  );
}
