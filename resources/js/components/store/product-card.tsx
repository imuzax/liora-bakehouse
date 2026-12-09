import { Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { useMoney } from '@/components/store/money';
import type { ProductCard as ProductCardData } from '@/types/commerce';

export function Stars({ value }: { value: number }) {
    return (
        <span className="text-[12px] tracking-tight text-[#9a4e5c]" aria-label={`${value} stars`}>
            {'★★★★★'.slice(0, Math.round(value))}
            <span className="text-[#ddd4c6]">{'★★★★★'.slice(Math.round(value))}</span>
        </span>
    );
}

export function ProductCard({ product }: { product: ProductCardData }) {
    const money = useMoney();
    const [adding, setAdding] = useState(false);
    const price = Number(product.price);
    const compare = Number(product.compare_price || 0);
    const onSale = compare > price;

    const add = () => {
        setAdding(true);
        router.post('/cart', {
            product_id: product.id,
            quantity: 1,
            ...(product.default_variant_id ? { variant_id: product.default_variant_id } : {}),
        }, {
            preserveScroll: true,
            onFinish: () => setAdding(false),
        });
    };

    return (
        <article className="relative flex h-full flex-col rounded-[1.4rem] bg-[#fbf8f2] p-2 text-[#1c2822] shadow-[0_12px_30px_-24px_rgba(22,48,40,0.55)]">
            <Link href={`/product/${product.slug}`} className="relative block overflow-hidden rounded-[1.1rem] bg-[#ebe4d6]">
                <span className="block aspect-square">
                    {product.image ? (
                        <img src={product.image} alt={product.image_alt} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-700 hover:scale-[1.04]" />
                    ) : (
                        <span className="grid h-full place-items-center px-3 text-center font-display text-2xl italic text-[#1c2822]">{product.name}</span>
                    )}
                </span>
            </Link>
            {onSale && (
                <span className="pointer-events-none absolute top-4 left-4 rounded-full bg-[#d4b56a] px-2 py-1 text-[10px] font-semibold tracking-wide text-[#1c2822] uppercase">Today</span>
            )}
            <div className="flex flex-1 flex-col px-2 pt-3 pb-1">
                <Link href={`/product/${product.slug}`} className="line-clamp-2 min-h-10 font-display text-lg leading-6 text-[#1c2822]">{product.name}</Link>
                {product.short_description ? (
                    <p className="mt-1 line-clamp-2 min-h-10 text-xs leading-5 text-[#5c675f]">{product.short_description}</p>
                ) : (
                    <p className="min-h-10" />
                )}
                <div className="mt-2 flex items-center justify-between gap-2 text-sm text-[#1c2822]">
                    <p>
                        <span className="font-semibold">{money(product.price)}</span>
                        {onSale && <span className="ml-2 text-[#6a746c] line-through">{money(product.compare_price || 0)}</span>}
                    </p>
                    <p className="min-h-4 shrink-0 text-xs font-medium text-[#9a4e5c]">
                        {product.reviews_count > 0 && product.rating !== null ? `${product.rating}★` : ''}
                    </p>
                </div>
                <button
                    type="button"
                    disabled={!product.in_stock || adding}
                    onClick={add}
                    className="mt-3 w-full rounded-full bg-[#163028] py-2.5 text-sm text-[#f3efe6] hover:bg-[#10241c] active:scale-[0.98] disabled:opacity-40"
                >
                    {adding ? 'Adding…' : product.in_stock ? 'Add' : 'Sold out'}
                </button>
            </div>
        </article>
    );
}

export function Pagination({ current, last }: { current: number; last: number }) {
    const { url } = usePage();

    if (last <= 1) {
        return null;
    }

    const href = (page: number) => {
        const [path, query = ''] = url.split('?');
        const params = new URLSearchParams(query);
        params.set('page', String(page));

        return `${path}?${params.toString()}`;
    };

    return (
        <nav className="mt-12 flex items-center justify-center gap-3 text-sm">
            {current > 1 && <Link href={href(current - 1)} className="rounded-full border border-[#ddd4c6] bg-white px-4 py-2">Previous</Link>}
            <span>{current} / {last}</span>
            {current < last && <Link href={href(current + 1)} className="rounded-full border border-[#ddd4c6] bg-white px-4 py-2">Next</Link>}
        </nav>
    );
}
