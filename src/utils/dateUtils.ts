export const getDaysInMonth = (date: Date = new Date()) => {
  const year = date.getFullYear();
  const month = date.getMonth();
  const days = [];
  
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  
  for (let i = 1; i <= daysInMonth; i++) {
    const currentDate = new Date(year, month, i);
    days.push(currentDate.toISOString().split('T')[0]);
  }
  
  return days;
};