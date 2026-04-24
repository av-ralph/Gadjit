<?php

require 'vendor/autoload.php';

use Illuminate\Filesystem\Filesystem;
use Illuminate\View\Compilers\BladeCompiler;

$files = new Filesystem;
$bladeCompiler = new BladeCompiler($files, __DIR__.'/storage/framework/views', __DIR__);

echo "BladeCompiler instantiated successfully\n";
