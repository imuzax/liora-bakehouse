<?php

namespace App\Services;

use App\Models\Setting;
use App\Support\Media;
use Illuminate\Support\Facades\Cache;

final class SettingsStore
{
    public const CACHE_KEY = 'store.settings';

    /**
     * @return array<string, string>
     */
    public static function defaults(): array
    {
        return [
            'general.site_name' => 'Liora',
            'general.tagline' => 'An open courtyard cafe. Bread in the morning, cake at noon, lights after six.',
            'general.logo' => '',
            'general.email' => 'hello@liora.test',
            'general.phone' => '+91 20 4002 4418',
            'general.whatsapp' => '912040024418',
            'general.address' => '14 North Main Road, Viman Nagar, Pune 411014',
            'general.announcement' => 'Scan the QR on your table, then send the order to the kitchen. Pay when it arrives.',
            'seo.title' => 'Liora | Open courtyard cafe and bakehouse in Viman Nagar, Pune',
            'seo.description' => 'A premium open-air cafe on North Main Road, Viman Nagar. Bread, pastry, celebration cakes, and coffee under the neem. Pickup or Pune delivery.',
            'seo.keywords' => 'cafe, bakery, open cafe, Viman Nagar, Pune, sourdough, cake, coffee, courtyard',
            'seo.image' => '',
            'social.instagram' => 'https://instagram.com',
            'social.facebook' => 'https://facebook.com',
            'social.youtube' => 'https://youtube.com',
            'social.pinterest' => 'https://pinterest.com',
            'commerce.currency_symbol' => '₹',
            'commerce.currency_code' => 'INR',
            'commerce.shipping_flat' => '79',
            'commerce.free_shipping_over' => '1499',
            'commerce.tax_percent' => '0',
            'commerce.upi_id' => 'liora@upi',
            'commerce.bank_details' => "Liora Courtyard\nAccount 50100987654321\nIFSC HDFC0000456",
            'commerce.cod_enabled' => '1',
        ];
    }

    /**
     * @return array<string, string|null>
     */
    public function all(): array
    {
        /** @var array<string, string|null> $stored */
        $stored = Cache::rememberForever(self::CACHE_KEY, function (): array {
            return Setting::query()->pluck('value', 'key')->all();
        });

        return array_merge(self::defaults(), $stored);
    }

    public function get(string $key, ?string $default = null): string
    {
        $value = $this->all()[$key] ?? $default ?? '';

        return (string) $value;
    }

    /**
     * @param  array<string, string|null>  $values
     */
    public function put(array $values): void
    {
        foreach ($values as $key => $value) {
            $group = strstr($key, '.', true);
            Setting::query()->updateOrCreate(
                ['key' => $key],
                ['value' => $value, 'group' => $group !== false ? $group : 'general'],
            );
        }

        $this->forget();
    }

    public function forget(): void
    {
        Cache::forget(self::CACHE_KEY);
    }

    /**
     * @return array<string, mixed>
     */
    public function public(): array
    {
        return [
            'site_name' => $this->get('general.site_name'),
            'tagline' => $this->get('general.tagline'),
            'logo' => Media::url($this->get('general.logo') ?: null),
            'email' => $this->get('general.email'),
            'phone' => $this->get('general.phone'),
            'whatsapp' => $this->get('general.whatsapp'),
            'address' => $this->get('general.address'),
            'announcement' => $this->get('general.announcement'),
            'currency_symbol' => $this->get('commerce.currency_symbol', '₹'),
            'currency_code' => $this->get('commerce.currency_code', 'INR'),
            'free_shipping_over' => $this->get('commerce.free_shipping_over', '2499'),
            'shipping_flat' => $this->get('commerce.shipping_flat', '99'),
            'socials' => [
                'instagram' => $this->get('social.instagram'),
                'facebook' => $this->get('social.facebook'),
                'youtube' => $this->get('social.youtube'),
                'pinterest' => $this->get('social.pinterest'),
            ],
            'seo' => [
                'title' => $this->get('seo.title'),
                'description' => $this->get('seo.description'),
                'keywords' => $this->get('seo.keywords'),
                'image' => Media::url($this->get('seo.image') ?: null),
            ],
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function homepage(): array
    {
        $raw = $this->get('homepage.config');
        $decoded = json_decode($raw, true);

        $defaults = [
            'featured_title' => 'What people are buying',
            'featured_subtitle' => 'The pieces that keep leaving the shelf.',
            'collections_title' => 'Pick a room',
            'spotlight_title' => 'Neev House',
            'reels_title' => 'See it in the room',
            'offer_title' => 'Good prices right now',
            'bulk_title' => 'Ordering for a group?',
            'bulk_copy' => 'Weddings, offices, and housewarmings. Tell us how many and we will send a quote.',
            'festival_enabled' => true,
            'festival_title' => 'For the festival',
            'festival_subtitle' => 'Diyas, candles, and a few brass pieces that look right on the table.',
            'festival_effects' => ['lights', 'diyas', 'petals', 'sparkle'],
            'festival_collection_id' => null,
        ];

        if (! is_array($decoded)) {
            return $defaults;
        }

        return array_merge($defaults, $decoded);
    }
}
