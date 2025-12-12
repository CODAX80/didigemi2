import { Product } from './types';

// VISUALS GUIDE:
// Using robust Unsplash Source URLs with specific IDs known to be valid and high quality.

export const products: Product[] = [
    {
        id: '1',
        name: 'Venus',
        price: 'Price on Request',
        // Reliable green/jewelry/woman shot
        image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=800&auto=format&fit=crop', 
        lifestyleImage: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1200&auto=format&fit=crop', 
        tagImage: '',
        gridVariant: 'v1',
        description: "Inspired by Venus, the planet that completes its phases in 21 Earth days.",
        story: "This necklace features 21 carefully chosen stones to symbolize the planet's enduring connection to beauty and harmony. The Akoya pearls, chrysoprase, emeralds, and gold beads together reflect the serene rhythm of Venus's celestial journey.",
        details: ["Zambian emerald beads", "Chrysoprase", "Akoya pearls", "14k gold beads", "Hand knotted on silk cord"]
    },
    {
        id: '2',
        name: 'La Lemuria',
        price: 'Price on Request',
        // Reliable texture/gold/sand
        image: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?q=80&w=800&auto=format&fit=crop',
        lifestyleImage: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=1200&auto=format&fit=crop',
        tagImage: '',
        gridVariant: 'v2',
        description: "Named after the mystical lost continent, symbolizing ancient wisdom submerged beneath the ocean.",
        story: "The long strands of pearls and Baltic amber, adorned with raw diamond seashells, evoke the timeless allure of hidden treasures. La Lemuria symbolizes a connection to the deep, where the ocean's secrets meet the mysterious elegance of amber.",
        details: ["Baltic amber beads", "Diamond-set seashell charms", "Freshwater pearls", "Diamond-set clasp"]
    },
    {
        id: '3',
        name: 'Rouge de Chantilly',
        price: 'Price on Request',
        // Red luxury
        image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop',
        lifestyleImage: 'https://images.unsplash.com/photo-1516083656123-1d600cb88c5f?q=80&w=1200&auto=format&fit=crop',
        tagImage: '',
        gridVariant: 'v3',
        description: "Honors the classic beauty of the Château de Chantilly, drawing inspiration from the deep colors of rubies.",
        story: "The exquisite baroque pearls, embellished with ruby jewels set on 14k gold, reflect the castle's regal interiors. This design radiates elegance and sophistication when worn close to the neck.",
        details: ["Baroque freshwater pearls", "Ruby jewel charms set on 14k gold", "Didi Arba 14k gold clasp"]
    },
     {
        id: '4',
        name: "Jardin de Chantilly",
        price: 'Price on Request',
        image: 'https://images.unsplash.com/photo-1548142813-c348350df52b?q=80&w=800&auto=format&fit=crop',
        lifestyleImage: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1200&auto=format&fit=crop', 
        tagImage: '',
        gridVariant: 'v1',
        description: "Draws inspiration from the lush gardens of the famous Chantilly estate.",
        story: "The baroque pearls, embellished with tsavorite jewels and 14k gold accents, reflect the vibrant greenery and beauty of Chantilly’s renowned gardens. Finished with a Didi Arba 14k gold clasp, this design echoes natural elegance.",
        details: ["Baroque pearls", "Tsavorite jewel accents", "14k gold clasp", "White silk cord"]
    },
    {
        id: '5',
        name: "Córdoba Glow",
        price: 'Price on Request',
        image: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=800&auto=format&fit=crop',
        lifestyleImage: 'https://images.unsplash.com/photo-1550948537-130a1ce83314?q=80&w=1200&auto=format&fit=crop',
        tagImage: '',
        gridVariant: 'v2',
        description: "Inspired by the radiant warmth of Córdoba, a city steeped in golden light.",
        story: "This lariat necklace captures the richness of the Andalusian city. Featuring 32.6 carats of vivid yellow citrine in 14k gold settings, paired with round pearls knotted on silk cord, it embodies the beauty of light and heritage.",
        details: ["32.63 ct citrine drop", "6 mm freshwater pearls", "14k gold prong setting", "White silk cord"]
    },
    {
        id: '6',
        name: "Indra",
        price: 'Price on Request',
        image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop',
        lifestyleImage: 'https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=1200&auto=format&fit=crop',
        tagImage: '',
        gridVariant: 'v3',
        description: "Inspired by the powerful Hindu god of rain and storms, depicted with a radiant emerald aura.",
        story: "The beautiful Akoya pearls, knotted with emerald-colored silk cord, are complemented by a diamond-studded swallow, a diamond clasp, and a jade ring. The jade symbolizes purity, protection, and the promise of eternal love.",
        details: ["Akoya pearls", "Diamond-set silver swallow", "Jade ring accent", "Green silk cord"]
    },
    {
        id: '7',
        name: "Joséphine",
        price: 'Price on Request',
        image: 'https://images.unsplash.com/photo-1508296695146-25d6f2185cbf?q=80&w=800&auto=format&fit=crop',
        lifestyleImage: 'https://images.unsplash.com/photo-1516083656123-1d600cb88c5f?q=80&w=1200&auto=format&fit=crop',
        tagImage: '',
        gridVariant: 'v1',
        description: "Inspired by Joséphine Baker — the dazzling icon of joy, freedom, and flair.",
        story: "Three strands of luminous pink pearls shimmer with movement, held together by five 14k gold pyramids crowned with smoky diamonds. This necklace sings jazz, dances, flirts with light, and wraps around the neck like a ribbon of laughter.",
        details: ["Pink freshwater pearls", "14k pyramid accents", "Smoky diamonds", "White silk cord"]
    },
    {
        id: '8',
        name: "Thalassa",
        price: 'Price on Request',
        image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop',
        lifestyleImage: 'https://images.unsplash.com/photo-1494253109108-2e30c049369b?q=80&w=1200&auto=format&fit=crop',
        tagImage: '',
        gridVariant: 'v2',
        description: "Named after the primordial goddess of the sea, capturing the ocean’s depth and mystery.",
        story: "The combination of two types of pearls, symbolizing the duality of the sea, along with carved green chalcedony and precious Baltic amber. The hand-painted miniature turtle, a symbol of longevity and protection, completes the piece.",
        details: ["Carved green chalcedony", "Baltic amber", "Miniature hand-painted charm", "Freshwater pearls"]
    }
];