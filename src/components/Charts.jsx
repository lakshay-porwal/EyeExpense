import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip as RechartsTooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from 'recharts';
import { CATEGORIES } from './ExpenseForm';

const COLORS = {
  Food: '#f97316',
  Travel: '#3b82f6',
  Shopping: '#ec4899',
  Bills: '#ef4444',
  Other: '#64748b'
};

export default function Charts({ expenses, currency, timeRange }) {
  const categoryData = useMemo(() => {
    const totals = expenses.reduce((acc, exp) => {
      acc[exp.category] = (acc[exp.category] || 0) + parseFloat(exp.amount);
      return acc;
    }, {});
    
    return Object.keys(totals).map(category => ({
      name: category,
      value: totals[category]
    })).filter(entry => entry.value > 0);
  }, [expenses]);

  const trendData = useMemo(() => {
    const isDaily = ['This Week', 'This Month', 'Last Month'].includes(timeRange);
    
    const totalsByDateStr = expenses.reduce((acc, exp) => {
      acc[exp.date] = (acc[exp.date] || 0) + parseFloat(exp.amount);
      return acc;
    }, {});

    const sortedDates = Object.keys(totalsByDateStr).sort((a, b) => new Date(a) - new Date(b));

    if (isDaily) {
       return sortedDates.map(dateStr => {
         // Create local date to avoid timezone offset issues pushing it entirely back a day
         const [y, m, d] = dateStr.split('-');
         const dateObj = new Date(y, m - 1, d);
         return {
           label: dateObj.toLocaleString('default', { month: 'short', day: 'numeric' }),
           amount: totalsByDateStr[dateStr]
         }
       });
    } else {
       const monthlyTotals = {};
       sortedDates.forEach(dateStr => {
          const [y, m, d] = dateStr.split('-');
          const dateObj = new Date(y, m - 1, d);
          const key = dateObj.toLocaleString('default', { month: 'short', year: 'numeric' });
          monthlyTotals[key] = (monthlyTotals[key] || 0) + totalsByDateStr[dateStr];
       });
       return Object.keys(monthlyTotals).map(key => ({
          label: key,
          amount: monthlyTotals[key]
       }));
    }
  }, [expenses, timeRange]);

  if (expenses.length === 0) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8 mt-6">
      
      {/* Category Pie Chart */}
      <div className="glass-card rounded-3xl p-6 transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.2)]">
        <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b border-slate-100 dark:border-slate-700/50 pb-4 mb-4">
          Spending by Category
        </h3>
        {categoryData.length > 0 ? (
          <div className="h-64 sm:h-80 w-full relative">
             <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[entry.name] || COLORS.Other} />
                  ))}
                </Pie>
                <RechartsTooltip 
                  formatter={(value) => `${currency}${value.toFixed(2)}`}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                  itemStyle={{ color: '#1e293b', fontWeight: 'bold' }}
                />
                <Legend iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="h-64 flex items-center justify-center text-slate-400 font-medium">No categorical data</div>
        )}
      </div>

      {/* Monthly Bar Chart */}
      <div className="glass-card rounded-3xl p-6 transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.2)]">
        <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b border-slate-100 dark:border-slate-700/50 pb-4 mb-4">
          Spending Trend ({timeRange})
        </h3>
        {trendData.length > 0 ? (
          <div className="h-64 sm:h-80 w-full relative">
             <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={(val) => `${currency}${val}`} />
                <RechartsTooltip 
                  cursor={{ fill: 'rgba(99, 102, 241, 0.05)' }}
                  formatter={(value) => [`${currency}${value.toFixed(2)}`, 'Amount']}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                  itemStyle={{ color: '#1e293b', fontWeight: 'bold' }}
                />
                <Bar dataKey="amount" fill="#6366f1" radius={[6, 6, 6, 6]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="h-64 flex items-center justify-center text-slate-400 font-medium">No monthly data</div>
        )}
      </div>

    </div>
  );
}
