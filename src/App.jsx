import React, { useEffect } from 'react';
import { Toaster, toast } from 'sonner';
import { useLocalStorage } from './hooks/useLocalStorage';
import Header from './components/Header';
import ExpenseSummary from './components/ExpenseSummary';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import Charts from './components/Charts';
import CurrencyModal from './components/CurrencyModal';
import DashboardControls from './components/DashboardControls';
import Sidebar from './components/Sidebar';
import SettingsView from './components/SettingsView';
import AIAssistantView from './components/AIAssistantView';
import { isSameWeek, isSameMonth, isSameYear, parseISO, subMonths } from 'date-fns';

export default function App() {
  const [expenses, setExpenses] = useLocalStorage('smart_expenses_v1', []);
  const [budgetLimit, setBudgetLimit] = useLocalStorage('smart_budget_v1', 0);
  const [isDarkMode, setIsDarkMode] = useLocalStorage('smart_theme_v1', false);
  const [currency, setCurrency] = useLocalStorage('smart_currency_v1', '');
  const [editingExpense, setEditingExpense] = React.useState(null);
  const [timeRange, setTimeRange] = useLocalStorage('smart_time_range_v1', 'This Month');
  const [currentView, setCurrentView] = useLocalStorage('smart_view_v1', 'Dashboard');

  const filteredExpenses = React.useMemo(() => {
    const today = new Date();
    return expenses.filter(exp => {
      if (timeRange === 'All Time') return true;
      
      const expDate = parseISO(exp.date);
      
      if (timeRange === 'This Week') return isSameWeek(expDate, today, { weekStartsOn: 1 });
      if (timeRange === 'This Month') return isSameMonth(expDate, today);
      if (timeRange === 'Last Month') return isSameMonth(expDate, subMonths(today, 1));
      if (timeRange === 'This Year') return isSameYear(expDate, today);
      
      return true;
    });
  }, [expenses, timeRange]);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const addExpense = (expense) => {
    if (editingExpense) {
      setExpenses(expenses.map(e => (e.id === editingExpense.id ? { ...expense, id: e.id } : e)));
      setEditingExpense(null);
      toast.success('Expense updated');
    } else {
      setExpenses([{ ...expense, id: Date.now().toString() }, ...expenses]);
    }
  };

  const deleteExpense = (id) => {
    const expense = expenses.find(e => e.id === id);
    if (!expense) return;
    
    setExpenses(expenses.filter(e => e.id !== id));
    toast('Expense deleted', {
      description: `Removed ${expense.category} expense of $${expense.amount.toFixed(2)}`,
      action: {
        label: 'Undo',
        onClick: () => {
          setExpenses(prev => {
            const copy = [...prev];
            // Naive undo: just push it back to the top
            return [expense, ...copy].sort((a,b) => new Date(b.date) - new Date(a.date));
          });
        }
      }
    });
  };

  const handleEditExpense = (id) => {
    const expense = expenses.find(e => e.id === id);
    if (expense) {
      setEditingExpense(expense);
      if (currentView !== 'Transactions') {
        setCurrentView('Transactions');
      }
      setTimeout(() => {
        document.querySelector('main')?.scrollTo({ top: 0, behavior: 'smooth' });
      }, 100);
    }
  };

  // Scroll to top automatically when navigating tabs
  useEffect(() => {
    document.querySelector('main')?.scrollTo({ top: 0, behavior: 'instant' });
  }, [currentView]);

  return (
    <div className={`flex h-[100dvh] w-full text-slate-800 dark:text-slate-100 bg-slate-50 dark:bg-slate-950 transition-colors duration-500 overflow-hidden ${isDarkMode ? 'dark' : ''}`}>
      
      <Toaster 
        theme={isDarkMode ? 'dark' : 'light'} 
        position="bottom-right"
        toastOptions={{
          style: { borderRadius: '16px', padding: '16px', background: isDarkMode ? '#1e293b' : '#ffffff', color: isDarkMode ? '#f8fafc' : '#0f172a' }
        }}
      />

      {/* Navigation */}
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
      
      {/* Main Content Area */}
      <main className="flex-1 relative h-full flex flex-col overflow-y-auto overflow-x-hidden w-full max-w-7xl mx-auto custom-scrollbar">
        
        {/* Animated Background Gradients */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-72 h-72 bg-purple-500/10 dark:bg-purple-500/20 rounded-full blur-3xl pointer-events-none animate-[pulse_4s_cubic-bezier(0.4,0,0.6,1)_infinite]"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-indigo-500/10 dark:bg-indigo-500/20 rounded-full blur-3xl pointer-events-none animate-[pulse_5s_cubic-bezier(0.4,0,0.6,1)_infinite]"></div>

        <div className="relative z-10 px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-28 md:pb-8 flex flex-col min-h-full">
          {/* Universal Header */}
          <Header title={currentView} />

          <div className="flex-1 w-full">
            
            {/* --- DASHBOARD VIEW --- */}
            {currentView === 'Dashboard' && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
                <DashboardControls timeRange={timeRange} setTimeRange={setTimeRange} />
                <ExpenseSummary 
                  expenses={filteredExpenses} 
                  budgetLimit={budgetLimit} 
                  setBudgetLimit={setBudgetLimit} 
                  currency={currency}
                  timeRange={timeRange}
                />
                {filteredExpenses.length > 0 && (
                  <Charts expenses={filteredExpenses} currency={currency} timeRange={timeRange} />
                )}
              </div>
            )}

            {/* --- TRANSACTIONS VIEW --- */}
            {currentView === 'Transactions' && (
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 sm:gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
                <div className="xl:col-span-1">
                  <ExpenseForm 
                    addExpense={addExpense} 
                    editingExpense={editingExpense} 
                    onCancelEdit={() => setEditingExpense(null)} 
                    currency={currency}
                  />
                </div>
                <div className="xl:col-span-2">
                  <ExpenseList 
                    expenses={expenses} // ALWAYS show all historical transactions in this main list
                    deleteExpense={deleteExpense} 
                    editExpense={handleEditExpense} 
                    currency={currency}
                  />
                </div>
              </div>
            )}

            {/* --- SETTINGS VIEW --- */}
            {currentView === 'Settings' && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
                <SettingsView 
                  isDarkMode={isDarkMode} 
                  setIsDarkMode={setIsDarkMode}
                  currency={currency} 
                  setCurrency={setCurrency}
                  budgetLimit={budgetLimit} 
                  setBudgetLimit={setBudgetLimit}
                  expenses={expenses}
                />
              </div>
            )}

            {/* --- AI ASSISTANT VIEW --- */}
            {currentView === 'Assistant' && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out h-full pb-8">
                <AIAssistantView 
                  expenses={expenses} 
                  currency={currency}
                />
              </div>
            )}

          </div>
        </div>
      </main>

      {/* Forced Currency Selection Modal On Load */}
      {!currency && (
        <div className="fixed inset-0 z-[100] overflow-y-auto">
          <CurrencyModal setCurrency={setCurrency} currentCurrency={currency} />
        </div>
      )}
    </div>
  );
}
