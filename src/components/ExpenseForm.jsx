import React, { useState } from 'react';
import { PlusCircle, Utensils, Plane, ShoppingBag, FileText, MoreHorizontal, Edit2 } from 'lucide-react';
import { toast } from 'sonner';

export const CATEGORIES = [
  { id: 'Food', icon: Utensils, color: 'text-orange-500', bg: 'bg-orange-100 dark:bg-orange-500/20' },
  { id: 'Travel', icon: Plane, color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-500/20' },
  { id: 'Shopping', icon: ShoppingBag, color: 'text-pink-500', bg: 'bg-pink-100 dark:bg-pink-500/20' },
  { id: 'Bills', icon: FileText, color: 'text-red-500', bg: 'bg-red-100 dark:bg-red-500/20' },
  { id: 'Other', icon: MoreHorizontal, color: 'text-gray-500', bg: 'bg-gray-100 dark:bg-gray-500/20' }
];

export default function ExpenseForm({ addExpense, editingExpense, onCancelEdit, currency }) {
  const [formData, setFormData] = useState({
    amount: '',
    category: 'Food',
    note: '',
    date: new Date().toISOString().split('T')[0]
  });

  React.useEffect(() => {
    if (editingExpense) {
      setFormData({
        amount: editingExpense.amount.toString(),
        category: editingExpense.category,
        note: editingExpense.note,
        date: editingExpense.date
      });
    } else {
      setFormData({
        amount: '',
        category: 'Food',
        note: '',
        date: new Date().toISOString().split('T')[0]
      });
    }
  }, [editingExpense]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.amount || isNaN(formData.amount) || parseFloat(formData.amount) <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }
    if (!formData.note.trim()) {
      toast.error('Please enter a note');
      return;
    }
    if (!formData.date) {
      toast.error('Please select a date');
      return;
    }

    addExpense({
      ...formData,
      amount: parseFloat(formData.amount)
    });

    setFormData({
      amount: '',
      category: 'Food',
      note: '',
      date: new Date().toISOString().split('T')[0]
    });
    
    if (!editingExpense) {
      toast.success('Expense added successfully!', {
        style: { background: '#10b981', color: '#fff', border: 'none' }
      });
    }
  };

  return (
    <div className="glass-card p-6 sm:p-8 rounded-3xl transition-all duration-300 h-fit sticky top-6 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.2)]">
      <div className="mb-6 flex items-center justify-between border-b border-slate-100 dark:border-slate-700/50 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 rounded-xl">
            {editingExpense ? <Edit2 size={22} /> : <PlusCircle size={22} />}
          </div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-white">
            {editingExpense ? 'Edit Expense' : 'Add New Expense'}
          </h2>
        </div>
        {editingExpense && (
          <button 
            onClick={onCancelEdit}
            className="text-sm font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-white p-2"
          >
            Cancel
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-slate-600 dark:text-slate-300 mb-2">Amount</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">{currency}</span>
            <input 
              type="number" 
              step="0.01"
              value={formData.amount}
              onChange={(e) => setFormData({...formData, amount: e.target.value})}
              className="w-full pl-10 pr-4 py-3 bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700/50 rounded-2xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-800 dark:text-white transition-all outline-none font-medium backdrop-blur-sm"
              placeholder="0.00"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-600 dark:text-slate-300 mb-3">Category</label>
          <div className="grid grid-cols-5 gap-3">
             {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setFormData({...formData, category: cat.id})}
                  className={`flex flex-col items-center justify-center p-3 sm:p-4 rounded-2xl border-2 transition-all ${
                    formData.category === cat.id 
                      ? 'border-indigo-500 bg-indigo-50/80 dark:bg-indigo-500/10 shadow-sm scale-105' 
                      : 'border-transparent bg-slate-50/50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-800 backdrop-blur-sm hover:-translate-y-1'
                  }`}
                  title={cat.id}
                >
                  <cat.icon size={22} className={cat.color} />
                  <span className="text-xs font-medium mt-1.5 hidden sm:block text-slate-500 dark:text-slate-400">
                    {cat.id}
                  </span>
                </button>
             ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-600 dark:text-slate-300 mb-2">Note</label>
          <input 
            type="text" 
            value={formData.note}
            onChange={(e) => setFormData({...formData, note: e.target.value})}
            className="w-full px-4 py-3 bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700/50 rounded-2xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-800 dark:text-white transition-all outline-none font-medium backdrop-blur-sm"
            placeholder="What was this for?"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-600 dark:text-slate-300 mb-2">Date</label>
          <input 
            type="date" 
            value={formData.date}
            onChange={(e) => setFormData({...formData, date: e.target.value})}
            className="w-full px-4 py-3 bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700/50 rounded-2xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-800 dark:text-white transition-all outline-none font-medium color-scheme-light dark:[color-scheme:dark] backdrop-blur-sm"
          />
        </div>

        <button 
          type="submit"
          className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl shadow-[0_8px_16px_-6px_rgba(79,70,229,0.5)] hover:shadow-[0_12px_20px_-6px_rgba(79,70,229,0.5)] transition-all active:scale-[0.98]"
        >
          {editingExpense ? 'Update Expense' : 'Add Expense'}
        </button>
      </form>
    </div>
  );
}
