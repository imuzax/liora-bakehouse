import { Link } from '@inertiajs/react';
import { useMoney } from '@/components/store/money';
import { Seo } from '@/components/store/seo';

type Props = {
    order: {
        number: string;
        total: string;
        payment_method: string;
        email: string;
        table: string | null;
        notes: string | null;
        items: { name: string; variant: string | null; quantity: number; total: string; image: string | null }[];
    };
    payment: { upi_id: string; bank_details: string };
};

export default function Success({ order }: Props) {
    const money = useMoney();
    const note = order.notes?.split('\n').slice(1).join(' ').trim();

    return (
        <div className="mx-auto max-w-lg px-4 py-16">
            <Seo title="Sent to the kitchen" path="/order/confirmed" />
            <p className="text-[11px] tracking-[0.22em] text-[#9a4e5c] uppercase">{order.table ?? 'The kitchen'}</p>
            <h1 className="mt-2 font-display text-5xl italic">On its way to you.</h1>
            <p className="mt-4 text-sm leading-6 text-[#5c675f]">
                {order.number} is with the kitchen. {order.table ? `We'll bring it to ${order.table.toLowerCase()}.` : "We'll bring it out."} Pay {money(order.total)} at the table when it arrives.
            </p>
            {note && <p className="mt-3 text-sm text-[#1c2822]">Kitchen note: {note}</p>}
            <div className="mt-8 divide-y divide-[#ddd4c6] rounded-[1.4rem] bg-[#fbf8f2] px-5 ring-1 ring-[#ddd4c6]">
                {order.items.map((item) => (
                    <p key={item.name + item.quantity} className="flex justify-between gap-4 py-3 text-sm">
                        <span>{item.name}{item.variant ? ` · ${item.variant}` : ''} × {item.quantity}</span>
                        <span>{money(item.total)}</span>
                    </p>
                ))}
            </div>
            <Link href="/#menu" className="mt-8 inline-flex rounded-full bg-[#163028] px-5 py-3 text-sm text-[#f3efe6] hover:bg-[#10241c]">Back to the menu</Link>
        </div>
    );
}
