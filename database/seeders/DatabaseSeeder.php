<?php

namespace Database\Seeders;

use App\Models\Category;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use App\Models\Product;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Admin User
        User::firstOrCreate(
            ['email' => 'admin@example.com'],
            [
                'name' => 'Admin User',
                'password' => bcrypt('password'),
                'role' => 'admin',
            ]
        );

        // Customer User
        User::firstOrCreate(
            ['email' => 'customer@example.com'],
            [
                'name' => 'Customer User',
                'password' => bcrypt('password'),
                'role' => 'customer',
            ]
        );

        // Categories
        $categories = collect([
            ['name' => 'Electronics', 'slug' => 'electronics'],
            ['name' => 'Fashion', 'slug' => 'fashion'],
            ['name' => 'Home & Living', 'slug' => 'home-living'],
            ['name' => 'Beauty', 'slug' => 'beauty'],
            ['name' => 'Sports', 'slug' => 'sports'],
        ])->map(fn ($cat) => Category::firstOrCreate(['slug' => $cat['slug']], $cat))
            ->keyBy('name');

        // Realistic Products with high-quality Unsplash images
        $catalog = [
            'Electronics' => [
                ['name' => 'Apple iPhone 14 Pro Max 256GB', 'price' => 79990, 'image' => 'https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?auto=format&fit=crop&q=80&w=1200', 'description' => 'Dynamic Island, A17 Pro chip, 48MP camera system.'],
                ['name' => 'Samsung Galaxy S24 Ultra 512GB', 'price' => 74990, 'image' => 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&q=80&w=1200', 'description' => 'AI-powered smartphone with S Pen built-in.'],
                ['name' => 'Sony WH-1000XM5 Wireless Headphones', 'price' => 19990, 'image' => 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=1200', 'description' => 'Industry-leading noise cancellation with Auto NC Optimizer.'],
                ['name' => 'MacBook Pro 14-inch M3 Pro', 'price' => 114990, 'image' => 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=1200', 'description' => 'Supercharged by M3 Pro chip with up to 18 hours battery.'],
                ['name' => 'Canon EOS R6 Mark II Body', 'price' => 129990, 'image' => 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=1200', 'description' => 'Full-frame mirrorless with 24.2MP sensor and IBIS.'],
                ['name' => 'Apple iPad Pro 12.9-inch M2', 'price' => 69990, 'image' => 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=1200', 'description' => 'Supercharged by M2 chip with Liquid Retina XDR display.'],
                ['name' => 'Sony PlayStation 5 Console', 'price' => 32990, 'image' => 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&q=80&w=1200', 'description' => 'Next-gen gaming with 4K, HDR, and 120fps.'],
                ['name' => 'Bose QuietComfort Ultra Headphones', 'price' => 22990, 'image' => 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&q=80&w=1200', 'description' => 'World-class noise cancellation and immersive audio.'],
                ['name' => 'Dell XPS 15 OLED Laptop', 'price' => 89990, 'image' => 'https://images.unsplash.com/photo-1588702547923-7093a6c3e333?auto=format&fit=crop&q=80&w=1200', 'description' => '15.6-inch OLED display with 13th Gen Intel Core.'],
                ['name' => 'Apple Watch Ultra 2', 'price' => 44990, 'image' => 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&q=80&w=1200', 'description' => 'The most rugged and capable Apple Watch.'],
            ],
            'Fashion' => [
                ['name' => 'Nike Air Max 270 React', 'price' => 7990, 'image' => 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=1200', 'description' => 'Iconic cushioning with React foam for all-day comfort.'],
                ['name' => 'Adidas Ultraboost 23', 'price' => 8990, 'image' => 'https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&q=80&w=1200', 'description' => 'Premium running shoes with Boost midsole technology.'],
                ['name' => 'Ray-Ban Classic Wayfarer', 'price' => 7590, 'image' => 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=1200', 'description' => 'Timeless style with polarized UV protection lenses.'],
                ['name' => 'Nike Dri-FIT Training T-Shirt', 'price' => 1490, 'image' => 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=1200', 'description' => 'Lightweight moisture-wicking fabric for workouts.'],
                ['name' => 'Converse Chuck Taylor All Star', 'price' => 3990, 'image' => 'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&q=80&w=1200', 'description' => 'Classic canvas sneaker for everyday style.'],
                ['name' => 'Casio G-Shock DW5600', 'price' => 4990, 'image' => 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=1200', 'description' => 'Shock-resistant digital watch with EL backlight.'],
            ],
            'Home & Living' => [
                ['name' => 'Instant Pot Duo 7-in-1', 'price' => 6490, 'image' => 'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&q=80&w=1200', 'description' => 'Multi-cooker with pressure cook, slow cook, and more.'],
                ['name' => 'Dyson V15 Detect Vacuum', 'price' => 34990, 'image' => 'https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&q=80&w=1200', 'description' => 'Laser reveals dust with piezo sensor counting.'],
                ['name' => 'Philips Hue Smart Bulb Starter', 'price' => 3990, 'image' => 'https://images.unsplash.com/photo-1558089687-f282ffcbc126?auto=format&fit=crop&q=80&w=1200', 'description' => 'WiFi smart bulb with 16 million colors.'],
                ['name' => 'IKEA MALM Bed Frame Queen', 'price' => 12990, 'image' => 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=1200', 'description' => 'Modern bed frame with storage boxes underneath.'],
                ['name' => 'Nespresso Vertuo Coffee Machine', 'price' => 8990, 'image' => 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&q=80&w=1200', 'description' => 'Premium coffee maker with centrifusion technology.'],
            ],
            'Beauty' => [
                ['name' => 'COSRX Snail Mucin 96 Essence', 'price' => 1090, 'image' => 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=1200', 'description' => 'Hydrating essence with 96% snail secretion filtrate.'],
                ['name' => 'Laneige Lip Sleeping Mask', 'price' => 850, 'image' => 'https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?auto=format&fit=crop&q=80&w=1200', 'description' => 'Overnight lip mask with vitamin C and antioxidants.'],
                ['name' => 'The Ordinary Niacinamide 10%', 'price' => 690, 'image' => 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=1200', 'description' => 'Oil control serum with zinc PCA for blemishes.'],
                ['name' => 'SK-II Facial Treatment Essence', 'price' => 5990, 'image' => 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&q=80&w=1200', 'description' => 'Pitera-rich essence for radiant skin.'],
            ],
            'Sports' => [
                ['name' => 'Wilson NBA Official Game Ball', 'price' => 2590, 'image' => 'https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&q=80&w=1200', 'description' => 'Official size and weight indoor/outdoor basketball.'],
                ['name' => 'Yonex Astrox 77 Badminton Racket', 'price' => 6490, 'image' => 'https://images.unsplash.com/photo-1617083277666-07336087955b?auto=format&fit=crop&q=80&w=1200', 'description' => 'Rotational generator system for explosive power.'],
                ['name' => 'Nike Pro Leggings High-Rise', 'price' => 2990, 'image' => 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&q=80&w=1200', 'description' => 'Compression fit with Dri-FIT technology.'],
                ['name' => 'Titan Sports Yoga Mat', 'price' => 1290, 'image' => 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&q=80&w=1200', 'description' => 'Non-slip eco-friendly mat with carrying strap.'],
            ],
        ];

        foreach ($catalog as $categoryName => $products) {
            $category = $categories[$categoryName];
            foreach ($products as $p) {
                Product::updateOrCreate(
                    ['slug' => Str::slug($p['name'])],
                    [
                        'category_id' => $category->id,
                        'name' => $p['name'],
                        'slug' => Str::slug($p['name']),
                        'description' => $p['description'],
                        'price' => $p['price'],
                        'stock_quantity' => rand(10, 100),
                        'image' => $p['image'],
                        'status' => 'active',
                    ]
                );
            }
        }
    }
}
