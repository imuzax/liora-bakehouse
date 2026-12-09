import { Link } from '@inertiajs/react';
import { Seo } from '@/components/store/seo';

type Collection = { name: string; slug: string; type: string; description: string | null; image: string | null };

export default function Collections({ collections }: { collections: Collection[] }) {
    return (
        <div className="mx-auto max-w-6xl px-4 py-10">
            <Seo title="Collections" description="Rooms, gifts, and festival sets." path="/collections" />
            <h1 className="font-display text-5xl">Collections</h1>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
                {collections.map((collection) => (
                    <Link key={collection.slug} href={`/collection/${collection.slug}`} className="relative min-h-80 overflow-hidden rounded-3xl bg-[#1c1410] p-6 text-white">
                        {collection.image && <img src={collection.image} alt="" className="absolute inset-0 h-full w-full object-cover" />}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1c1410]/80 to-transparent" />
                        <div className="relative flex h-full min-h-72 flex-col justify-end">
                            <p className="text-[11px] tracking-[0.16em] uppercase">{collection.type}</p>
                            <h2 className="font-display text-4xl">{collection.name}</h2>
                            <p className="mt-2 max-w-sm text-sm">{collection.description}</p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
