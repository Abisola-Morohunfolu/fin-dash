export const formatAmount = (amount: number, currency: string) =>
    new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency,
    }).format(amount);

export const formatChangeValue = (value: number) => {
    if (value === 0) return '0%';

    return `${value > 0 ? '+' : ''}${value}%`;
}