export interface Product {
    id: string;
    title: string;
    description: string;
    image: string;
    category: string;
    hsn?: string;
    price?: string;
    isPremium?: boolean;
}

export const giftSets: Product[] = [
    {
        id: "CGS-111",
        title: "4-in-1 Executive Combo",
        description: "Premium Diary, Metal Pen, Keychain, and Cardholder in a rigid magnetic box.",
        image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=800&auto=format&fit=crop",
        category: "Combo Sets",
        hsn: "4820",
    },
    {
        id: "CGS-307",
        title: "Luxury 7-in-1 Hamper",
        description: "Diary, Pen, Bottle, Mug, Keychain, Cardholder, and Mobile Stand.",
        image: "https://images.unsplash.com/photo-1607083206968-13611e3d76db?q=80&w=800&auto=format&fit=crop",
        category: "Premium Hampers",
        hsn: "9617",
        isPremium: true
    },
    {
        id: "LUX-001",
        title: "Gold-Plated Heritage Set",
        description: "24K Gold plated pen and bookmark set in handcrafted velvet box. The ultimate gesture of appreciation.",
        image: "https://images.unsplash.com/photo-1565459922262-17eb238b97d3?q=80&w=800&auto=format&fit=crop",
        category: "Luxury Collection",
        hsn: "7114",
        isPremium: true
    },
    {
        id: "LUX-002",
        title: "Premium Wine & Glass Set",
        description: "Crystal wine glasses with electric wine opener in leather trunk case.",
        image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=800&auto=format&fit=crop",
        category: "Luxury Collection",
        hsn: "7013",
        isPremium: true
    }
];

export const leatherBags: Product[] = [
    {
        id: "LBG-01",
        title: "Executive Laptop Messenger",
        description: "Premium PU leather, padded 15.6 inch laptop compartment.",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800&auto=format&fit=crop",
        category: "Messenger Bags",
        hsn: "4202",
    },
    {
        id: "PURE-01",
        title: "Genuine Leather Weekender",
        description: "100% Full-grain leather travel bag with brass fittings. Hand-stitched for durability.",
        image: "https://images.unsplash.com/photo-1547949003-9792a18a2601?q=80&w=800&auto=format&fit=crop",
        category: "Pure Leather",
        hsn: "4202",
        isPremium: true
    },
    {
        id: "PURE-02",
        title: "Italian Leather Briefcase",
        description: "Slim profile briefcase for documents and laptop. Italian craftsmanship.",
        image: "https://images.unsplash.com/photo-1590739225287-bd2f516a8c70?q=80&w=800&auto=format&fit=crop",
        category: "Pure Leather",
        hsn: "4202",
        isPremium: true
    }
];

export const notebooks: Product[] = [
    {
        id: "NB-01",
        title: "A5 Elastic Notebook",
        description: "192 pages, 80 GSM natural shade paper with elastic band and pen loop.",
        image: "https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=800&auto=format&fit=crop",
        category: "Notebooks",
        hsn: "4820",
    },
    {
        id: "Moleskine-Like",
        title: "Premium Hardbound Journal",
        description: "Soft-touch hardbound cover, archival quality paper, gusseted pocket.",
        image: "https://images.unsplash.com/photo-1517842645767-c639042777db?q=80&w=800&auto=format&fit=crop",
        category: "Premium Journals",
        hsn: "4820",
        isPremium: true
    }
];

export const techAccessories: Product[] = [
    {
        id: "PB-01",
        title: "10000mAh Power Bank",
        description: "Slim polymer power bank with dual output and digital display.",
        image: "https://images.unsplash.com/photo-1609592425026-61427aa2016e?q=80&w=800&auto=format&fit=crop",
        category: "Power Banks",
        hsn: "8507",
    },
    {
        id: "AUDIO-99",
        title: "Noise Cancelling Headphones",
        description: "Premium over-ear wireless headphones with active noise cancellation and 30h battery.",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop",
        category: "Premium Audio",
        hsn: "8518",
        isPremium: true
    },
    {
        id: "WATCH-01",
        title: "Smart Fitness Watch",
        description: "AMOLED display, heath tracking, and metal strap options.",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop",
        category: "Wearables",
        hsn: "8517",
        isPremium: true
    }
];
