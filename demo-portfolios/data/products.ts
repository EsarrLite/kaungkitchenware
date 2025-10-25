export interface Product {
    id: number;
    name: string;
    brand: string;
    category: string;
    subcategory: string;
    image: string;
    description: string;
    price: string;
    phone: string;
    viber: string;
    facebook: string;
}

export interface Category {
    name: string;
    subcategories: string[];
}

export const categories: Category[] = [
    {
        name: "Plates",
        subcategories: ["Wooden Plates", "Steel Plates", "Ceramic Plates"]
    },
    {
        name: "Knives",
        subcategories: ["Chef Knife", "Bread Knife", "Paring Knife"]
    },
    {
        name: "Flasks",
        subcategories: ["Stainless Steel Flasks", "Glass Flasks", "Insulated Flasks"]
    },
    {
        name: "Pots & Pans",
        subcategories: ["Non-stick Pans", "Stainless Steel Pots", "Cast Iron Cookware"]
    },
    {
        name: "Cups & Glasses",
        subcategories: ["Coffee Cups", "Wine Glasses", "Water Bottles"]
    }
];

export const products: Product[] = [
    // Plates
    {
        id: 1,
        name: "Wooden Plate - Round",
        brand: "EcoWare",
        category: "Plates",
        subcategory: "Wooden Plates",
        image: "/images/wooden-plate.svg",
        description: "Durable handcrafted wooden plate for home and restaurant use.",
        price: "5000 MMK",
        phone: "+959123456789",
        viber: "viber://chat?number=959123456789",
        facebook: "https://www.facebook.com/yourstorepage"
    },
    {
        id: 2,
        name: "Wooden Plate - Square",
        brand: "EcoWare",
        category: "Plates",
        subcategory: "Wooden Plates",
        image: "/images/wooden-plate-square.svg",
        description: "Modern square wooden plate perfect for contemporary dining.",
        price: "5500 MMK",
        phone: "+959123456789",
        viber: "viber://chat?number=959123456789",
        facebook: "https://www.facebook.com/yourstorepage"
    },
    {
        id: 3,
        name: "Stainless Steel Plate",
        brand: "SteelPro",
        category: "Plates",
        subcategory: "Steel Plates",
        image: "/images/steel-plate.svg",
        description: "Professional grade stainless steel plate, dishwasher safe.",
        price: "3000 MMK",
        phone: "+959123456789",
        viber: "viber://chat?number=959123456789",
        facebook: "https://www.facebook.com/yourstorepage"
    },
    {
        id: 4,
        name: "Ceramic Dinner Plate",
        brand: "CeramicCraft",
        category: "Plates",
        subcategory: "Ceramic Plates",
        image: "/images/ceramic-plate.svg",
        description: "Beautiful ceramic plate with elegant design, microwave safe.",
        price: "4000 MMK",
        phone: "+959123456789",
        viber: "viber://chat?number=959123456789",
        facebook: "https://www.facebook.com/yourstorepage"
    },

    // Knives
    {
        id: 5,
        name: "Professional Chef Knife",
        brand: "SharpEdge",
        category: "Knives",
        subcategory: "Chef Knife",
        image: "/images/chef-knife.svg",
        description: "High-quality chef knife with ergonomic handle and sharp blade.",
        price: "15000 MMK",
        phone: "+959123456789",
        viber: "viber://chat?number=959123456789",
        facebook: "https://www.facebook.com/yourstorepage"
    },
    {
        id: 6,
        name: "Serrated Bread Knife",
        brand: "SharpEdge",
        category: "Knives",
        subcategory: "Bread Knife",
        image: "/images/bread-knife.svg",
        description: "Perfect for slicing bread and soft foods without crushing.",
        price: "8000 MMK",
        phone: "+959123456789",
        viber: "viber://chat?number=959123456789",
        facebook: "https://www.facebook.com/yourstorepage"
    },
    {
        id: 7,
        name: "Precision Paring Knife",
        brand: "SharpEdge",
        category: "Knives",
        subcategory: "Paring Knife",
        image: "/images/paring-knife.svg",
        description: "Small, sharp knife perfect for peeling and detailed cutting.",
        price: "5000 MMK",
        phone: "+959123456789",
        viber: "viber://chat?number=959123456789",
        facebook: "https://www.facebook.com/yourstorepage"
    },

    // Flasks
    {
        id: 8,
        name: "Stainless Steel Water Bottle",
        brand: "HydroMax",
        category: "Flasks",
        subcategory: "Stainless Steel Flasks",
        image: "/images/steel-flask.svg",
        description: "Insulated stainless steel flask keeps drinks cold for 24 hours.",
        price: "12000 MMK",
        phone: "+959123456789",
        viber: "viber://chat?number=959123456789",
        facebook: "https://www.facebook.com/yourstorepage"
    },
    {
        id: 9,
        name: "Glass Travel Flask",
        brand: "GlassPure",
        category: "Flasks",
        subcategory: "Glass Flasks",
        image: "/images/glass-flask.svg",
        description: "Borosilicate glass flask with silicone sleeve for protection.",
        price: "7000 MMK",
        phone: "+959123456789",
        viber: "viber://chat?number=959123456789",
        facebook: "https://www.facebook.com/yourstorepage"
    },
    {
        id: 10,
        name: "Insulated Coffee Flask",
        brand: "ThermoCup",
        category: "Flasks",
        subcategory: "Insulated Flasks",
        image: "/images/coffee-flask.svg",
        description: "Double-wall insulated flask keeps coffee hot for 8 hours.",
        price: "10000 MMK",
        phone: "+959123456789",
        viber: "viber://chat?number=959123456789",
        facebook: "https://www.facebook.com/yourstorepage"
    },

    // Pots & Pans
    {
        id: 11,
        name: "Non-stick Frying Pan",
        brand: "CookEasy",
        category: "Pots & Pans",
        subcategory: "Non-stick Pans",
        image: "/images/nonstick-pan.svg",
        description: "Premium non-stick coating, perfect for healthy cooking.",
        price: "18000 MMK",
        phone: "+959123456789",
        viber: "viber://chat?number=959123456789",
        facebook: "https://www.facebook.com/yourstorepage"
    },
    {
        id: 12,
        name: "Stainless Steel Saucepan",
        brand: "SteelPro",
        category: "Pots & Pans",
        subcategory: "Stainless Steel Pots",
        image: "/images/stainless-pot.svg",
        description: "Professional grade stainless steel saucepan with lid.",
        price: "20000 MMK",
        phone: "+959123456789",
        viber: "viber://chat?number=959123456789",
        facebook: "https://www.facebook.com/yourstorepage"
    },
    {
        id: 13,
        name: "Cast Iron Dutch Oven",
        brand: "IronCraft",
        category: "Pots & Pans",
        subcategory: "Cast Iron Cookware",
        image: "/images/cast-iron-pot.svg",
        description: "Heavy-duty cast iron dutch oven, perfect for slow cooking.",
        price: "35000 MMK",
        phone: "+959123456789",
        viber: "viber://chat?number=959123456789",
        facebook: "https://www.facebook.com/yourstorepage"
    },

    // Cups & Glasses
    {
        id: 14,
        name: "Ceramic Coffee Mug",
        brand: "CeramicCraft",
        category: "Cups & Glasses",
        subcategory: "Coffee Cups",
        image: "/images/coffee-mug.svg",
        description: "Large ceramic mug perfect for your morning coffee.",
        price: "3000 MMK",
        phone: "+959123456789",
        viber: "viber://chat?number=959123456789",
        facebook: "https://www.facebook.com/yourstorepage"
    },
    {
        id: 15,
        name: "Crystal Wine Glass Set",
        brand: "CrystalClear",
        category: "Cups & Glasses",
        subcategory: "Wine Glasses",
        image: "/images/wine-glasses.svg",
        description: "Set of 4 crystal wine glasses, elegant and durable.",
        price: "25000 MMK",
        phone: "+959123456789",
        viber: "viber://chat?number=959123456789",
        facebook: "https://www.facebook.com/yourstorepage"
    },
    {
        id: 16,
        name: "Insulated Water Bottle",
        brand: "HydroMax",
        category: "Cups & Glasses",
        subcategory: "Water Bottles",
        image: "/images/water-bottle.svg",
        description: "BPA-free insulated water bottle with leak-proof cap.",
        price: "8000 MMK",
        phone: "+959123456789",
        viber: "viber://chat?number=959123456789",
        facebook: "https://www.facebook.com/yourstorepage"
    }
];

export const featuredProducts = products.slice(0, 6);
