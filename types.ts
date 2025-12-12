export interface Product {
    id: string;
    name: string;
    price: string;
    image: string;
    lifestyleImage: string;
    tagImage?: string;
    gridVariant: 'v1' | 'v2' | 'v3';
    description: string;
    story: string;
    details: string[];
}

export interface MarqueeProps {
    text: string;
}