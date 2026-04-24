<?php

require __DIR__.'/vendor/autoload.php';
$app = require __DIR__.'/bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

$products = App\Models\Product::all();
foreach ($products as $p) {
    echo $p->name.' | '.($p->image ? 'Has Image' : 'NO IMAGE')."\n";
}
echo "\nTotal: ".$products->count()." products\n";
