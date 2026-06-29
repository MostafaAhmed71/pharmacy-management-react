export const calculateBurden = (totalAmount: number): number => {
  if (totalAmount <= 500) {
    return totalAmount * 0.25;
  } else if (totalAmount <= 1200) {
    return ((totalAmount - 500) * 0.4) + (500 * 0.25);
  } else {
    return ((totalAmount - 1200) * 0.6) + (700 * 0.4) + (500 * 0.25);
  }
};