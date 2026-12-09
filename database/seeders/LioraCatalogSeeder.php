<?php

namespace Database\Seeders;

use App\Models\Banner;
use App\Models\Brand;
use App\Models\CatalogCollection;
use App\Models\Category;
use App\Models\ContentPage;
use App\Models\Coupon;
use App\Models\Product;
use App\Models\Review;
use App\Models\User;
use App\Services\SettingsStore;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use RuntimeException;

class LioraCatalogSeeder extends Seeder
{
    public function run(): void
    {
        $settings = app(SettingsStore::class);
        $settings->put(SettingsStore::defaults());

        DB::table('reviews')->delete();
        DB::table('wishlists')->delete();
        DB::table('collection_product')->delete();
        DB::table('product_images')->delete();
        DB::table('product_variants')->delete();
        DB::table('order_items')->update(['product_id' => null, 'variant_id' => null]);
        DB::table('reels')->update(['product_id' => null]);
        DB::table('products')->delete();
        DB::table('collections')->delete();
        DB::table('categories')->delete();
        DB::table('brands')->delete();
        DB::table('banners')->delete();
        DB::table('coupons')->delete();
        DB::table('pages')->delete();

        if (! User::query()->where('email', 'admin@liora.test')->exists()) {
            User::factory()->create([
                'name' => 'Anjali Deshmukh',
                'email' => 'admin@liora.test',
                'phone' => '912040024418',
                'role' => 'admin',
            ]);
            User::factory()->create([
                'name' => 'Rohan Mehta',
                'email' => 'staff@liora.test',
                'role' => 'staff',
            ]);
            User::factory()->create([
                'name' => 'Meera Shah',
                'email' => 'customer@liora.test',
                'phone' => '9810012345',
                'role' => 'customer',
            ]);
        }

        $brands = [
            'oven' => Brand::query()->create([
                'name' => 'Liora Oven',
                'slug' => 'liora-oven',
                'description' => 'Bread and butter pastry from the Viman Nagar oven.',
                'is_active' => true,
                'is_featured' => true,
                'sort_order' => 0,
            ]),
            'atelier' => Brand::query()->create([
                'name' => 'Sunday Atelier',
                'slug' => 'sunday-atelier',
                'description' => 'Cakes, slices, and the sweets finished after the bread is out.',
                'is_active' => true,
                'is_featured' => true,
                'sort_order' => 1,
            ]),
            'coffee' => Brand::query()->create([
                'name' => 'Courtyard Coffee',
                'slug' => 'courtyard-coffee',
                'description' => 'Espresso, milk drinks, and chai from the same counter.',
                'is_active' => true,
                'is_featured' => false,
                'sort_order' => 2,
            ]),
        ];

        $departments = [
            ['Bread', 'bread', 'sourdough.jpg', [
                ['Boules', 'boules'],
                ['Sandwich loaves', 'sandwich-loaves'],
                ['Baguettes', 'baguettes'],
            ]],
            ['Pastry', 'pastry', 'brioche.jpg', [
                ['Croissants', 'croissants'],
                ['Morning buns', 'morning-buns'],
            ]],
            ['Cakes', 'cakes', 'hero-cakes.jpg', [
                ['Whole cakes', 'whole-cakes'],
                ['Slices & pies', 'slices'],
            ]],
            ['Cookies', 'cookies', 'choc-chip.jpg', [
                ['Biscuits', 'biscuits'],
                ['Small sweets', 'small-sweets'],
            ]],
            ['Coffee', 'coffee', 'cappuccino.jpg', [
                ['Cups', 'cups'],
                ['Beans', 'beans'],
            ]],
            ['Boxes', 'boxes', 'pain-chocolat.jpg', [
                ['Trays', 'trays'],
                ['Tins', 'tins'],
            ]],
        ];

        $categoryIds = [];

        foreach ($departments as $index => [$name, $slug, $image, $children]) {
            $parent = Category::query()->create([
                'name' => $name,
                'slug' => $slug,
                'image' => 'images/catalog/'.$image,
                'description' => $name.' from the Viman Nagar courtyard.',
                'is_active' => true,
                'sort_order' => $index,
                'meta_title' => $name.' | Liora',
                'meta_description' => 'Order '.$name.' from Liora in Viman Nagar.',
            ]);
            $categoryIds[$slug] = $parent->id;

            foreach ($children as $childIndex => [$childName, $childSlug]) {
                $child = Category::query()->create([
                    'parent_id' => $parent->id,
                    'name' => $childName,
                    'slug' => $childSlug,
                    'image' => 'images/catalog/'.$image,
                    'description' => $childName.' from the courtyard cafe.',
                    'is_active' => true,
                    'sort_order' => $childIndex,
                    'meta_title' => $childName.' | Liora',
                    'meta_description' => 'Order '.$childName.' from Liora in Viman Nagar.',
                ]);
                $categoryIds[$childSlug] = $child->id;
            }
        }

        $sealed = ['tins', 'beans'];

        $products = [
            ['Seeded Boule', 'boules', 'oven', 'sourdough.jpg', 320, 390, true, 'A round loaf with sunflower and sesame on the crust. Baked this morning.', [['500 g', 320, 390], ['800 g', 460, 540]]],
            ['Scored Country Loaf', 'boules', 'oven', 'focaccia.jpg', 280, null, true, 'A flour-dusted round with a deep score. Good with butter, better toasted tomorrow.', []],
            ['Seeded Sandwich Loaf', 'sandwich-loaves', 'oven', 'country-loaf.jpg', 240, null, false, 'A soft seeded loaf, already sliced for the table.', []],
            ['Morning Baguette', 'baguettes', 'oven', 'baguette.jpg', 150, null, false, 'A crackling baguette from the first bake. Best before lunch.', []],
            ['Butter Croissant', 'croissants', 'oven', 'brioche.jpg', 180, 220, true, 'All butter, laminated yesterday, baked this morning.', []],
            ['Sugar Croissant', 'croissants', 'oven', 'croissant.jpg', 200, 240, true, 'The same dough, finished with a snowfall of sugar.', []],
            ['Cinnamon Morning Roll', 'morning-buns', 'oven', 'almond-croissant.jpg', 230, 270, true, 'A spiral of cinnamon sugar, glazed while it is still warm.', []],
            ['Black Forest Layer', 'whole-cakes', 'atelier', 'chocolate-cake.jpg', 1850, 2300, true, 'Dark chocolate sponge, cream, cherries, and a gloss of ganache. Order a day ahead for a whole cake.', [['6 inch', 1850, 2300], ['8 inch', 2650, 3200]]],
            ['Celebration Chocolate', 'whole-cakes', 'atelier', 'hero-cakes.jpg', 2400, 2900, true, 'Chocolate buttercream, a drip of ganache, and rosettes on top. Give us a day.', [['6 inch', 2400, 2900], ['8 inch', 3400, 4100]]],
            ['Sprinkle Party Cake', 'whole-cakes', 'atelier', 'carrot-cake.jpg', 2100, null, false, 'Vanilla sponge, pink frosting, and a generous coat of sprinkles. A day ahead, please.', []],
            ['Raspberry Pistachio Slice', 'slices', 'atelier', 'lemon-cake.jpg', 340, null, true, 'One slice of pistachio sponge, raspberry cream, and fresh raspberries.', []],
            ['Blueberry Cheesecake Slice', 'slices', 'atelier', 'cheesecake.jpg', 360, 420, false, 'A baked cheesecake slice under a blueberry gloss.', []],
            ['Berry Lattice Pie', 'slices', 'atelier', 'tart.jpg', 980, 1200, false, 'A small lattice pie of berries. Enough for four at the table.', []],
            ['Sea Salt Chocolate Chip', 'biscuits', 'oven', 'choc-chip.jpg', 90, 120, true, 'One thick cookie, baked until the middle is still soft. Salt on top.', []],
            ['Chocolate Brownie', 'small-sweets', 'atelier', 'brownie.jpg', 180, 220, true, 'A dense square, finished with a thread of chocolate.', []],
            ['Macaron Box', 'tins', 'atelier', 'macaron.jpg', 640, 780, true, 'A sealed box of mixed macarons. Shells in vanilla, rose, pistachio, and cocoa.', [['Box of 6', 360, 440], ['Box of 12', 640, 780]]],
            ['Cappuccino', 'cups', 'coffee', 'cappuccino.jpg', 220, null, true, 'Two shots and hot milk, poured when you order it.', [['Small', 220, null], ['Large', 280, null]]],
            ['Iced Latte', 'cups', 'coffee', 'latte.jpg', 260, null, false, 'Espresso over ice, with cold milk.', [['Small', 260, null], ['Large', 320, null]]],
            ['Courtyard Chai', 'cups', 'coffee', 'chai.jpg', 150, null, false, 'Black tea, ginger, and milk, made on the counter.', []],
            ['Courtyard Coffee Beans', 'beans', 'coffee', 'filter.jpg', 480, null, false, '250 g of the beans we pull on the bar. Sealed bag.', []],
            ['Vanilla Sprinkle Cupcake', 'small-sweets', 'atelier', 'morning-box.jpg', 160, null, false, 'Vanilla sponge, pale frosting, and sprinkles around the edge.', []],
            ['Croissant Tray', 'trays', 'oven', 'pain-chocolat.jpg', 1280, 1520, true, 'Eight butter croissants on a tray. For a table, an office, or breakfast at home.', []],
        ];

        $saved = [];

        foreach ($products as $index => [$name, $category, $brand, $image, $price, $compare, $featured, $short, $variants]) {
            if (! array_key_exists($category, $categoryIds)) {
                throw new RuntimeException('Unknown category '.$category);
            }

            $returnable = in_array($category, $sealed, true);
            $returnLine = $returnable
                ? 'A sealed box can go back within 7 days if it has not been opened.'
                : 'This is made for the table, so it is not taken back once it is served.';

            $product = Product::query()->create([
                'category_id' => $categoryIds[$category],
                'brand_id' => $brands[$brand]->id,
                'name' => $name,
                'slug' => Str::slug($name),
                'sku' => 'LB-'.str_pad((string) ($index + 1), 3, '0', STR_PAD_LEFT),
                'short_description' => $short,
                'description' => '<p>'.$short.'</p><p>Ordered from the table and brought out by the kitchen. '.$returnLine.' A note on the order is enough if you want a name on a cake.</p>',
                'price' => $price,
                'compare_price' => $compare,
                'stock' => 24,
                'track_stock' => true,
                'is_active' => true,
                'is_featured' => $featured,
                'is_returnable' => $returnable,
                'meta_title' => $name.' | Liora',
                'meta_description' => $short,
            ]);
            $product->images()->create([
                'path' => 'images/catalog/'.$image,
                'alt' => $name,
                'is_primary' => true,
                'sort_order' => 0,
            ]);

            foreach ($variants as $order => $variant) {
                [$label, $variantPrice, $variantCompare] = $variant;
                $product->variants()->create([
                    'sku' => $product->sku.'-'.Str::upper(Str::slug($label, '')),
                    'name' => $label,
                    'size' => $label,
                    'price' => $variantPrice ?? $price,
                    'compare_price' => $variantCompare,
                    'stock' => 12,
                    'is_active' => true,
                    'sort_order' => $order,
                ]);
            }

            $product->syncFromVariants();
            $saved[$name] = $product;
        }

        $this->collection('The bread shelf', 'the-bread-shelf', 'room', 'sourdough.jpg', 'Boules, a sliced loaf, and the morning baguette.', [
            'Seeded Boule', 'Scored Country Loaf', 'Seeded Sandwich Loaf', 'Morning Baguette',
        ], $saved, 0);
        $this->collection('The pastry case', 'the-pastry-case', 'room', 'pain-chocolat.jpg', 'Butter, sugar, and cinnamon. Baked once, sold until gone.', [
            'Butter Croissant', 'Sugar Croissant', 'Cinnamon Morning Roll', 'Croissant Tray',
        ], $saved, 1);
        $this->collection('The cake table', 'the-cake-table', 'room', 'hero-cakes.jpg', 'Whole cakes, a slice, and a berry pie.', [
            'Black Forest Layer', 'Celebration Chocolate', 'Sprinkle Party Cake', 'Raspberry Pistachio Slice', 'Blueberry Cheesecake Slice', 'Berry Lattice Pie',
        ], $saved, 2);
        $this->collection('Coffee hour', 'coffee-hour', 'room', 'hero-coffee.jpg', 'Cups from the bar, and a bag of the same beans.', [
            'Cappuccino', 'Iced Latte', 'Courtyard Chai', 'Courtyard Coffee Beans',
        ], $saved, 3);
        $this->collection('Under ₹299', 'under-299', 'offer', 'choc-chip.jpg', 'A bun, a cookie, a cup. All under ₹299.', [
            'Morning Baguette', 'Sea Salt Chocolate Chip', 'Vanilla Sprinkle Cupcake', 'Courtyard Chai', 'Butter Croissant', 'Chocolate Brownie',
        ], $saved, 4);

        Banner::query()->create([
            'title' => 'The oven is on before the lane wakes.',
            'subtitle' => 'Seeded bread, butter pastry, and coffee in an open courtyard on North Main Road. Pickup at the gate, or we send it across Pune.',
            'image' => 'images/catalog/pain-chocolat.jpg',
            'link' => '/products',
            'button_text' => 'Order for pickup',
            'effects' => ['petals', 'shimmer'],
            'offer_code' => 'DAWN10',
            'placement' => 'hero',
            'is_active' => true,
            'sort_order' => 0,
        ]);
        Banner::query()->create([
            'title' => 'Sunday cakes, on the stand by noon.',
            'subtitle' => 'Black Forest, a celebration chocolate, and slices cut when you ask.',
            'image' => 'images/catalog/hero-cakes.jpg',
            'link' => '/products?category=cakes',
            'button_text' => 'See the cakes',
            'effects' => ['sparkle'],
            'placement' => 'hero',
            'is_active' => true,
            'sort_order' => 1,
        ]);
        Banner::query()->create([
            'title' => 'Coffee until the last tray.',
            'subtitle' => 'Cappuccino, iced latte, and chai. Tables under the neem, no reservation needed.',
            'image' => 'images/catalog/hero-coffee.jpg',
            'link' => '/products?category=coffee',
            'button_text' => 'See the coffee',
            'effects' => ['shimmer'],
            'placement' => 'hero',
            'is_active' => true,
            'sort_order' => 2,
        ]);
        Banner::query()->create([
            'title' => 'Start with the bread.',
            'subtitle' => 'A seeded boule, a scored country loaf, and baguettes from the first bake.',
            'image' => 'images/catalog/sourdough.jpg',
            'link' => '/products?category=bread',
            'button_text' => 'Shop bread',
            'placement' => 'promo',
            'is_active' => true,
            'sort_order' => 3,
        ]);
        Banner::query()->create([
            'title' => 'Something for the table.',
            'subtitle' => 'Whole cakes finished in the afternoon. Give us a day for a celebration size.',
            'image' => 'images/catalog/chocolate-cake.jpg',
            'link' => '/products?category=cakes',
            'button_text' => 'Shop cakes',
            'placement' => 'mid',
            'is_active' => true,
            'sort_order' => 4,
        ]);

        Coupon::query()->create([
            'code' => 'DAWN10',
            'type' => 'percent',
            'value' => 10,
            'min_order' => 699,
            'max_discount' => 400,
            'is_active' => true,
            'description' => '10% off when your order is over ₹699, up to ₹400.',
        ]);
        Coupon::query()->create([
            'code' => 'SUNDAY400',
            'type' => 'flat',
            'value' => 400,
            'min_order' => 1800,
            'is_active' => true,
            'description' => '₹400 off orders over ₹1,800.',
        ]);

        Review::query()->create([
            'product_id' => $this->savedProduct($saved, 'Seeded Boule')->id,
            'name' => 'Meera S.',
            'email' => 'meera@example.com',
            'rating' => 5,
            'title' => 'Still warm at the door',
            'body' => 'Picked up the 500 g loaf just after eight. The crust crackled and the crumb was open. We finished it by dinner.',
            'is_approved' => true,
        ]);
        Review::query()->create([
            'product_id' => $this->savedProduct($saved, 'Butter Croissant')->id,
            'name' => 'Arjun P.',
            'email' => 'arjun@example.com',
            'rating' => 5,
            'title' => 'Proper layers',
            'body' => 'Buttery without being greasy. I took two and a cappuccino for the window seat.',
            'is_approved' => true,
        ]);
        Review::query()->create([
            'product_id' => $this->savedProduct($saved, 'Celebration Chocolate')->id,
            'name' => 'Nisha K.',
            'email' => 'nisha@example.com',
            'rating' => 5,
            'title' => 'The 6 inch was enough',
            'body' => 'Ordered on Friday for Saturday lunch in Koregaon Park. The ganache set, the sponge was moist, and it arrived without a smear.',
            'is_approved' => true,
        ]);

        foreach (require __DIR__.'/data/liora_pages.php' as $page) {
            ContentPage::query()->create($page);
        }

        $featuredIds = collect($saved)->filter(fn (Product $product): bool => $product->is_featured)->pluck('id')->values();

        $settings->put([
            'homepage.config' => json_encode([
                'featured_title' => 'On the counter today',
                'featured_subtitle' => 'What came out of the oven this morning.',
                'collections_title' => 'Pick a counter',
                'spotlight_title' => 'Liora Oven',
                'reels_title' => 'From the oven',
                'offer_title' => 'Small things, still warm',
                'bulk_title' => 'Catering for a table',
                'bulk_copy' => 'Offices, weddings, and Sunday lunch. Tell us the tray, the cake, and the time.',
                'festival_enabled' => false,
                'festival_title' => '',
                'festival_subtitle' => '',
                'featured_product_ids' => $featuredIds,
                'spotlight_brand_id' => $brands['oven']->id,
            ], JSON_THROW_ON_ERROR),
        ]);
    }

    /**
     * @param  list<string>  $names
     * @param  array<string, Product>  $saved
     */
    private function collection(string $name, string $slug, string $type, string $image, string $description, array $names, array $saved, int $order): void
    {
        $collection = CatalogCollection::query()->create([
            'name' => $name,
            'slug' => $slug,
            'type' => $type,
            'description' => $description,
            'image' => 'images/catalog/'.$image,
            'is_active' => true,
            'is_featured' => true,
            'sort_order' => $order,
            'meta_title' => $name.' | Liora',
            'meta_description' => $description,
        ]);

        $sync = [];

        foreach ($names as $index => $productName) {
            $sync[$this->savedProduct($saved, $productName)->id] = ['sort_order' => $index];
        }

        $collection->products()->sync($sync);
    }

    /**
     * @param  array<string, Product>  $saved
     */
    private function savedProduct(array $saved, string $name): Product
    {
        if (! array_key_exists($name, $saved)) {
            throw new RuntimeException('Missing product '.$name);
        }

        return $saved[$name];
    }
}
