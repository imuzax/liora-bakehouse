import { Link, usePage } from '@inertiajs/react';
import { Menu, Search, UserRound } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useMoney } from '@/components/store/money';
import { TableTicket } from '@/components/store/table-ticket';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

export default function StoreLayout({ children }: { children: ReactNode }) {
    const { store, auth, bag, navCategories, footerPages, table } = usePage().props;
    const money = useMoney();
    const [open, setOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [ticketOpen, setTicketOpen] = useState(false);
    const previousCount = useRef<number | null>(null);
    const whatsapp = store.whatsapp.replace(/\D/g, '');

    useEffect(() => {
        if (previousCount.current !== null && bag.count > previousCount.current) {
            setTicketOpen(true);
        }

        previousCount.current = bag.count;
    }, [bag.count]);

    return (
        <div className="storefront min-h-screen text-[#1c2822]">
            {store.announcement && (
                <div className="bg-[#d4b56a] px-4 py-2 text-center text-[12px] tracking-wide text-[#163028]">
                    {store.announcement}
                </div>
            )}
            <header className="sticky top-0 z-40 border-b border-[#d4b56a]/40 bg-[#163028]/95 text-[#f3efe6] backdrop-blur">
                <div className="mx-auto flex h-[4.75rem] max-w-7xl items-center gap-3 px-4 md:px-6">
                    <Sheet open={open} onOpenChange={setOpen}>
                        <SheetTrigger className="lg:hidden" aria-label="Open menu">
                            <Menu className="size-5" />
                        </SheetTrigger>
                        <SheetContent side="left" className="w-[86vw] overflow-y-auto bg-[#f3efe6] p-6 text-[#1c2822]">
                            <SheetTitle className="font-display text-4xl text-[#1c2822] italic">{store.site_name}</SheetTitle>
                            <p className="mt-1 text-[11px] tracking-[0.22em] text-[#9a4e5c] uppercase">Open courtyard · Viman Nagar</p>
                            <form action="/products" className="mt-5">
                                <input name="q" placeholder="Find a dish" className="h-11 w-full rounded-full border border-[#ddd4c6] bg-white px-4 text-sm outline-none" />
                            </form>
                            <nav className="mt-6 grid gap-4">
                                {navCategories.map((category) => (
                                    <div key={category.slug}>
                                        <Link href={`/#${category.slug}`} className="font-medium" onClick={() => setOpen(false)}>{category.name}</Link>
                                        <div className="mt-2 grid gap-1.5 pl-3 text-sm text-[#5c675f]">
                                            {category.children?.map((child) => (
                                                <Link key={child.slug} href={`/products?category=${child.slug}`} onClick={() => setOpen(false)}>{child.name}</Link>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                                <div className="grid gap-2 border-t border-[#ddd4c6] pt-4 text-sm">
                                    <Link href="/#tables" onClick={() => setOpen(false)}>Tables</Link>
                                    <Link href="/blog" onClick={() => setOpen(false)}>Journal</Link>
                                    <Link href="/bulk-orders" onClick={() => setOpen(false)}>Catering</Link>
                                    <Link href="/contact" onClick={() => setOpen(false)}>Visit</Link>
                                </div>
                            </nav>
                        </SheetContent>
                    </Sheet>
                    <Link href="/" className="leading-none">
                        <span className="block font-display text-3xl italic tracking-tight">Liora</span>
                        <span className="mt-0.5 block text-[10px] tracking-[0.28em] text-[#d4b56a] uppercase">Open courtyard</span>
                    </Link>
                    <form action="/products" className="mx-4 hidden min-w-0 flex-1 lg:block">
                        <div className="flex items-center rounded-full border border-[#d4b56a]/35 bg-white/10 px-4">
                            <Search className="size-4 text-[#d4b56a]" />
                            <input name="q" placeholder="Find a dish" className="h-11 w-full bg-transparent px-3 text-sm text-[#f3efe6] outline-none placeholder:text-[#f3efe6]/55" />
                        </div>
                    </form>
                    <div className="ml-auto flex items-center">
                        <p className="mr-3 hidden text-right text-[11px] leading-4 tracking-[0.16em] text-[#d4b56a] uppercase xl:block">{table ? `Table ${table}` : 'Viman Nagar'}<br />{table ? 'This order' : 'Pune'}</p>
                        <button type="button" aria-label="Search" className="grid size-10 place-items-center lg:hidden" onClick={() => setSearchOpen((value) => !value)}>
                            <Search className="size-[18px]" />
                        </button>
                        <Icon href={auth.user ? '/account' : '/login'} label="Account" className="hidden sm:grid"><UserRound className="size-[18px]" /></Icon>
                        <button type="button" aria-label="Your order" className="ml-1 flex h-10 items-center gap-2 rounded-full px-3 text-sm hover:bg-white/10" onClick={() => setTicketOpen(true)}>
                            <span>Order</span>
                            {bag.count > 0 && <span className="grid min-w-5 place-items-center rounded-full bg-[#9a4e5c] px-1.5 text-[11px] text-white">{bag.count}</span>}
                        </button>
                    </div>
                </div>
                {searchOpen && (
                    <form action="/products" className="border-t border-[#d4b56a]/30 px-4 py-3 lg:hidden">
                        <input name="q" autoFocus placeholder="Find a dish" className="h-11 w-full rounded-full border border-[#ddd4c6] bg-[#f3efe6] px-4 text-sm text-[#1c2822] outline-none" />
                    </form>
                )}
                <nav className="mx-auto hidden max-w-7xl items-center gap-1 overflow-x-auto px-6 pb-3 lg:flex">
                    {navCategories.map((category) => (
                        <div key={category.slug} className="group relative shrink-0">
                            <Link href={`/#${category.slug}`} className="inline-block rounded-full px-3 py-1.5 text-[13px] text-[#f3efe6]/90 hover:bg-white/10">{category.name}</Link>
                        </div>
                    ))}
                    <Link href="/blog" className="rounded-full px-3 py-1.5 text-[13px] text-[#f3efe6]/90 hover:bg-white/10">Journal</Link>
                    <Link href="/bulk-orders" className="rounded-full px-3 py-1.5 text-[13px] text-[#f3efe6]/90 hover:bg-white/10">Catering</Link>
                    <Link href="/contact" className="rounded-full px-3 py-1.5 text-[13px] text-[#f3efe6]/90 hover:bg-white/10">Visit</Link>
                </nav>
            </header>
            <main className={bag.count > 0 ? 'pb-24 lg:pb-0' : ''}>{children}</main>
            <section className="border-y border-[#ddd4c6] bg-[#fbf8f2]/80">
                <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-8 md:grid-cols-4 md:px-6">
                    <Trust title="Scan the table" detail="The QR on your table opens this menu for that table only." />
                    <Trust title="Order from the seat" detail="Add what you want. The list stays on the side until you send it." />
                    <Trust title="Kitchen brings it" detail="Bread, pastry, cake, and coffee come out to the courtyard." />
                    <Trust title="Pay at the table" detail="Cash or UPI when the order arrives. Nothing to ship." />
                </div>
            </section>
            <footer className="bg-[#10241c] text-[#f3efe6]">
                <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-12 md:px-6">
                    <div className="md:col-span-4">
                        <p className="font-display text-5xl italic">{store.site_name}</p>
                        <p className="mt-3 max-w-sm text-sm leading-6 text-[#f3efe6]/75">{store.tagline}</p>
                        <p className="mt-4 text-sm text-[#f3efe6]/75">{store.address}</p>
                        <p className="mt-2 text-sm text-[#d4b56a]">Tue–Sun · 7:30–22:30 · Monday closed</p>
                    </div>
                    <div className="md:col-span-3">
                        <p className="text-[11px] font-semibold tracking-[0.18em] text-[#d4b56a] uppercase">The menu</p>
                        <div className="mt-4 grid gap-2 text-sm text-[#f3efe6]/80">
                            {navCategories.map((category) => (
                                <Link key={category.slug} href={`/#${category.slug}`} className="hover:text-white">{category.name}</Link>
                            ))}
                        </div>
                    </div>
                    <div className="md:col-span-2">
                        <p className="text-[11px] font-semibold tracking-[0.18em] text-[#d4b56a] uppercase">Visit</p>
                        <div className="mt-4 grid gap-2 text-sm text-[#f3efe6]/80">
                            <Link href="/bulk-orders" className="hover:text-white">Catering</Link>
                            <Link href="/blog" className="hover:text-white">Journal</Link>
                            <Link href="/contact" className="hover:text-white">Write to us</Link>
                            {whatsapp && <a href={`https://wa.me/${whatsapp}`} className="hover:text-white">WhatsApp</a>}
                            {footerPages.map((page) => (
                                <Link key={page.slug} href={page.type === 'post' ? `/blog/${page.slug}` : `/page/${page.slug}`} className="hover:text-white">{page.title}</Link>
                            ))}
                        </div>
                    </div>
                    <div className="courtyard-frame rounded-[1.75rem] bg-white/8 p-5 md:col-span-3">
                        <p className="font-display text-3xl italic">Come sit outside.</p>
                        <p className="mt-2 text-sm leading-6 text-[#f3efe6]/75">Twenty-four tables under the neem. Eight inside if it rains. Call ahead if you want a cake held.</p>
                        <a href={`mailto:${store.email}`} className="mt-4 block text-sm font-medium text-[#d4b56a]">{store.email}</a>
                        <a href={`tel:${store.phone}`} className="mt-1 block text-sm text-[#f3efe6]/80">{store.phone}</a>
                    </div>
                </div>
                <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-[#f3efe6]/50">
                    {store.site_name} · Open courtyard · Viman Nagar, Pune
                </div>
            </footer>
            {bag.count > 0 && (
                <div className="fixed inset-x-3 bottom-3 z-40 lg:hidden">
                    <button type="button" onClick={() => setTicketOpen(true)} className="flex w-full items-center justify-between rounded-full bg-[#163028] px-5 py-3 text-sm text-[#f3efe6] hover:bg-[#10241c]">
                        <span>{table ? `Table ${table}` : 'Your order'} · {bag.count} · {money(bag.total)}</span>
                        <span>Open</span>
                    </button>
                </div>
            )}
            <TableTicket open={ticketOpen} onOpenChange={setTicketOpen} />
        </div>
    );
}

function Trust({ title, detail }: { title: string; detail: string }) {
    return (
        <div>
            <span className="block font-display text-2xl italic text-[#163028]">{title}</span>
            <span className="mt-1 block text-sm leading-5 text-[#5c675f]">{detail}</span>
        </div>
    );
}

function Icon({ href, label, children, className = '' }: { href: string; label: string; children: ReactNode; className?: string }) {
    return (
        <Link href={href} aria-label={label} className={`relative grid size-10 place-items-center ${className}`}>
            {children}
        </Link>
    );
}
