import { Link, useForm, usePage } from '@inertiajs/react';
import { useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react';
import { useMoney } from '@/components/store/money';
import { ProductCard, Stars } from '@/components/store/product-card';
import { Seo } from '@/components/store/seo';
import type { ProductCard as Card, VariantOption } from '@/types/commerce';

type Review = { name: string; rating: number; title: string | null; body: string; date: string | null };
type Shot = { url: string | null; alt: string };
type Product = {
    id: number;
    name: string;
    slug: string;
    sku: string | null;
    short_description: string | null;
    description: string;
    price: string;
    compare_price: string | null;
    stock: number;
    track_stock: boolean;
    in_stock: boolean;
    is_returnable: boolean;
    return_note: string;
    brand: { name: string; slug: string } | null;
    category: { name: string; slug: string } | null;
    department: { name: string; slug: string } | null;
    images: Shot[];
    video: { title: string; caption: string | null; embed_url: string } | null;
    variants: VariantOption[];
    rating: number | null;
    reviews_count: number;
    reviews: Review[];
    meta_title: string | null;
    meta_description: string | null;
    meta_keywords: string | null;
};

export default function ProductShow({ product, alsoLike, similar }: { product: Product; alsoLike: Card[]; similar: Card[]; shippingFlat: string }) {
    const { store, auth, bag } = usePage().props;
    const money = useMoney();
    const [image, setImage] = useState(0);
    const [open, setOpen] = useState(false);
    const [variantId, setVariantId] = useState<number | null>(listedVariant(product));
    const variant = product.variants.find((item) => item.id === variantId) ?? null;
    const price = variant?.price || product.price;
    const compare = variant?.compare_price || product.compare_price;
    const stock = variant ? variant.stock : product.stock;
    const available = !product.track_stock || stock > 0;
    const off = compare && Number(compare) > Number(price) ? Math.round((1 - Number(price) / Number(compare)) * 100) : null;
    const sizes = useMemo(() => [...new Set(product.variants.map((item) => item.size).filter(Boolean))], [product.variants]);
    const colors = useMemo(() => {
        const map = new Map<string, string | null>();
        product.variants.forEach((item) => {
            if (item.color) {
                map.set(item.color, item.color_hex);
            }
        });
        return [...map.entries()];
    }, [product.variants]);
    const cart = useForm({ product_id: product.id, variant_id: variantId, quantity: 1, buy_now: false });
    const review = useForm({
        name: auth.user?.name ?? '',
        email: auth.user?.email ?? '',
        rating: 5,
        title: '',
        body: '',
    });

    useEffect(() => {
        setImage(0);
        setOpen(false);
        setVariantId(listedVariant(product));
        cart.setData('product_id', product.id);
        cart.setData('quantity', 1);
    }, [product.id]);

    const origin = typeof window === 'undefined' ? '' : window.location.origin;
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        image: product.images.map((item) => item.url).filter(Boolean),
        description: product.meta_description || product.short_description || product.name,
        sku: variant?.sku || product.sku || undefined,
        brand: product.brand ? { '@type': 'Brand', name: product.brand.name } : undefined,
        aggregateRating: product.rating ? {
            '@type': 'AggregateRating',
            ratingValue: product.rating,
            reviewCount: product.reviews_count,
        } : undefined,
        offers: {
            '@type': 'Offer',
            priceCurrency: store.currency_code,
            price,
            availability: available ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
            url: `${origin}/product/${product.slug}`,
        },
    };
    const breadcrumb = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: 'Shop', item: `${origin}/products` },
            ...(product.category ? [{ '@type': 'ListItem', position: 3, name: product.category.name, item: `${origin}/products?category=${product.category.slug}` }] : []),
            { '@type': 'ListItem', position: product.category ? 4 : 3, name: product.name, item: `${origin}/product/${product.slug}` },
        ],
    };

    const place = (buyNow: boolean) => {
        cart.transform((data) => ({ ...data, product_id: product.id, variant_id: variantId, quantity: data.quantity, buy_now: buyNow }));
        cart.post('/cart', { preserveScroll: !buyNow });
    };

    const pickColor = (color: string) => {
        const match = product.variants.find((item) => item.color === color && (!variant?.size || item.size === variant.size))
            || product.variants.find((item) => item.color === color);
        if (match) {
            setVariantId(match.id);
        }
    };

    const pickSize = (size: string | null) => {
        const match = product.variants.find((item) => item.size === size && (!variant?.color || item.color === variant.color))
            || product.variants.find((item) => item.size === size);
        if (match) {
            setVariantId(match.id);
        }
    };

    return (
        <div className="mx-auto max-w-7xl px-4 py-8 pb-28 text-[#1c2822] md:px-6 md:py-12">
            <Seo
                title={product.meta_title || product.name}
                description={product.meta_description || product.short_description}
                keywords={product.meta_keywords}
                image={product.images[0]?.url}
                path={`/product/${product.slug}`}
                type="product"
                jsonLd={[jsonLd, breadcrumb]}
            />
            <p className="text-[13px] tracking-wide text-[#6a746c]">
                <Link href="/" className="hover:text-[#1c2822]">Home</Link>
                <span> / </span>
                <Link href="/products" className="hover:text-[#1c2822]">Shop</Link>
                {product.department && product.department.slug !== product.category?.slug && (
                    <>
                        <span> / </span>
                        <Link href={`/products?category=${product.department.slug}`} className="hover:text-[#1c2822]">{product.department.name}</Link>
                    </>
                )}
                {product.category && (
                    <>
                        <span> / </span>
                        <Link href={`/products?category=${product.category.slug}`} className="hover:text-[#1c2822]">{product.category.name}</Link>
                    </>
                )}
            </p>

            <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(340px,0.92fr)] lg:gap-10">
                <Gallery
                    images={product.images}
                    name={product.name}
                    index={image}
                    setIndex={setImage}
                    open={open}
                    setOpen={setOpen}
                />

                <div className="rounded-[1.75rem] bg-white p-6 shadow-sm md:p-8">
                    <div className="flex flex-wrap items-center gap-3">
                        {product.brand && <p className="text-[11px] font-semibold tracking-[0.2em] text-[#9a4e5c] uppercase">{product.brand.name}</p>}
                        {off !== null && <span className="rounded-full bg-[#163028] px-2.5 py-1 text-[11px] text-white">{off}% off</span>}
                    </div>
                    <h1 className="mt-3 font-display text-[2.6rem] leading-[1.02] md:text-5xl">{product.name}</h1>
                    <div className="mt-5 flex flex-wrap items-end justify-between gap-3 border-b border-[#e4dccf] pb-5">
                        <p className="flex items-baseline gap-3">
                            <span className="font-display text-4xl">{money(price)}</span>
                            {off !== null && <span className="text-base text-[#6a746c] line-through">{money(compare || 0)}</span>}
                        </p>
                        <a href="#reviews" className="text-sm text-[#1c2822]">
                            {product.rating !== null ? (
                                <span className="inline-flex items-center gap-2">
                                    <Stars value={product.rating} />
                                    <span>{product.rating} · {product.reviews_count} {product.reviews_count === 1 ? 'review' : 'reviews'}</span>
                                </span>
                            ) : (
                                <span className="text-[#6a746c]">No reviews yet</span>
                            )}
                        </a>
                    </div>
                    {product.short_description && <p className="mt-5 max-w-md text-[15px] leading-7 text-[#3c342e]">{product.short_description}</p>}

                    {colors.length > 0 && (
                        <div className="mt-6">
                            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#6a746c] uppercase">Colour {variant?.color ? <span className="tracking-normal text-[#1c2822] normal-case">· {variant.color}</span> : null}</p>
                            <div className="mt-2 flex flex-wrap gap-2">
                                {colors.map(([color, hex]) => (
                                    <button
                                        key={color}
                                        type="button"
                                        aria-label={color}
                                        aria-pressed={variant?.color === color}
                                        onClick={() => pickColor(color)}
                                        className={`size-9 rounded-full border-2 ${variant?.color === color ? 'border-[#1c2822]' : 'border-white'} shadow-[0_0_0_1px_#ddd4c6]`}
                                        style={{ background: hex || '#d1d5db' }}
                                    />
                                ))}
                            </div>
                        </div>
                    )}
                    {sizes.length > 0 && (
                        <div className="mt-5">
                            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#6a746c] uppercase">Size {variant?.size ? <span className="tracking-normal text-[#1c2822] normal-case">· {variant.size}</span> : null}</p>
                            <div className="mt-2 flex flex-wrap gap-2">
                                {sizes.map((size) => (
                                    <button
                                        key={size}
                                        type="button"
                                        aria-pressed={variant?.size === size}
                                        onClick={() => pickSize(size)}
                                        className={`h-11 min-w-[4.5rem] rounded-full border px-5 text-sm transition ${variant?.size === size ? 'border-[#163028] bg-[#163028] text-white' : 'border-[#ddd4c6] bg-white text-[#1c2822] hover:border-[#163028]'}`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    <p className="mt-6 text-sm text-[#3c342e]">{available ? (product.track_stock && stock <= 5 ? `Only ${stock} left` : 'In stock. Baked for today.') : 'Out of stock'}</p>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                        <div className="flex h-12 items-center rounded-full border border-[#ddd4c6] bg-[#f3efe6]">
                            <button type="button" className="grid size-12 place-items-center text-lg hover:bg-white" onClick={() => cart.setData('quantity', Math.max(1, cart.data.quantity - 1))} aria-label="Decrease quantity">−</button>
                            <span className="w-8 text-center text-sm">{cart.data.quantity}</span>
                            <button type="button" className="grid size-12 place-items-center text-lg hover:bg-white" onClick={() => cart.setData('quantity', Math.min(available && product.track_stock ? stock : 20, cart.data.quantity + 1))} aria-label="Increase quantity">+</button>
                        </div>
                    </div>
                    <div className="mt-4">
                        <button type="button" disabled={!available || cart.processing} onClick={() => place(false)} className="press h-[3.25rem] w-full rounded-full bg-[#163028] text-sm font-medium text-white shadow-sm hover:bg-[#10241c] disabled:opacity-40">
                            {cart.processing ? 'Adding…' : 'Add to this table'}
                        </button>
                    </div>
                    <ul className="mt-6 grid grid-cols-3 divide-x divide-[#e4dccf] border-t border-[#e4dccf] pt-5 text-center">
                        <li>
                            <p className="text-[10px] font-semibold tracking-[0.16em] text-[#9a4e5c] uppercase">Kitchen</p>
                            <p className="mt-1 text-xs text-[#3c342e]">Made to order</p>
                        </li>
                        <li>
                            <p className="text-[10px] font-semibold tracking-[0.16em] text-[#9a4e5c] uppercase">Service</p>
                            <p className="mt-1 text-xs text-[#3c342e]">Brought to you</p>
                        </li>
                        <li>
                            <p className="text-[10px] font-semibold tracking-[0.16em] text-[#9a4e5c] uppercase">Pay</p>
                            <p className="mt-1 text-xs text-[#3c342e]">At the table</p>
                        </li>
                    </ul>
                </div>
            </div>

            {product.video && (
                <section className="mt-16 scroll-mt-24">
                    <BlockTitle kicker="Video" title="See it in the room" />
                    <div className="mt-6 overflow-hidden rounded-[1.75rem] bg-white p-3 shadow-sm md:p-4">
                        <div className="aspect-video overflow-hidden rounded-2xl bg-[#163028]">
                            <iframe
                                src={product.video.embed_url}
                                title={product.video.title}
                                className="h-full w-full"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            />
                        </div>
                        <div className="px-2 pt-4 pb-1">
                            <p className="font-medium">{product.video.title}</p>
                            {product.video.caption && <p className="mt-1 max-w-2xl text-sm leading-6 text-[#5c534c]">{product.video.caption}</p>}
                        </div>
                    </div>
                </section>
            )}

            <section className="mt-16 grid items-start gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(280px,0.8fr)]">
                <article className="rounded-[1.75rem] bg-white p-6 shadow-sm md:p-8">
                    <BlockTitle kicker="From the oven" title="Details" />
                    {product.description ? (
                        <div className="prose mt-5 max-w-none text-[15px] leading-7 text-[#3c342e]" dangerouslySetInnerHTML={{ __html: product.description }} />
                    ) : (
                        <p className="mt-5 text-[15px] leading-7 text-[#3c342e]">{product.short_description}</p>
                    )}
                    <dl className="mt-8 divide-y divide-[#e4dccf] border-y border-[#e4dccf]">
                        <Fact label="Brand" value={product.brand?.name || 'Liora'} />
                        <Fact label="Category" value={product.category?.name || 'Courtyard'} />
                        <Fact label="SKU" value={variant?.sku || product.sku || '—'} />
                        <Fact label="Stock" value={available ? (product.track_stock ? `${stock} ready today` : 'Made to order') : 'Sold out'} />
                    </dl>
                </article>
                <aside id="returns" className={`scroll-mt-24 rounded-[1.75rem] border-l-4 bg-white p-6 shadow-sm md:p-8 ${product.is_returnable ? 'border-[#4f6b56]' : 'border-[#9a4e5c]'}`}>
                    <p className="text-[11px] font-semibold tracking-[0.2em] text-[#9a4e5c] uppercase">{product.is_returnable ? 'Returnable' : 'Non-returnable'}</p>
                    <h2 className="mt-2 font-display text-4xl leading-none">{product.is_returnable ? '7 days, sealed' : 'Final sale'}</h2>
                    <p className="mt-4 text-[15px] leading-7 text-[#3c342e]">{product.return_note}</p>
                    <p className="mt-4 text-sm leading-6 text-[#5c534c]">
                        Ordered from the table and brought out by the kitchen. Pay when it arrives.
                    </p>
                </aside>
            </section>

            <section id="reviews" className="mt-16 scroll-mt-24">
                <BlockTitle
                    kicker="From the counter"
                    title="Reviews"
                    extra={product.rating !== null ? (
                        <p className="flex items-center gap-2 text-sm">
                            <Stars value={product.rating} />
                            <span>{product.rating} from {product.reviews_count}</span>
                        </p>
                    ) : undefined}
                />
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                    {product.reviews.length === 0 && <p className="rounded-[1.75rem] bg-white px-6 py-8 text-sm text-[#5c534c] shadow-sm md:col-span-2">No reviews yet. If you have had it, tell us how it was.</p>}
                    {product.reviews.map((item) => (
                        <article key={item.name + item.body} className="flex flex-col rounded-[1.75rem] bg-white p-6 shadow-sm">
                            <p className="font-display text-6xl leading-none text-[#e7b089]">“</p>
                            {item.title && <h3 className="mt-1 font-medium">{item.title}</h3>}
                            <p className="mt-2 flex-1 text-[15px] leading-7 text-[#1c2822]">{item.body}</p>
                            <div className="mt-6 flex items-center justify-between border-t border-[#e4dccf] pt-4">
                                <div>
                                    <p className="text-sm font-semibold">{item.name}</p>
                                    {item.date && <p className="text-xs text-[#6a746c]">{item.date}</p>}
                                </div>
                                <Stars value={item.rating} />
                            </div>
                        </article>
                    ))}
                </div>
                <form
                    className="mt-5 grid gap-3 rounded-[1.75rem] bg-white p-6 shadow-sm md:p-8"
                    onSubmit={(event) => {
                        event.preventDefault();
                        review.post(`/product/${product.slug}/reviews`, { preserveScroll: true, onSuccess: () => review.reset('title', 'body') });
                    }}
                >
                    <p className="text-[11px] font-semibold tracking-[0.2em] text-[#9a4e5c] uppercase">Your turn</p>
                    <h3 className="font-display text-3xl">Tell us how it was</h3>
                    <div className="flex gap-1 text-xl" aria-label="Rating">
                        {[1, 2, 3, 4, 5].map((value) => (
                            <button key={value} type="button" onClick={() => review.setData('rating', value)} aria-label={`${value} stars`} className={value <= review.data.rating ? 'text-[#1c2822]' : 'text-[#d1d5db]'}>
                                ★
                            </button>
                        ))}
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                        <input className="field" placeholder="Name" value={review.data.name} onChange={(event) => review.setData('name', event.target.value)} />
                        <input className="field" placeholder="Email" value={review.data.email} onChange={(event) => review.setData('email', event.target.value)} />
                    </div>
                    <input className="field" placeholder="Title" value={review.data.title} onChange={(event) => review.setData('title', event.target.value)} />
                    <textarea className="field min-h-28 py-3" placeholder="What did you think?" value={review.data.body} onChange={(event) => review.setData('body', event.target.value)} />
                    <button disabled={review.processing} className="mt-1 h-12 w-fit rounded-full bg-[#163028] px-6 text-sm text-white disabled:opacity-40">Submit review</button>
                </form>
            </section>

            {product.department && (
                <section className="mt-20">
                    <BlockTitle
                        kicker="You may also like"
                        title={`More in ${product.department.name}`}
                        extra={<Link href={`/products?category=${product.department.slug}`} className="text-sm font-medium text-[#8a4552]">Shop {product.department.name}</Link>}
                    />
                    {alsoLike.length > 0 ? (
                        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
                            {alsoLike.map((item) => <ProductCard key={item.id} product={item} />)}
                        </div>
                    ) : (
                        <p className="mt-4 text-sm text-[#5c675f]">This is the only bake in {product.department.name} right now.</p>
                    )}
                </section>
            )}

            {similar.length > 0 && (
                <section className="mt-20">
                    <BlockTitle kicker="Also tonight" title="From the same part of the menu" />
                    <p className="-mt-2 text-sm text-[#5c534c]">Other dishes the kitchen can send to the table.</p>
                    <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
                        {similar.map((item) => <ProductCard key={item.id} product={item} />)}
                    </div>
                </section>
            )}

            <div className={`fixed inset-x-3 z-30 flex items-center gap-2 rounded-2xl border border-[#ddd4c6] bg-white p-2 shadow-lg md:hidden ${bag.count > 0 ? 'bottom-24' : 'bottom-3'}`}>
                <div className="min-w-0 pl-2 text-sm">
                    <p className="font-semibold">{money(price)}</p>
                    <p className="text-xs text-[#6a746c]">{available ? 'For your table' : 'Sold out'}</p>
                </div>
                <button type="button" disabled={!available || cart.processing} onClick={() => place(false)} className="press ml-auto h-11 rounded-full bg-[#163028] px-4 text-sm font-medium text-white hover:bg-[#10241c] disabled:opacity-40">Add to table</button>
            </div>
        </div>
    );
}

function listedVariant(product: Product): number | null {
    const match = product.variants.find((item) => item.price !== null && item.price !== '' && Number(item.price) === Number(product.price));

    return (match ?? product.variants[0])?.id ?? null;
}

function BlockTitle({ kicker, title, extra }: { kicker: string; title: string; extra?: ReactNode }) {
    return (
        <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#9a4e5c] uppercase">{kicker}</p>
                <h2 className="mt-1 font-display text-3xl leading-none md:text-4xl">{title}</h2>
            </div>
            {extra}
        </div>
    );
}

function Fact({ label, value }: { label: string; value: string }) {
    return (
        <div className="flex items-baseline justify-between gap-6 py-3">
            <dt className="text-[11px] tracking-[0.16em] text-[#6a746c] uppercase">{label}</dt>
            <dd className="text-sm">{value}</dd>
        </div>
    );
}

function Gallery({
    images,
    name,
    index,
    setIndex,
    open,
    setOpen,
}: {
    images: Shot[];
    name: string;
    index: number;
    setIndex: (value: number | ((current: number) => number)) => void;
    open: boolean;
    setOpen: (value: boolean) => void;
}) {
    const count = Math.max(images.length, 1);
    const current = images[index] ?? images[0];
    const pageStrip = useRef<HTMLDivElement>(null);
    const lightboxStrip = useRef<HTMLDivElement>(null);
    const pointer = useRef<{ x: number } | null>(null);
    const dragged = useRef(false);

    const go = (step: number) => {
        setIndex((value) => (value + step + count) % count);
    };

    useEffect(() => {
        const onKey = (event: KeyboardEvent) => {
            const target = event.target instanceof HTMLElement ? event.target : null;
            const typing = target !== null && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable);
            if (event.key === 'Escape') {
                setOpen(false);
            }
            if (typing || count < 2) {
                return;
            }
            if (event.key === 'ArrowRight') {
                go(1);
            }
            if (event.key === 'ArrowLeft') {
                go(-1);
            }
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [count, setIndex, setOpen]);

    useEffect(() => {
        if (!open) {
            return;
        }
        const previous = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = previous;
        };
    }, [open]);

    useEffect(() => {
        pageStrip.current?.querySelector<HTMLElement>('[data-active="true"]')?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
        lightboxStrip.current?.querySelector<HTMLElement>('[data-active="true"]')?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
    }, [index, open]);

    const stage = (large: boolean) => (
        <div
            className={`relative aspect-square overflow-hidden bg-[#ebe4d6] ${large ? 'h-[min(78vh,820px)] w-[min(92vw,820px)] rounded-[1.5rem]' : 'w-full rounded-[1.5rem]'}`}
            onPointerDown={(event) => {
                pointer.current = { x: event.clientX };
                dragged.current = false;
                event.currentTarget.setPointerCapture(event.pointerId);
            }}
            onPointerMove={(event) => {
                if (pointer.current && Math.abs(event.clientX - pointer.current.x) > 10) {
                    dragged.current = true;
                }
            }}
            onPointerUp={(event) => {
                if (!pointer.current) {
                    return;
                }
                const delta = event.clientX - pointer.current.x;
                pointer.current = null;
                if (delta > 48) {
                    go(-1);
                    return;
                }
                if (delta < -48) {
                    go(1);
                    return;
                }
                if (!dragged.current && !large) {
                    setOpen(true);
                }
            }}
        >
            {current?.url ? (
                <img src={current.url} alt={current.alt || name} className={`h-full w-full ${large ? 'object-contain' : 'object-cover'}`} />
            ) : (
                <div className="grid h-full place-items-center px-6 text-center text-lg">{name}</div>
            )}
            {count > 1 && (
                <>
                    <button type="button" aria-label="Previous image" onPointerDown={(event) => event.stopPropagation()} onClick={() => go(-1)} className="absolute top-1/2 left-3 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-lg text-[#163028] shadow-sm">‹</button>
                    <button type="button" aria-label="Next image" onPointerDown={(event) => event.stopPropagation()} onClick={() => go(1)} className="absolute top-1/2 right-3 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-lg text-[#163028] shadow-sm">›</button>
                </>
            )}
            {!large && (
                <button type="button" onPointerDown={(event) => event.stopPropagation()} onClick={() => setOpen(true)} className="absolute right-4 bottom-4 rounded-full bg-white/95 px-3.5 py-2 text-[11px] font-medium tracking-wide text-[#163028] shadow-sm">
                    Large view
                </button>
            )}
            <p className="absolute bottom-4 left-4 rounded-full bg-white/95 px-3 py-1.5 text-[11px] tracking-wide text-[#163028]">{Math.min(index + 1, count)} / {count}</p>
        </div>
    );

    const thumbs = (strip: RefObject<HTMLDivElement | null>, stacked: boolean) => (
        <div ref={strip} className={`shelf flex snap-x gap-2 overflow-x-auto overscroll-x-contain scroll-smooth py-1 ${stacked ? 'lg:max-h-[36rem] lg:flex-col lg:overflow-y-auto lg:overflow-x-hidden' : ''}`}>
            {images.map((item, itemIndex) => (
                <button
                    key={`${item.alt}-${itemIndex}`}
                    type="button"
                    data-active={itemIndex === index ? 'true' : 'false'}
                    aria-label={`Image ${itemIndex + 1}`}
                    aria-pressed={itemIndex === index}
                    onClick={() => setIndex(itemIndex)}
                    className={`size-[4.5rem] shrink-0 snap-start overflow-hidden rounded-2xl border-2 bg-[#ebe4d6] ${itemIndex === index ? 'border-[#163028]' : 'border-transparent'}`}
                >
                    {item.url && <img src={item.url} alt="" className="h-full w-full object-cover" />}
                </button>
            ))}
        </div>
    );

    return (
        <div className="rounded-[1.75rem] bg-white p-3 shadow-sm lg:sticky lg:top-24 lg:p-4">
            <div className="flex flex-col gap-3 lg:flex-row">
                <div className="min-w-0 flex-1 lg:order-2">{stage(false)}</div>
                {images.length > 1 && <div className="lg:order-1 lg:w-20">{thumbs(pageStrip, true)}</div>}
            </div>
            {open && (
                <div className="fixed inset-0 z-[70] overflow-y-auto bg-[#1c2822]/80" role="dialog" aria-modal="true" aria-label={`${name} large view`}>
                    <div className="flex min-h-full items-center justify-center p-4">
                        <div className="w-full max-w-[860px]">
                            <div className="mb-3 flex items-center justify-between text-white">
                                <p className="text-sm">{name}</p>
                                <button type="button" onClick={() => setOpen(false)} className="rounded-full bg-white px-4 py-2 text-sm text-[#1c2822]">Close</button>
                            </div>
                            {stage(true)}
                            {images.length > 1 && <div className="mt-3">{thumbs(lightboxStrip, false)}</div>}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
