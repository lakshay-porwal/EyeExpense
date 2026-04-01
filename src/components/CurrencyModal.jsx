import React from 'react';
import { Globe } from 'lucide-react';

const CURRENCIES = [
  { code: 'USD', symbol: '$', name: 'US Dollar', country: 'United States' },
  { code: 'EUR', symbol: '€', name: 'Euro', country: 'European Union' },
  { code: 'GBP', symbol: '£', name: 'British Pound', country: 'United Kingdom' },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee', country: 'India' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen', country: 'Japan' },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', country: 'Australia' },
  { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar', country: 'Canada' },
  { code: 'BRL', symbol: 'R$', name: 'Brazilian Real', country: 'Brazil' },
];

export default function CurrencyModal({ setCurrency, currentCurrency }) {
  const isCancellable = !!currentCurrency;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-slate-900/40 dark:bg-slate-900/60 backdrop-blur-md"></div>
      
      {/* Modal */}
      <div className="relative glass-card w-full max-w-lg rounded-3xl p-6 sm:p-8 animate-in fade-in zoom-in duration-300">
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 rounded-full flex items-center justify-center mb-4">
            <Globe size={32} />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white">Select Your Currency</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-2 max-w-sm">
            Please choose the currency you would like to use for your expense tracking.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar">
          {CURRENCIES.map((currency) => (
            <button
              key={currency.code}
              onClick={() => setCurrency(currency.symbol)}
              className="flex items-center gap-3 p-3 sm:p-4 rounded-2xl border-2 border-transparent bg-slate-50/50 dark:bg-slate-900/50 hover:bg-white dark:hover:bg-slate-800 hover:border-indigo-400/50 transition-all text-left group"
            >
              <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-slate-800 flex items-center justify-center font-bold text-lg text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                {currency.symbol}
              </div>
              <div>
                <div className="font-bold text-slate-800 dark:text-white text-sm">{currency.code}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{currency.country}</div>
              </div>
            </button>
          ))}
        </div>

        {isCancellable && (
          <button 
            onClick={() => setCurrency(currentCurrency)} // basically triggers close if we handle it in parent
            className="w-full mt-6 py-3 font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-white transition-colors"
          >
            Cancel
          </button>
        )}
      </div>
    </div>
  );
}
