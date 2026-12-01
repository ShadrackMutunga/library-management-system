import { calculateFine } from './fine-calculator';

describe('calculateFine', () => {
  it('should return 0 if returned on time', () => {
    const dueDate = new Date('2023-10-10');
    const returnDate = new Date('2023-10-10');
    expect(calculateFine(dueDate, returnDate, 1.5)).toBe(0);
  });

  it('should return correct fine if returned late', () => {
    const dueDate = new Date('2023-10-10');
    const returnDate = new Date('2023-10-12'); // 2 days late
    expect(calculateFine(dueDate, returnDate, 1.5)).toBe(3.0);
  });
});