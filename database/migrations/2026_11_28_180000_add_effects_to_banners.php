<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('banners', function (Blueprint $table) {
            $table->json('effects')->nullable()->after('button_text');
            $table->string('offer_code', 40)->nullable()->after('effects');
        });

        DB::table('banners')->where('placement', 'hero')->update([
            'effects' => json_encode(['petals', 'shimmer']),
            'offer_code' => 'DAWN10',
        ]);

        $hasSecond = DB::table('banners')->where('placement', 'hero')->count() > 1;

        if (! $hasSecond) {
            DB::table('banners')->insert([
                'title' => 'The oven is on before the lane wakes.',
                'subtitle' => 'Seeded bread, butter pastry, and coffee in the Viman Nagar courtyard.',
                'image' => 'images/catalog/hero-counter.jpg',
                'link' => '/products',
                'button_text' => 'Order for pickup',
                'placement' => 'hero',
                'effects' => json_encode(['petals', 'shimmer']),
                'offer_code' => 'DAWN10',
                'sort_order' => 1,
                'is_active' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
    }

    public function down(): void
    {
        Schema::table('banners', function (Blueprint $table) {
            $table->dropColumn(['effects', 'offer_code']);
        });
    }
};
