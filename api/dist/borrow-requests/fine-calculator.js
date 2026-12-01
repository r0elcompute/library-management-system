const MILLISECONDS_PER_DAY = 24 * 60 * 60 * 1000;
export function calculateFine(dueDate, returnDate, ratePerDay) {
    const overdueMilliseconds = returnDate.getTime() - dueDate.getTime();
    if (overdueMilliseconds <= 0 || ratePerDay <= 0) {
        return 0;
    }
    const overdueDays = Math.ceil(overdueMilliseconds / MILLISECONDS_PER_DAY);
    return overdueDays * ratePerDay;
}
//# sourceMappingURL=fine-calculator.js.map