export const getMonthDifference = (date1: any, date2: any) => {
    const d1 = new Date(date1);
    const d2 = new Date(date2);
  
    const yearDiff = d2.getFullYear() - d1.getFullYear();
    const monthDiff = d2.getMonth() - d1.getMonth();
  
    return yearDiff * 12 + monthDiff;
  }