import { InfiniteScroll, Link, usePage } from '@inertiajs/react';
import { useEffect, useRef } from 'react';
import { ProductCard } from '@/components/store/product-card';
import { Seo } from '@/components/store/seo';
import type { NavCategory, Paginator, ProductCard as Product } from '@/types/commerce';

type ActiveCategory = {
    name: string;
    slug: string;
    parent: { name: string; slug: string } | null;
    children: { name: string; slug: string }[];
};

type Props = {
    products: Paginator<Product>;
    filters: {
        q: string;
        category: string;
        brand: string;
        min: string;
        max: string;
        stock: boolean;
        sort: string;
    };
    categories: NavCategory[];
    brands: { name: string; slug: string }[];
    activeCategory: ActiveCategory | null;
};

export default function Catalog({ products, filters, categories, brands, activeCategory }: Props) {
    const { store } = usePage().props;
    const title = filters.q ? `Search: ${filters.q}` : activeCategory?.name || 'All products';
    const scroller = useRef<{ fetchNext: () => void }>(null);

    useEffect(() => {
        const loadMoreIfNeeded = () => {
            const grid = document.querySelector<HTMLElement>('[data-infinite-scroll-page]')?.parentElement;
            const sentinel = grid?.nextElementSibling;

            if (sentinel && sentinel.getBoundingClientRect().top < window.innerHeight + 800) {
                scroller.current?.fetchNext();
            }
        };

        loadMoreIfNeeded();
        window.addEventListener('scroll', loadMoreIfNeeded, { passive: true });

        return () => window.removeEventListener('scroll', loadMoreIfNeeded);
    }, [products.data.length]);

    return (
        <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
            <Seo
                title={title}
                description={store.seo.description}
                path={filters.category ? `/products?category=${filters.category}` : '/products'}
            />
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <p className="text-[11px] tracking-[0.22em] text-[#8a7d70] uppercase">
                        {activeCategory?.parent ? activeCategory.parent.name : 'Shop'}
                    </p>
                    <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">{title}</h1>
                </div>
                <p className="text-sm text-[#6d645b]">{products.total} bakes</p>
            </div>
            {activeCategory && activeCategory.children.length > 0 && (
                <div className="mt-6 flex gap-2 overflow-x-auto pb-1">
                    {activeCategory.parent && (
                        <Link href={`/products?category=${activeCategory.parent.slug}`} className="press shrink-0 rounded-full border border-[#ddd4c6] bg-white px-3.5 py-1.5 text-sm hover:border-[#163028]">
                            All {activeCategory.parent.name}
                        </Link>
                    )}
                    {activeCategory.children.map((child) => (
                        <Link
                            key={child.slug}
                            href={`/products?category=${child.slug}`}
                            className={`press shrink-0 rounded-full border px-3.5 py-1.5 text-sm ${child.slug === activeCategory.slug ? 'border-[#163028] bg-[#163028] text-white' : 'border-[#ddd4c6] bg-white hover:border-[#163028]'}`}
                        >
                            {child.name}
                        </Link>
                    ))}
                </div>
            )}
            <form method="get" className="mt-6 rounded-2xl border border-[#ddd4c6] bg-white p-4">
                <div className="grid gap-3 lg:grid-cols-[minmax(0,1.3fr)_repeat(3,minmax(0,0.7fr))_auto]">
                    <input name="q" defaultValue={filters.q} placeholder="Search bread, cake, coffee" className="field" />
                    <select name="category" defaultValue={filters.category} className="field">
                        <option value="">All counters</option>
                        {categories.map((category) => (
                            <optgroup key={category.slug} label={category.name}>
                                <option value={category.slug}>All {category.name}</option>
                                {category.children?.map((child) => (
                                    <option key={child.slug} value={child.slug}>{child.name}</option>
                                ))}
                            </optgroup>
                        ))}
                    </select>
                    <select name="brand" defaultValue={filters.brand} className="field">
                        <option value="">All makers</option>
                        {brands.map((brand) => (
                            <option key={brand.slug} value={brand.slug}>{brand.name}</option>
                        ))}
                    </select>
                    <select name="sort" defaultValue={filters.sort} className="field">
                        <option value="newest">Newest</option>
                        <option value="featured">Featured</option>
                        <option value="price_asc">Price, low</option>
                        <option value="price_desc">Price, high</option>
                        <option value="name">Name</option>
                    </select>
                    <button className="press h-12 rounded-full bg-[#163028] px-6 text-sm font-medium text-white hover:bg-[#10241c]">Filter</button>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                    <input name="min" defaultValue={filters.min} placeholder="Min ₹" inputMode="numeric" className="field w-28" />
                    <input name="max" defaultValue={filters.max} placeholder="Max ₹" inputMode="numeric" className="field w-28" />
                    <label className="flex h-12 items-center gap-2 rounded-full border border-[#ddd4c6] px-4 text-sm">
                        <input type="checkbox" name="stock" value="1" defaultChecked={filters.stock} className="size-4 accent-[#163028]" />
                        In stock only
                    </label>
                    {(filters.q || filters.brand || filters.min || filters.max || filters.stock || (filters.sort && filters.sort !== 'newest')) && (
                        <Link href={filters.category ? `/products?category=${filters.category}` : '/products'} className="press inline-flex h-12 items-center rounded-full border border-[#ddd4c6] px-4 text-sm hover:border-[#163028]">Clear</Link>
                    )}
                </div>
            </form>
            {products.data.length === 0 ? (
                <p className="mt-16 font-display text-3xl">Nothing in this shelf yet.</p>
            ) : (
                <InfiniteScroll
                    ref={scroller}
                    data="products"
                    onlyNext
                    preserveUrl
                    buffer={700}
                    className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4"
                    next={({ loading }) => (
                        <div className="flex min-h-16 items-center justify-center text-sm text-[#6d645b]">
                            {loading ? 'Loading more' : null}
                        </div>
                    )}
                >
                    {products.data.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </InfiniteScroll>
            )}
        </div>
    );
}
