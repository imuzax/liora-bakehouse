import { router, useForm, usePage } from '@inertiajs/react';
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet';
import { useMoney } from '@/components/store/money';

export function TableTicket({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
    const { bag, table } = usePage().props;
    const money = useMoney();
    const form = useForm({ guest_name: '', note: '' });

    const send = () => {
        form.post('/table-order', {
            preserveScroll: true,
            onSuccess: () => onOpenChange(false),
        });
    };

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent side="right" className="w-full gap-0 overflow-y-auto bg-[#f3efe6] p-0 text-[#1c2822] sm:max-w-md">
                <div className="border-b border-[#ddd4c6] px-6 pt-6 pb-5">
                    <SheetTitle className="font-display text-4xl text-[#1c2822] italic">
                        {table ? `Table ${table}` : 'Your order'}
                    </SheetTitle>
                    <p className="mt-2 text-sm leading-6 text-[#5c675f]">
                        {table
                            ? 'This stays at your table. Send it when you are ready and the kitchen will bring it out.'
                            : 'Scan the QR on your table before you send this to the kitchen.'}
                    </p>
                </div>

                {bag.items.length === 0 ? (
                    <p className="px-6 py-10 text-sm leading-6 text-[#5c675f]">Nothing on the order yet. Add a dish from the menu.</p>
                ) : (
                    <ul className="divide-y divide-[#ddd4c6] px-6">
                        {bag.items.map((item) => (
                            <li key={item.key} className="flex gap-3 py-4">
                                <div className="size-16 shrink-0 overflow-hidden rounded-2xl bg-[#ebe4d6]">
                                    {item.image && <img src={item.image} alt="" className="h-full w-full object-cover" />}
                                </div>
                                <div className="min-w-0 flex-1">
                                    <div className="flex items-start justify-between gap-3">
                                        <p className="font-display text-lg leading-6 italic">{item.name}</p>
                                        <p className="shrink-0 text-sm font-medium">{money(item.line_total)}</p>
                                    </div>
                                    {item.variant_label && <p className="mt-0.5 text-xs text-[#5c675f]">{item.variant_label}</p>}
                                    <div className="mt-3 flex items-center gap-3">
                                        <div className="flex items-center rounded-full border border-[#ddd4c6] bg-white">
                                            <button type="button" className="grid size-8 place-items-center text-lg hover:bg-[#f3efe6]" aria-label={`Fewer ${item.name}`} onClick={() => router.patch(`/cart/${item.key}`, { quantity: item.quantity - 1 }, { preserveScroll: true })}>−</button>
                                            <span className="w-6 text-center text-sm">{item.quantity}</span>
                                            <button type="button" className="grid size-8 place-items-center text-lg hover:bg-[#f3efe6]" aria-label={`More ${item.name}`} disabled={item.quantity >= item.stock} onClick={() => router.patch(`/cart/${item.key}`, { quantity: item.quantity + 1 }, { preserveScroll: true })}>+</button>
                                        </div>
                                        <button type="button" className="text-sm text-[#5c675f] hover:text-[#9a4e5c]" onClick={() => router.delete(`/cart/${item.key}`, { preserveScroll: true })}>Remove</button>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}

                <div className="mt-auto border-t border-[#ddd4c6] px-6 py-5">
                    <div className="flex items-center justify-between text-sm">
                        <span className="text-[#5c675f]">For the table</span>
                        <span className="font-semibold">{money(bag.total)}</span>
                    </div>
                    <p className="mt-1 text-xs text-[#5c675f]">Pay at the table when the food arrives. No delivery charge.</p>
                    <label className="mt-4 block text-sm">
                        <span className="text-[#5c675f]">Name on the order</span>
                        <input value={form.data.guest_name} onChange={(event) => form.setData('guest_name', event.target.value)} placeholder="Optional" className="mt-1 h-11 w-full rounded-full border border-[#ddd4c6] bg-white px-4 text-sm outline-none focus:border-[#163028]" />
                    </label>
                    <label className="mt-3 block text-sm">
                        <span className="text-[#5c675f]">Note for the kitchen</span>
                        <textarea value={form.data.note} onChange={(event) => form.setData('note', event.target.value)} placeholder="No onion, extra hot, a candle on the cake…" className="mt-1 min-h-20 w-full rounded-2xl border border-[#ddd4c6] bg-white px-4 py-3 text-sm outline-none focus:border-[#163028]" />
                    </label>
                    {table ? (
                        <button type="button" disabled={form.processing || bag.items.length === 0} onClick={send} className="mt-4 h-12 w-full rounded-full bg-[#163028] text-sm font-medium text-[#f3efe6] hover:bg-[#10241c] disabled:opacity-40">
                            {form.processing ? 'Sending…' : `Send to the kitchen · ${money(bag.total)}`}
                        </button>
                    ) : (
                        <a href="/#tables" onClick={() => onOpenChange(false)} className="mt-4 flex h-12 items-center justify-center rounded-full bg-[#163028] text-sm font-medium text-[#f3efe6] hover:bg-[#10241c]">
                            Choose your table
                        </a>
                    )}
                </div>
            </SheetContent>
        </Sheet>
    );
}
