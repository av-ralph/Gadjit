import type { InertiaLinkProps } from '@inertiajs/react';
import { clsx } from 'clsx';
import type { ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function toUrl(url: NonNullable<InertiaLinkProps['href']>): string {
    return typeof url === 'string' ? url : url.url;
}

export function formatPHP(amount: number) {
    return new Intl.NumberFormat('en-PH', {
        style: 'currency',
        currency: 'PHP',
    }).format(amount);
}

export function getImageSrc(image?: string | null): string {
    if (!image) return '';
    const lower = image.toLowerCase();
    if (lower.startsWith('http://') || lower.startsWith('https://')) {
        return image;
    }
    return `/storage/${image}`;
}

export function getProductElectronicsImage(product: {
    id: number;
    name?: string;
    slug?: string;
    category?: { slug?: string; name?: string };
}): string {
    const name = (product.name || '').toLowerCase();
    const slug = (product.slug || '').toLowerCase();
    const cat = (
        product.category?.slug ||
        product.category?.name ||
        ''
    ).toLowerCase();
    const text = `${name} ${slug} ${cat}`;

    // Apple Products
    if (/macbook|mac book|apple laptop/.test(text)) {
        return 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80';
    }
    if (/iphone|apple phone|smartphone/.test(text)) {
        return 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=800&q=80';
    }
    if (/ipad|tablet|apple tablet/.test(text)) {
        return 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=80';
    }
    if (/airpods|apple earbuds/.test(text)) {
        return 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=800&q=80';
    }
    if (/apple watch|smart watch|watch/.test(text)) {
        return 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=800&q=80';
    }
    if (/imac|apple desktop/.test(text)) {
        return 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80';
    }

    // Samsung Products
    if (/samsung galaxy|galaxy phone/.test(text)) {
        return 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&q=80';
    }
    if (/samsung tablet|galaxy tab/.test(text)) {
        return 'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=800&q=80';
    }

    // Laptops & Computers
    if (/laptop|notebook|computer|pc/.test(text)) {
        const laptopImages = [
            'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80',
            'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80',
            'https://images.unsplash.com/photo-1588702547923-7093a6c3e333?w=800&q=80',
            'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800&q=80',
        ];
        return laptopImages[product.id % laptopImages.length];
    }

    // Headphones & Audio
    if (/headphone|headphones|earphone/.test(text)) {
        const headphoneImages = [
            'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
            'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&q=80',
            'https://images.unsplash.com/photo-1484704849700-f032a568e9f0?w=800&q=80',
            'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80',
        ];
        return headphoneImages[product.id % headphoneImages.length];
    }
    if (/speaker|audio|jbl|bose/.test(text)) {
        return 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=80';
    }

    // Cameras
    if (/camera|dslr|mirrorless|canon|sony|nikon/.test(text)) {
        const cameraImages = [
            'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80',
            'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800&q=80',
            'https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?w=800&q=80',
        ];
        return cameraImages[product.id % cameraImages.length];
    }

    // Gaming
    if (/console|playstation|ps5|xbox|nintendo|switch|gaming/.test(text)) {
        const gamingImages = [
            'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=800&q=80',
            'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&q=80',
            'https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=800&q=80',
        ];
        return gamingImages[product.id % gamingImages.length];
    }

    // Tablets
    if (/tablet|ipad/.test(text)) {
        return 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=80';
    }

    // Smart Home
    if (/smart home|alexa|google home|echo|homepod/.test(text)) {
        return 'https://images.unsplash.com/photo-1558089687-f282ffcbc126?w=800&q=80';
    }

    // Monitors
    if (/monitor|display|screen/.test(text)) {
        const monitorImages = [
            'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80',
            'https://images.unsplash.com/photo-1616763355603-9755a640a287?w=800&q=80',
        ];
        return monitorImages[product.id % monitorImages.length];
    }

    // Keyboards & Mice
    if (/keyboard|mouse|keyboard/.test(text)) {
        const inputImages = [
            'https://images.unsplash.com/photo-1587829741301-dc798b91a603?w=800&q=80',
            'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80',
        ];
        return inputImages[product.id % inputImages.length];
    }

    // Smartwatches (fallback)
    if (/watch|wearable/.test(text)) {
        return 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80';
    }

    // Phones (fallback)
    if (/phone|mobile/.test(text)) {
        const phoneImages = [
            'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80',
            'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=800&q=80',
            'https://images.unsplash.com/photo-1565843245378-38c4ce52c719?w=800&q=80',
        ];
        return phoneImages[product.id % phoneImages.length];
    }

    // Default electronics
    const defaultImages = [
        'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&q=80',
        'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=800&q=80',
        'https://images.unsplash.com/photo-1526570207536-9c25339f303e?w=800&q=80',
    ];
    return defaultImages[product.id % defaultImages.length];
}
