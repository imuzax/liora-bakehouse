import { usePage } from '@inertiajs/react';
import { HelpFrame, ShopFacts } from '@/components/store/help-frame';
import { useMoney } from '@/components/store/money';
import { Seo } from '@/components/store/seo';

type Page = {
    title: string;
    slug: string;
    type: string;
    content: string;
    meta_title: string | null;
    meta_description: string | null;
    meta_keywords: string | null;
    date: string | null;
};

const intros: Record<string, string> = {
    about: 'The open courtyard on North Main Road, and what comes out of the oven.',
    shipping: 'Courtyard pickup, Pune delivery, and what can come back.',
    faqs: 'Hours, delivery, the DAWN10 code, and cakes.',
    support: 'An order, a damaged cake, or a question for the counter.',
};

export default function PageShow({ page }: { page: Page }) {
    const path = page.type === 'post' ? `/blog/${page.slug}` : `/page/${page.slug}`;
    const help = page.type === 'page';

    if (!help) {
        return (
            <article className="mx-auto max-w-2xl px-4 py-12">
                <Seo title={page.meta_title || page.title} description={page.meta_description} keywords={page.meta_keywords} path={path} type="article" />
                {page.date && <p className="text-xs text-[#5c675f]">{page.date}</p>}
                <h1 className="mt-2 text-3xl font-semibold tracking-tight">{page.title}</h1>
                <div className="help-copy mt-6" dangerouslySetInnerHTML={{ __html: page.content }} />
            </article>
        );
    }

    return (
        <HelpFrame title={page.title} intro={intros[page.slug]}>
            <Seo title={page.meta_title || page.title} description={page.meta_description} keywords={page.meta_keywords} path={path} />
            {(page.slug === 'about' || page.slug === 'support') && <ShopFacts />}
            {page.slug === 'shipping' && <ShippingFacts />}
            <div className="help-copy" dangerouslySetInnerHTML={{ __html: page.content }} />
        </HelpFrame>
    );
}

function ShippingFacts() {
    const { store } = usePage().props;
    const money = useMoney();

    return (
        <dl className="mb-8 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-white px-4 py-3">
                <dt className="text-xs text-[#5c675f]">Under {money(store.free_shipping_over)}</dt>
                <dd className="mt-1 text-sm font-medium">{money(store.shipping_flat)} shipping</dd>
            </div>
            <div className="rounded-2xl bg-white px-4 py-3">
                <dt className="text-xs text-[#5c675f]">Orders of {money(store.free_shipping_over)}+</dt>
                <dd className="mt-1 text-sm font-medium">Free shipping</dd>
            </div>
            <div className="rounded-2xl bg-white px-4 py-3">
                <dt className="text-xs text-[#5c675f]">Sealed boxes</dt>
                <dd className="mt-1 text-sm font-medium">7 days, unopened</dd>
            </div>
        </dl>
    );
}
