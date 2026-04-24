<?php

require __DIR__.'/vendor/autoload.php';
$app = require __DIR__.'/bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

use App\Models\Category;
use App\Models\Product;
use Illuminate\Support\Str;

// Delete ALL products first
Product::query()->delete();
echo "Deleted all products\n";

// Get categories
$electronics = Category::firstOrCreate(['slug' => 'electronics'], ['name' => 'Electronics']);
$fashion = Category::firstOrCreate(['slug' => 'fashion'], ['name' => 'Fashion']);
$home = Category::firstOrCreate(['slug' => 'home-living'], ['name' => 'Home & Living']);
$beauty = Category::firstOrCreate(['slug' => 'beauty'], ['name' => 'Beauty']);
$sports = Category::firstOrCreate(['slug' => 'sports'], ['name' => 'Sports']);

$products = [
    // Electronics (20 products with real images)
    ['name' => 'Apple iPhone 16 Pro Max 256GB', 'price' => 89990, 'image' => 'https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=800&q=80', 'description' => 'Dynamic Island, A18 Pro chip, 48MP camera system.', 'category_id' => $electronics->id],
    ['name' => 'Samsung Galaxy S24 Ultra 512GB', 'price' => 74990, 'image' => 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&q=80', 'description' => 'AI-powered smartphone with S Pen built-in.', 'category_id' => $electronics->id],
    ['name' => 'Sony WH-1000XM5 Wireless Headphones', 'price' => 19990, 'image' => 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80', 'description' => 'Industry-leading noise cancellation with Auto NC Optimizer.', 'category_id' => $electronics->id],
    ['name' => 'MacBook Pro 16-inch M3 Max', 'price' => 169990, 'image' => 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80', 'description' => 'Supercharged by M3 Max chip with up to 22 hours battery.', 'category_id' => $electronics->id],
    ['name' => 'Canon EOS R6 Mark II Body', 'price' => 129990, 'image' => 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80', 'description' => 'Full-frame mirrorless with 24.2MP sensor and IBIS.', 'category_id' => $electronics->id],
    ['name' => 'Apple iPad Pro 13-inch M4', 'price' => 79990, 'image' => 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=80', 'description' => 'Supercharged by M4 chip with Tandem OLED display.', 'category_id' => $electronics->id],
    ['name' => 'Sony PlayStation 5 Console', 'price' => 32990, 'image' => 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=800&q=80', 'description' => 'Next-gen gaming with 4K, HDR, and 120fps.', 'category_id' => $electronics->id],
    ['name' => 'Bose QuietComfort Ultra Headphones', 'price' => 22990, 'image' => 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&q=80', 'description' => 'World-class noise cancellation and immersive audio.', 'category_id' => $electronics->id],
    ['name' => 'Dell XPS 15 OLED Laptop', 'price' => 89990, 'image' => 'https://images.unsplash.com/photo-1588702547923-7093a6c3e333?w=800&q=80', 'description' => '15.6-inch OLED display with Intel Core i9.', 'category_id' => $electronics->id],
    ['name' => 'Apple Watch Ultra 2', 'price' => 44990, 'image' => 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=800&q=80', 'description' => 'The most rugged and capable Apple Watch.', 'category_id' => $electronics->id],
    ['name' => 'Sony Alpha a7 IV Camera', 'price' => 119990, 'image' => 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800&q=80', 'description' => 'Full-frame mirrorless with 33MP sensor.', 'category_id' => $electronics->id],
    ['name' => 'Nintendo Switch OLED', 'price' => 18990, 'image' => 'https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=800&q=80', 'description' => 'Vibrant 7-inch OLED screen with enhanced audio.', 'category_id' => $electronics->id],
    ['name' => 'JBL PartyBox 310 Speaker', 'price' => 14990, 'image' => 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=80', 'description' => 'Powerful party speaker with light show.', 'category_id' => $electronics->id],
    ['name' => 'LG C3 55-inch OLED TV', 'price' => 89990, 'image' => 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&q=80', 'description' => 'Self-lit OLED pixels for infinite contrast.', 'category_id' => $electronics->id],
    ['name' => 'Razer Blade 15 Gaming Laptop', 'price' => 99990, 'image' => 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800&q=80', 'description' => 'RTX 4080 with 240Hz display.', 'category_id' => $electronics->id],
    ['name' => 'Apple AirPods Pro 2nd Gen', 'price' => 14990, 'image' => 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=800&q=80', 'description' => 'Active Noise Cancellation with Adaptive Audio.', 'category_id' => $electronics->id],
    ['name' => 'Samsung Galaxy Watch 6', 'price' => 14990, 'image' => 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80', 'description' => 'Advanced health monitoring with BioActive sensor.', 'category_id' => $electronics->id],
    ['name' => 'Logitech MX Master 3S Mouse', 'price' => 4990, 'image' => 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80', 'description' => 'Ergonomic wireless mouse with silent clicks.', 'category_id' => $electronics->id],
    ['name' => 'Keychron Q1 Pro Keyboard', 'price' => 8990, 'image' => 'https://images.unsplash.com/photo-1587829741301-dc798b91a603?w=800&q=80', 'description' => 'Wireless mechanical keyboard with QMK/VIA.', 'category_id' => $electronics->id],
    ['name' => 'GoPro Hero 12 Black', 'price' => 24990, 'image' => 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&q=80', 'description' => '5.3K video with HDR and HyperSmooth 6.0.', 'category_id' => $electronics->id],

    // Fashion (15 products)
    ['name' => 'Nike Air Max 90', 'price' => 7990, 'image' => 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80', 'description' => 'Classic cushioning with iconic design.', 'category_id' => $fashion->id],
    ['name' => 'Adidas Ultraboost 23', 'price' => 8990, 'image' => 'https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?w=800&q=80', 'description' => 'Premium running shoes with Boost midsole.', 'category_id' => $fashion->id],
    ['name' => 'Ray-Ban Classic Wayfarer', 'price' => 7590, 'image' => 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80', 'description' => 'Timeless style with polarized UV protection.', 'category_id' => $fashion->id],
    ['name' => 'Nike Dri-FIT Training T-Shirt', 'price' => 1490, 'image' => 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80', 'description' => 'Lightweight moisture-wicking fabric.', 'category_id' => $fashion->id],
    ['name' => 'Converse Chuck Taylor All Star', 'price' => 3990, 'image' => 'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=800&q=80', 'description' => 'Classic canvas sneaker for everyday style.', 'category_id' => $fashion->id],
    ['name' => 'Casio G-Shock DW5600', 'price' => 4990, 'image' => 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80', 'description' => 'Shock-resistant digital watch with EL backlight.', 'category_id' => $fashion->id],
    ['name' => 'Puma RS-X Effect Sneakers', 'price' => 5490, 'image' => 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&q=80', 'description' => 'Bold design with running system technology.', 'category_id' => $fashion->id],
    ['name' => 'Levis 501 Original Fit Jeans', 'price' => 3990, 'image' => 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=80', 'description' => 'Classic straight leg jeans.', 'category_id' => $fashion->id],
    ['name' => 'The North Face Borealis Backpack', 'price' => 6990, 'image' => 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80', 'description' => 'Classic backpack with laptop compartment.', 'category_id' => $fashion->id],
    ['name' => 'Nike Pro Leggings High-Rise', 'price' => 2990, 'image' => 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=800&q=80', 'description' => 'Compression fit with Dri-FIT technology.', 'category_id' => $fashion->id],
    ['name' => 'H&M Cotton T-Shirt', 'price' => 590, 'image' => 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80', 'description' => 'Soft cotton basic tee.', 'category_id' => $fashion->id],
    ['name' => 'Zara Leather Belt', 'price' => 1590, 'image' => 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80', 'description' => 'Genuine leather dress belt.', 'category_id' => $fashion->id],
    ['name' => 'Uniqlo Ultra Light Down Jacket', 'price' => 3990, 'image' => 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80', 'description' => 'Warm and lightweight packable jacket.', 'category_id' => $fashion->id],
    ['name' => 'Oakley Holbrook Sunglasses', 'price' => 4990, 'image' => 'https://images.unsplash.com/photo-1577803645773-f96470509666?w=800&q=80', 'description' => 'Modern classic sunglasses with Prizm lenses.', 'category_id' => $fashion->id],
    ['name' => 'Fitbit Charge 5 Tracker', 'price' => 6990, 'image' => 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=800&q=80', 'description' => 'Advanced health and fitness tracker.', 'category_id' => $fashion->id],

    // Home & Living (10 products)
    ['name' => 'Instant Pot Duo 7-in-1', 'price' => 6490, 'image' => 'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=800&q=80', 'description' => 'Multi-cooker with pressure cook, slow cook, and more.', 'category_id' => $home->id],
    ['name' => 'Dyson V15 Detect Vacuum', 'price' => 34990, 'image' => 'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=800&q=80', 'description' => 'Laser reveals dust with piezo sensor counting.', 'category_id' => $home->id],
    ['name' => 'Philips Hue Starter Kit', 'price' => 3990, 'image' => 'https://images.unsplash.com/photo-1558089687-f282ffcbc126?w=800&q=80', 'description' => 'WiFi smart bulb with 16 million colors.', 'category_id' => $home->id],
    ['name' => 'IKEA MALM Bed Frame Queen', 'price' => 12990, 'image' => 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80', 'description' => 'Modern bed frame with storage boxes.', 'category_id' => $home->id],
    ['name' => 'Nespresso Vertuo Coffee Machine', 'price' => 8990, 'image' => 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=800&q=80', 'description' => 'Premium coffee with centrifusion technology.', 'category_id' => $home->id],
    ['name' => 'Dyson Airwrap Complete', 'price' => 29990, 'image' => 'https://images.unsplash.com/photo-1520512202625-2dd3c6e3d6e5?w=800&q=80', 'description' => 'Multi-styler for curly, wavy, and straight hair.', 'category_id' => $home->id],
    ['name' => 'Cuisinart Stand Mixer', 'price' => 9990, 'image' => 'https://images.unsplash.com/photo-1594385208974-2e75f8d7bb48?w=800&q=80', 'description' => 'Professional stand mixer with multiple attachments.', 'category_id' => $home->id],
    ['name' => 'Xiaomi Smart Home Hub', 'price' => 2990, 'image' => 'https://images.unsplash.com/photo-1558089687-f282ffcbc126?w=800&q=80', 'description' => 'Smart home control center with voice assistant.', 'category_id' => $home->id],
    ['name' => 'IKEA FRIHETEN Sofa Bed', 'price' => 14990, 'image' => 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80', 'description' => 'Convertible sofa bed with storage.', 'category_id' => $home->id],
    ['name' => 'Coway Airmega Air Purifier', 'price' => 12990, 'image' => 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=80', 'description' => 'HEPA air purifier with smart sensors.', 'category_id' => $home->id],

    // Beauty (10 products)
    ['name' => 'COSRX Snail Mucin 96 Essence', 'price' => 1090, 'image' => 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80', 'description' => 'Hydrating essence with 96% snail secretion.', 'category_id' => $beauty->id],
    ['name' => 'Laneige Lip Sleeping Mask', 'price' => 850, 'image' => 'https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?w=800&q=80', 'description' => 'Overnight lip mask with vitamin C.', 'category_id' => $beauty->id],
    ['name' => 'The Ordinary Niacinamide 10%', 'price' => 690, 'image' => 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80', 'description' => 'Oil control serum with zinc PCA.', 'category_id' => $beauty->id],
    ['name' => 'SK-II Facial Treatment Essence', 'price' => 5990, 'image' => 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=800&q=80', 'description' => 'Pitera-rich essence for radiant skin.', 'category_id' => $beauty->id],
    ['name' => 'La Roche-Posay Sunscreen SPF50', 'price' => 1490, 'image' => 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&q=80', 'description' => 'UVA/UVB protection for sensitive skin.', 'category_id' => $beauty->id],
    ['name' => 'CeraVe Moisturizing Cream', 'price' => 890, 'image' => 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=800&q=80', 'description' => 'Ceramides and hyaluronic acid for hydration.', 'category_id' => $beauty->id],
    ['name' => 'Paulas Choice BHA Exfoliant', 'price' => 1890, 'image' => 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=800&q=80', 'description' => '2% salicylic acid exfoliant for smooth skin.', 'category_id' => $beauty->id],
    ['name' => 'Olaplex No. 3 Hair Perfector', 'price' => 1590, 'image' => 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=800&q=80', 'description' => 'Hair repair treatment for damaged hair.', 'category_id' => $beauty->id],
    ['name' => 'Glossier Cloud Paint', 'price' => 990, 'image' => 'https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?w=800&q=80', 'description' => 'Dewy blush with buildable coverage.', 'category_id' => $beauty->id],
    ['name' => 'Fenty Beauty Lip Gloss', 'price' => 1190, 'image' => 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800&q=80', 'description' => 'Non-sticky gloss with vitamin E.', 'category_id' => $beauty->id],

    // Sports (10 products)
    ['name' => 'Wilson NBA Official Game Ball', 'price' => 2590, 'image' => 'https://images.unsplash.com/photo-1519861531473-9200262188bf?w=800&q=80', 'description' => 'Official size indoor/outdoor basketball.', 'category_id' => $sports->id],
    ['name' => 'Yonex Astrox 77 Badminton Racket', 'price' => 6490, 'image' => 'https://images.unsplash.com/photo-1617083277666-07336087955b?w=800&q=80', 'description' => 'Rotational generator for explosive power.', 'category_id' => $sports->id],
    ['name' => 'Titan Sports Yoga Mat', 'price' => 1290, 'image' => 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&q=80', 'description' => 'Non-slip eco-friendly mat with carrying strap.', 'category_id' => $sports->id],
    ['name' => 'Nike Metcon 9 Training Shoes', 'price' => 6990, 'image' => 'https://images.unsplash.com/photo-1517836376193-04bb21a1d354?w=800&q=80', 'description' => 'Durable training shoes for cross training.', 'category_id' => $sports->id],
    ['name' => 'Under Armour Compression Shirt', 'price' => 1990, 'image' => 'https://images.unsplash.com/photo-1518457384555-27247d8d6a3c?w=800&q=80', 'description' => 'Moisture-wicking compression fit.', 'category_id' => $sports->id],
    ['name' => 'Speedo Vanquisher 2.0 Goggles', 'price' => 990, 'image' => 'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=800&q=80', 'description' => 'Fog-free swimming goggles.', 'category_id' => $sports->id],
    ['name' => 'Titleist Pro V1 Golf Balls', 'price' => 2590, 'image' => 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=800&q=80', 'description' => 'Premium golf balls for distance and control.', 'category_id' => $sports->id],
    ['name' => 'Babolat Pure Drive Tennis Racket', 'price' => 8990, 'image' => 'https://images.unsplash.com/photo-1617083874213-10cb3fcdb237?w=800&q=80', 'description' => 'Power and spin for aggressive players.', 'category_id' => $sports->id],
    ['name' => 'Nike Pro HIIT Shorts', 'price' => 2490, 'image' => 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80', 'description' => 'Lightweight shorts for high-intensity training.', 'category_id' => $sports->id],
    ['name' => 'Theragun Mini Massage Gun', 'price' => 9990, 'image' => 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80', 'description' => 'Portable percussion massage device.', 'category_id' => $sports->id],
];

foreach ($products as $p) {
    Product::create([
        'name' => $p['name'],
        'slug' => Str::slug($p['name']),
        'description' => $p['description'],
        'price' => $p['price'],
        'image' => $p['image'],
        'category_id' => $p['category_id'],
        'stock_quantity' => rand(10, 100),
        'status' => 'active',
    ]);
}

echo 'Created '.Product::count()." products with real Unsplash images!\n";
