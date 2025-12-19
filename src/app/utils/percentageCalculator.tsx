export const percentageCalculator = (partialValue: number, totalValue: number) => {
    return (100 * partialValue) / totalValue;
}


export function calculatePercentageFromTotalAndPercentageValue(total: number, percentage: number) {
    return (total * percentage) / 100;
}
export function calculateRemainingPercentage(total: number, current: number) {
    if (current === 0) {
        return 100;
    } else if (current === total) {
        return 0;
    } else {
        return ((total - current) / total) * 100;
    }
}