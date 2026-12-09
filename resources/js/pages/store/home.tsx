import { Link, router, usePage } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Seo } from '@/components/store/seo';
import { useMoney } from '@/components/store/money';
import type { ProductCard as Card } from '@/types/commerce';

type Banner = {
    title: string;
    subtitle: string | null;
    image: string | null;
    link: string | null;
    button_text: string | null;
};
type MenuSection = { name: string; slug: string; products: Card[] };

const ribbon = ['Seeded boule', 'Butter croissant', 'Black Forest', 'Cinnamon roll', 'Courtyard chai', 'Macaron box', 'Morning baguette', 'Celebration chocolate'];
const tables = Array.from({ length: 24 }, (_, index) => index + 1);

export default function Home({ banners, menu }: { banners: Banner[]; menu: MenuSection[] }) {
    const { store, table } = usePage().props;

    return (
        <div>
            <Seo title={store.seo.title} description={store.seo.description} path="/" />
            <Hero slides={banners} table={table} />
            <Ribbon />
            {table && (
                <div className="bg-[#163028] px-4 py-3 text-center text-sm text-[#f3efe6]">
                    You are at <span className="font-medium text-[#d4b56a]">table {table}</span>. Add from the menu, then open the order on the side and send it to the kitchen.
                </div>
            )}

            <nav className="sticky top-[4.75rem] z-30 border-b border-[#ddd4c6] bg-[#f3efe6]/95 backdrop-blur lg:top-[7.15rem]">
                <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3 md:px-6">
                    {menu.map((section) => (
                        <a key={section.slug} href={`#${section.slug}`} className="shrink-0 rounded-full border border-[#ddd4c6] bg-[#fbf8f2] px-4 py-1.5 text-sm hover:border-[#163028] hover:bg-white">
                            {section.name}
                        </a>
                    ))}
                    <a href="#tables" className="shrink-0 rounded-full border border-[#d4b56a] px-4 py-1.5 text-sm text-[#163028] hover:bg-[#d4b56a]">Tables</a>
                </div>
            </nav>

            <div id="menu">
                {menu.map((section) => (
                    <section key={section.slug} id={section.slug} className="scroll-mt-36 border-b border-[#ddd4c6]">
                        <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
                            <div className="mb-5 flex items-end justify-between gap-4">
                                <div>
                                    <p className="text-[11px] font-semibold tracking-[0.2em] text-[#9a4e5c] uppercase">From the kitchen</p>
                                    <h2 className="mt-1 font-display text-4xl italic md:text-5xl">{section.name}</h2>
                                </div>
                                <p className="text-sm text-[#5c675f]">{section.products.length} on the menu</p>
                            </div>
                            <div className="divide-y divide-[#ddd4c6] overflow-hidden rounded-[1.6rem] bg-[#fbf8f2] ring-1 ring-[#ddd4c6]">
                                {section.products.map((product) => (
                                    <MenuRow key={product.id} product={product} />
                                ))}
                            </div>
                        </div>
                    </section>
                ))}
            </div>

            <section id="tables" className="scroll-mt-36 mx-auto max-w-7xl px-4 py-14 md:px-6">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#9a4e5c] uppercase">On the table</p>
                <h2 className="mt-1 font-display text-4xl italic md:text-5xl">Scan the card at your seat</h2>
                <p className="mt-3 max-w-xl text-sm leading-6 text-[#5c675f]">
                    Each courtyard table has a QR. Scanning it opens this menu for that table. Here you can open a table the same way, then order from your seat.
                </p>
                <div className="mt-8 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
                    {tables.map((number) => (
                        <Link key={number} href={`/t/${number}`} className={`rounded-[1.2rem] border bg-[#fbf8f2] p-3 text-center hover:-translate-y-0.5 hover:border-[#163028] ${table === number ? 'border-[#163028] ring-2 ring-[#d4b56a]' : 'border-[#ddd4c6]'}`}>
                            <span className="mx-auto grid size-16 place-items-center rounded-xl bg-[#163028] text-[#d4b56a]">
                                <QrMark />
                            </span>
                            <span className="mt-2 block font-display text-lg italic">Table {number}</span>
                            <span className="block text-[11px] tracking-[0.14em] text-[#5c675f] uppercase">{table === number ? 'You are here' : 'Open'}</span>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    );
}

function MenuRow({ product }: { product: Card }) {
    const money = useMoney();
    const [adding, setAdding] = useState(false);
    const price = Number(product.price);
    const compare = Number(product.compare_price || 0);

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
        <article className="flex items-center gap-3 p-3 sm:gap-4 sm:p-4">
            <Link href={`/product/${product.slug}`} className="size-16 shrink-0 overflow-hidden rounded-2xl bg-[#ebe4d6] sm:size-20">
                {product.image && <img src={product.image} alt="" className="h-full w-full object-cover" />}
            </Link>
            <div className="min-w-0 flex-1">
                <Link href={`/product/${product.slug}`} className="font-display text-xl leading-6 italic hover:underline">{product.name}</Link>
                {product.short_description && <p className="mt-1 line-clamp-2 text-sm leading-5 text-[#5c675f]">{product.short_description}</p>}
                <p className="mt-1 text-sm font-medium">
                    {money(product.price)}
                    {compare > price && <span className="ml-2 text-[#6a746c] line-through">{money(product.compare_price || 0)}</span>}
                </p>
            </div>
            <button
                type="button"
                disabled={!product.in_stock || adding}
                onClick={add}
                className="h-10 shrink-0 rounded-full bg-[#163028] px-4 text-sm text-[#f3efe6] hover:bg-[#10241c] active:scale-[0.98] disabled:opacity-40"
            >
                {adding ? 'Adding' : product.in_stock ? 'Add' : 'Sold out'}
            </button>
        </article>
    );
}

function QrMark() {
    return (
        <svg viewBox="0 0 48 48" className="size-10" aria-hidden="true">
            <rect x="4" y="4" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" />
            <rect x="8" y="8" width="6" height="6" fill="currentColor" />
            <rect x="30" y="4" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" />
            <rect x="34" y="8" width="6" height="6" fill="currentColor" />
            <rect x="4" y="30" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" />
            <rect x="8" y="34" width="6" height="6" fill="currentColor" />
            <rect x="24" y="24" width="4" height="4" fill="currentColor" />
            <rect x="30" y="24" width="4" height="4" fill="currentColor" />
            <rect x="36" y="30" width="4" height="4" fill="currentColor" />
            <rect x="30" y="36" width="8" height="4" fill="currentColor" />
            <rect x="40" y="36" width="4" height="8" fill="currentColor" />
        </svg>
    );
}

function Ribbon() {
    const loop = [...ribbon, ...ribbon];

    return (
        <div className="overflow-hidden border-y border-[#ddd4c6] bg-[#fbf8f2] py-3">
            <div className="bake-marquee-track gap-8">
                {loop.map((item, index) => (
                    <span key={item + index} className="font-display text-lg text-[#163028] italic">{item}<span className="mx-8 text-[#d4b56a]">✦</span></span>
                ))}
            </div>
        </div>
    );
}

function Hero({ slides, table }: { slides: Banner[]; table: number | null }) {
    const [index, setIndex] = useState(0);
    const [paused, setPaused] = useState(false);
    const count = slides.length;
    const slide = slides[index] ?? slides[0];

    useEffect(() => {
        if (count < 2 || paused) {
            return;
        }

        const timer = window.setInterval(() => setIndex((current) => (current + 1) % count), 7000);

        return () => window.clearInterval(timer);
    }, [count, paused]);

    if (!slide) {
        return null;
    }

    return (
        <section className="px-4 pt-6 md:px-6" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-12">
                <div className="courtyard-frame flex min-h-[420px] flex-col justify-between rounded-[1.8rem] bg-[#163028] p-7 text-[#f3efe6] md:col-span-5 md:p-10">
                    <div>
                        <p className="text-[11px] tracking-[0.28em] text-[#d4b56a] uppercase">{table ? `Table ${table} · Viman Nagar` : 'Viman Nagar · Open courtyard'}</p>
                        <h1 className="mt-5 font-display text-5xl leading-[0.95] italic md:text-6xl">{table ? 'Order from your table.' : slide.title}</h1>
                        <p className="mt-5 max-w-md text-sm leading-6 text-[#f3efe6]/85 md:text-base">
                            {table
                                ? 'The menu is split by what the kitchen is making. Add a few things, then send the order. We bring it out.'
                                : 'There is a QR on every table. Scan it, and this menu opens for your seat.'}
                        </p>
                        <a href={table ? '#menu' : '#tables'} className="mt-7 inline-flex rounded-full bg-[#f3efe6] px-5 py-3 text-sm font-medium text-[#163028] hover:bg-white">
                            {table ? 'See the menu' : 'Find your table'}
                        </a>
                    </div>
                    <dl className="mt-10 grid grid-cols-3 gap-3 border-t border-[#d4b56a]/30 pt-5 text-xs">
                        <div>
                            <dt className="text-[#d4b56a]">Bread</dt>
                            <dd className="mt-1">from 7:30</dd>
                        </div>
                        <div>
                            <dt className="text-[#d4b56a]">Lights</dt>
                            <dd className="mt-1">from 18:30</dd>
                        </div>
                        <div>
                            <dt className="text-[#d4b56a]">Closed</dt>
                            <dd className="mt-1">Monday</dd>
                        </div>
                    </dl>
                </div>
                <div className="courtyard-arch relative min-h-[320px] overflow-hidden bg-[#10241c] md:col-span-7 md:min-h-[460px]">
                    {slides.map((item, itemIndex) => (
                        <img
                            key={item.title + itemIndex}
                            src={item.image || ''}
                            alt=""
                            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${item.image && itemIndex === index ? 'opacity-100' : 'opacity-0'}`}
                        />
                    ))}
                    {count > 1 && (
                        <>
                            <button type="button" aria-label="Previous slide" className="absolute top-1/2 left-3 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-[#fbf8f2]/90 text-[#1c2822] hover:bg-white" onClick={() => setIndex((current) => (current - 1 + count) % count)}>
                                <ChevronLeft className="size-5" />
                            </button>
                            <button type="button" aria-label="Next slide" className="absolute top-1/2 right-3 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-[#fbf8f2]/90 text-[#1c2822] hover:bg-white" onClick={() => setIndex((current) => (current + 1) % count)}>
                                <ChevronRight className="size-5" />
                            </button>
                        </>
                    )}
                </div>
            </div>
        </section>
    );
}
