import { usePage } from '@inertiajs/react';

export function formatMoney(value: string | number, symbol = '₹'): string {
    const amount = Number(value);

    if (Number.isNaN(amount)) {
        return `${symbol}0`;
    }

    return `${symbol}${amount.toLocaleString('en-IN', { maximumFractionDigits: amount % 1 === 0 ? 0 : 2 })}`;
}

export function useMoney(): (value: string | number) => string {
    const symbol = usePage().props.store.currency_symbol || '₹';

    return (value) => formatMoney(value, symbol);
}
