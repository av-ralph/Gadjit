import type { SVGAttributes } from 'react';

export default function AppLogoIcon(props: SVGAttributes<SVGElement>) {
    return (
        <svg {...props} viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="gadjit-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f97316" />
                    <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
            </defs>
            <rect x="2" y="2" width="44" height="44" rx="10" fill="url(#gadjit-grad)" />
            <path
                d="M14 34V14h6l6 12-6 12h-6v-4h4l3-6-3-6h-4z"
                fill="white"
                fillRule="evenodd"
                clipRule="evenodd"
            />
        </svg>
    );
}