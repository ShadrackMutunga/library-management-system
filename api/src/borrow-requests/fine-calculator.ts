export function calculateFine(dueDate: Date, returnDate: Date, ratePerDay: number): number {
  if (returnDate <= dueDate) {
    return 0;
  }
  
  const diffTime = Math.abs(returnDate.getTime() - dueDate.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  return diffDays * ratePerDay;
}