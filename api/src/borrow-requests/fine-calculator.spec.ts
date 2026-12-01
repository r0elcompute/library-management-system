import { calculateFine } from './fine-calculator.js';

describe('calculateFine', () => {
  it('returns no fine when returned on or before the due date', () => {
    expect(calculateFine(new Date('2026-12-10T00:00:00.000Z'), new Date('2026-12-10T00:00:00.000Z'), 1.5)).toBe(0);
    expect(calculateFine(new Date('2026-12-10T00:00:00.000Z'), new Date('2026-12-09T12:00:00.000Z'), 1.5)).toBe(0);
  });

  it('charges each overdue day for a late return', () => {
    expect(calculateFine(new Date('2026-12-10T00:00:00.000Z'), new Date('2026-12-12T00:00:00.000Z'), 1.5)).toBe(3);
    expect(calculateFine(new Date('2026-12-10T00:00:00.000Z'), new Date('2026-12-10T01:00:00.000Z'), 1.5)).toBe(1.5);
  });
});