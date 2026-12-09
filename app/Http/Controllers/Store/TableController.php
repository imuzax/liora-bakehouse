<?php

namespace App\Http\Controllers\Store;

use App\Enums\PaymentMethod;
use App\Http\Controllers\Controller;
use App\Services\CheckoutService;
use App\Services\SettingsStore;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use RuntimeException;

class TableController extends Controller
{
    public function join(int $table): RedirectResponse
    {
        abort_unless($table >= 1 && $table <= 24, 404);

        session(['cafe.table' => $table]);

        return redirect()->to(url('/').'#menu');
    }

    public function order(Request $request, CheckoutService $checkout, SettingsStore $settings): RedirectResponse
    {
        $table = $request->session()->get('cafe.table');

        if (! is_numeric($table)) {
            Inertia::flash('toast', ['type' => 'error', 'message' => 'Scan the QR on your table first.']);

            return back();
        }

        $table = (int) $table;
        $data = $request->validate([
            'guest_name' => ['nullable', 'string', 'max:80'],
            'note' => ['nullable', 'string', 'max:500'],
        ]);

        $guest = trim((string) ($data['guest_name'] ?? ''));
        $note = trim((string) ($data['note'] ?? ''));
        $label = 'Table '.$table;

        try {
            $order = $checkout->place([
                'customer_name' => $guest !== '' ? $guest : $label,
                'email' => 'table'.$table.'@liora.test',
                'phone' => $settings->get('general.phone'),
                'shipping_name' => $label,
                'shipping_phone' => $settings->get('general.phone'),
                'shipping_line1' => $label,
                'shipping_line2' => $settings->get('general.address'),
                'shipping_city' => 'Pune',
                'shipping_state' => 'Maharashtra',
                'shipping_postal_code' => '411014',
                'shipping_country' => 'India',
                'payment_method' => PaymentMethod::Cod->value,
                'notes' => trim($label.($note !== '' ? "\n".$note : '')),
            ], $request->user());
        } catch (RuntimeException $exception) {
            Inertia::flash('toast', ['type' => 'error', 'message' => $exception->getMessage()]);

            return back();
        }

        return redirect()->signedRoute('checkout.success', $order);
    }
}
