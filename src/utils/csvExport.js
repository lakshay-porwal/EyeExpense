export function exportToCSV(expenses) {
  if (!expenses || expenses.length === 0) return;

  const headers = ['ID', 'Date', 'Category', 'Amount', 'Note'];
  const rows = expenses.map(e => [
    e.id, 
    e.date, 
    e.category, 
    e.amount, 
    // Escape quotes in note to prevent CSV breaking
    `"${(e.note || '').replace(/"/g, '""')}"`
  ]);

  const csvContent = 
    "data:text/csv;charset=utf-8," + 
    headers.join(',') + '\n' + 
    rows.map(row => row.join(',')).join('\n');
  
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", "expenses.csv");
  document.body.appendChild(link);
  
  link.click();
  document.body.removeChild(link);
}
