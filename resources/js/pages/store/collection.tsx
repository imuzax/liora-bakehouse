import { ProductCard } from '@/components/store/product-card';
import { Seo } from '@/components/store/seo';
import type { ProductCard as Card } from '@/types/commerce';

type Collection = {
    name: string;
    slug: string;
    type: string;
    description: string | null;
    image: string | null;
    banner: string | null;
    meta_title: string | null;
    meta_description: string | null;
    meta_keywords: string | null;
};

export default function CollectionShow({ collection, products }: { collection: Collection; products: Card[] }) {
    return (
        <div>
            <Seo
                title={collection.meta_title || collection.name}
                description={collection.meta_description || collection.description}
                keywords={collection.meta_keywords}
                image={collection.banner}
                path={`/collection/${collection.slug}`}
            />
            <section className="bg-[#1c1612] text-[#f3efe7]">
                <div className="mx-auto grid max-w-6xl items-end gap-6 px-4 py-16 md:grid-cols-2">
                    <div>
                        <p className="text-[11px] tracking-[0.18em] uppercase">{collection.type}</p>
                        <h1 className="mt-2 font-display text-5xl">{collection.name}</h1>
                        <p className="mt-4 max-w-md text-sm leading-7 text-[#ddd4c8]">{collection.description}</p>
                    </div>
                    {collection.banner && <img src={collection.banner} alt={collection.name} className="aspect-[16/10] w-full object-cover" />}
                </div>
            </section>
            <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 py-12 md:grid-cols-4">
                {products.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
        </div>
    );
}
