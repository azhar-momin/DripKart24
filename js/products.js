/* ============================================
   DRIPKART - Product Data Store
   50+ premium products
   ============================================ */

const PRODUCTS = [
    // ======== OLD MONEY COLLECTION ========
    { id: 1, name: "Linen Relaxed Shirt", price: 2499, category: "shirts", theme: "old-money", badge: "Bestseller", image: "assets/images/product-linen-shirt.png", colors: ["#D4C4A8","#1A1A1A","#4A5043","#8B7355"], sizes: ["S","M","L","XL","XXL"], description: "Relaxed fit shirt crafted from premium linen. Lightweight, breathable and timeless." },
    { id: 2, name: "Cashmere Crew Sweater", price: 4999, category: "sweaters", theme: "old-money", badge: "New", image: "assets/images/product-cashmere-sweater.png", colors: ["#F5F0EB","#1A1A1A","#6B6358","#8B4513"], sizes: ["S","M","L","XL"], description: "Ultra-soft cashmere blend crew neck sweater. The essence of quiet luxury." },
    { id: 3, name: "Tailored Wool Trousers", price: 3299, category: "pants", theme: "old-money", badge: "", image: "assets/images/product-tailored-trousers.png", colors: ["#1A1A1A","#4A4A4A","#6B6358","#D4C4A8"], sizes: ["28","30","32","34","36"], description: "Slim-fit tailored trousers in premium wool blend. Impeccable drape and structure." },
    { id: 4, name: "Leather Penny Loafers", price: 5999, category: "footwear", theme: "old-money", badge: "Premium", image: "assets/images/product-leather-loafers.png", colors: ["#8B4513","#1A1A1A","#654321"], sizes: ["7","8","9","10","11"], description: "Hand-crafted Italian leather penny loafers. Timeless elegance for every occasion." },
    { id: 5, name: "Oxford Button-Down", price: 2199, category: "shirts", theme: "old-money", badge: "", image: "assets/images/product-polo-shirt.png", colors: ["#FFFFFF","#87CEEB","#FFC0CB","#D4C4A8"], sizes: ["S","M","L","XL","XXL"], description: "Classic Oxford cloth button-down in premium cotton. A wardrobe essential." },
    { id: 6, name: "Merino Polo Shirt", price: 2899, category: "shirts", theme: "old-money", badge: "New", image: "assets/images/product-polo-shirt.png", colors: ["#4A5043","#1A1A1A","#FFFFFF","#87CEEB"], sizes: ["S","M","L","XL"], description: "Fine merino wool polo with a refined fit. Effortlessly sophisticated." },
    { id: 7, name: "Pleated Chinos", price: 2799, category: "pants", theme: "old-money", badge: "", image: "assets/images/product-tailored-trousers.png", colors: ["#D4C4A8","#4A5043","#1A1A1A"], sizes: ["28","30","32","34","36"], description: "Single-pleat chinos in brushed cotton twill. The perfect casual trouser." },
    { id: 8, name: "Silk Pocket Square", price: 1499, category: "accessories", theme: "old-money", badge: "", image: "assets/images/product-linen-shirt.png", colors: ["#8B0000","#00008B","#4A5043","#C9A96E"], sizes: ["One Size"], description: "Hand-rolled silk pocket square. The finishing touch to any ensemble." },
    { id: 9, name: "Cable Knit Cardigan", price: 4499, category: "sweaters", theme: "old-money", badge: "", image: "assets/images/product-cashmere-sweater.png", colors: ["#F5F0EB","#D4C4A8","#8B4513"], sizes: ["S","M","L","XL"], description: "Heritage cable knit cardigan in lambswool. Classic British countryside charm." },
    { id: 10, name: "Suede Desert Boots", price: 4999, category: "footwear", theme: "old-money", badge: "Popular", image: "assets/images/product-leather-loafers.png", colors: ["#D4C4A8","#8B4513","#4A4A4A"], sizes: ["7","8","9","10","11"], description: "Brushed suede desert boots with crepe sole. Understated elegance." },
    { id: 11, name: "Linen Blazer", price: 6999, category: "outerwear", theme: "old-money", badge: "Premium", image: "assets/images/product-linen-shirt.png", colors: ["#D4C4A8","#1A1A1A","#6B6358"], sizes: ["S","M","L","XL"], description: "Unstructured linen blazer with patch pockets. Summer sophistication." },
    { id: 12, name: "Cashmere Scarf", price: 3499, category: "accessories", theme: "old-money", badge: "", image: "assets/images/product-cashmere-sweater.png", colors: ["#1A1A1A","#6B6358","#8B0000","#00008B"], sizes: ["One Size"], description: "Luxuriously soft cashmere scarf. An investment in warmth and style." },
    { id: 13, name: "Slim Fit Dress Shirt", price: 2699, category: "shirts", theme: "old-money", badge: "", image: "assets/images/product-linen-shirt.png", colors: ["#FFFFFF","#87CEEB","#FFC0CB"], sizes: ["S","M","L","XL","XXL"], description: "Crisp cotton poplin dress shirt with French cuffs. Boardroom ready." },
    { id: 14, name: "Leather Belt", price: 1999, category: "accessories", theme: "old-money", badge: "", image: "assets/images/product-leather-loafers.png", colors: ["#8B4513","#1A1A1A"], sizes: ["30","32","34","36","38"], description: "Full-grain leather belt with brushed brass buckle. Quiet refinement." },
    { id: 15, name: "Wool Overcoat", price: 8999, category: "outerwear", theme: "old-money", badge: "Premium", image: "assets/images/product-cashmere-sweater.png", colors: ["#1A1A1A","#4A4A4A","#D4C4A8"], sizes: ["S","M","L","XL"], description: "Double-breasted wool overcoat. The pinnacle of Old Money outerwear." },

    // ======== GEN Z STREETWEAR COLLECTION ========
    { id: 16, name: "Chaos Oversized Tee", price: 1299, category: "tees", theme: "gen-z", badge: "Bestseller", image: "assets/images/product-oversized-tee.png", colors: ["#0A0A0A","#F0F0F0","#4A4A4A","#39FF14"], sizes: ["S","M","L","XL","XXL"], description: "Heavyweight cotton oversized tee. Graphic print on front and back." },
    { id: 17, name: "Tactical Cargo Pants", price: 2499, category: "pants", theme: "gen-z", badge: "Popular", image: "assets/images/product-cargo-pants.png", colors: ["#0A0A0A","#4A4A4A","#4A5043"], sizes: ["28","30","32","34","36"], description: "Multi-pocket cargo pants with adjustable cuffs. Utility meets style." },
    { id: 18, name: "Void Heavyweight Hoodie", price: 2999, category: "hoodies", theme: "gen-z", badge: "New", image: "assets/images/product-hoodie.png", colors: ["#0A0A0A","#F0F0F0","#4A4A4A"], sizes: ["S","M","L","XL","XXL"], description: "400GSM heavyweight hoodie with kangaroo pocket. The ultimate layer." },
    { id: 19, name: "Phantom Bomber Jacket", price: 4499, category: "outerwear", theme: "gen-z", badge: "Drop", image: "assets/images/product-bomber-jacket.png", colors: ["#0A0A0A","#4A5043","#1A1A1A"], sizes: ["S","M","L","XL"], description: "Premium bomber jacket with ribbed cuffs. Street-ready outerwear." },
    { id: 20, name: "Platform Chunky Sneakers", price: 3999, category: "footwear", theme: "gen-z", badge: "Hot", image: "assets/images/product-chunky-sneakers.png", colors: ["#0A0A0A","#F0F0F0","#39FF14"], sizes: ["7","8","9","10","11"], description: "Platform sole chunky sneakers. Stand tall, stand out." },
    { id: 21, name: "Graffiti Oversized Tee", price: 1499, category: "tees", theme: "gen-z", badge: "", image: "assets/images/product-oversized-tee.png", colors: ["#F0F0F0","#0A0A0A","#FF4500"], sizes: ["S","M","L","XL","XXL"], description: "Oversized tee with hand-painted graffiti print. Wearable art." },
    { id: 22, name: "Parachute Cargo Pants", price: 2299, category: "pants", theme: "gen-z", badge: "Trending", image: "assets/images/product-cargo-pants.png", colors: ["#0A0A0A","#F0F0F0","#4A5043","#8B4513"], sizes: ["28","30","32","34"], description: "Nylon parachute pants with elastic cuffs. Y2K meets future." },
    { id: 23, name: "Zip-Up Tech Hoodie", price: 3499, category: "hoodies", theme: "gen-z", badge: "", image: "assets/images/product-hoodie.png", colors: ["#0A0A0A","#4A4A4A"], sizes: ["S","M","L","XL"], description: "Full-zip tech hoodie with hidden pockets. Futuristic comfort." },
    { id: 24, name: "Bucket Hat", price: 999, category: "accessories", theme: "gen-z", badge: "", image: "assets/images/product-oversized-tee.png", colors: ["#0A0A0A","#F0F0F0","#39FF14"], sizes: ["One Size"], description: "Reversible bucket hat. Two looks, one piece." },
    { id: 25, name: "Chain Necklace Set", price: 799, category: "accessories", theme: "gen-z", badge: "", image: "assets/images/product-chunky-sneakers.png", colors: ["#C0C0C0","#FFD700"], sizes: ["One Size"], description: "Layered chain necklace set. Bold accessorizing made easy." },
    { id: 26, name: "Distressed Denim Jacket", price: 3999, category: "outerwear", theme: "gen-z", badge: "Limited", image: "assets/images/product-bomber-jacket.png", colors: ["#4A4A4A","#87CEEB","#0A0A0A"], sizes: ["S","M","L","XL"], description: "Washed and distressed denim jacket. Vintage vibes, modern fit." },
    { id: 27, name: "High-Top Sneakers", price: 3499, category: "footwear", theme: "gen-z", badge: "", image: "assets/images/product-chunky-sneakers.png", colors: ["#0A0A0A","#F0F0F0","#FF4500"], sizes: ["7","8","9","10","11"], description: "Leather high-top sneakers with padded collar. Street-court fusion." },
    { id: 28, name: "Mesh Basketball Jersey", price: 1799, category: "tees", theme: "gen-z", badge: "New", image: "assets/images/product-oversized-tee.png", colors: ["#0A0A0A","#F0F0F0","#39FF14","#FF4500"], sizes: ["S","M","L","XL","XXL"], description: "Breathable mesh jersey with embroidered details. Court to street." },
    { id: 29, name: "Utility Cross-body Bag", price: 1599, category: "accessories", theme: "gen-z", badge: "", image: "assets/images/product-cargo-pants.png", colors: ["#0A0A0A","#4A5043"], sizes: ["One Size"], description: "Tactical cross-body bag with modular straps. Hands-free essentials." },
    { id: 30, name: "Graphic Sweatpants", price: 1999, category: "pants", theme: "gen-z", badge: "", image: "assets/images/product-cargo-pants.png", colors: ["#0A0A0A","#4A4A4A","#F0F0F0"], sizes: ["S","M","L","XL"], description: "Fleece-lined sweatpants with side print. Comfort with attitude." },
    { id: 31, name: "Washed Crop Hoodie", price: 2499, category: "hoodies", theme: "gen-z", badge: "Trending", image: "assets/images/product-hoodie.png", colors: ["#8B7355","#0A0A0A","#F0F0F0"], sizes: ["S","M","L","XL"], description: "Vintage-washed cropped hoodie. The perfect oversized layer." },
    { id: 32, name: "Leather Combat Boots", price: 4999, category: "footwear", theme: "gen-z", badge: "Premium", image: "assets/images/product-chunky-sneakers.png", colors: ["#0A0A0A","#8B4513"], sizes: ["7","8","9","10","11"], description: "Full-grain leather combat boots with chunky sole. Built to last." },
    { id: 33, name: "Reflective Windbreaker", price: 3299, category: "outerwear", theme: "gen-z", badge: "Drop", image: "assets/images/product-bomber-jacket.png", colors: ["#0A0A0A","#C0C0C0"], sizes: ["S","M","L","XL"], description: "Reflective windbreaker with hidden hood. Night-mode activated." },
    { id: 34, name: "Korean Layered Tee", price: 1199, category: "tees", theme: "gen-z", badge: "", image: "assets/images/product-oversized-tee.png", colors: ["#F0F0F0","#0A0A0A","#87CEEB"], sizes: ["S","M","L","XL"], description: "Mock-layered oversized tee. Effortless Korean streetwear aesthetic." },
    { id: 35, name: "Beanie Cap", price: 699, category: "accessories", theme: "gen-z", badge: "", image: "assets/images/product-hoodie.png", colors: ["#0A0A0A","#F0F0F0","#39FF14","#FF4500"], sizes: ["One Size"], description: "Ribbed knit beanie. The cold-weather essential." },

    // ======== CROSSOVER / BOTH THEMES ========
    { id: 36, name: "Essential Cotton Tee", price: 999, category: "tees", theme: "both", badge: "", image: "assets/images/product-linen-shirt.png", colors: ["#FFFFFF","#0A0A0A","#D4C4A8","#4A5043"], sizes: ["S","M","L","XL","XXL"], description: "Premium cotton essential tee. The perfect base layer for any style." },
    { id: 37, name: "Slim Joggers", price: 1799, category: "pants", theme: "both", badge: "", image: "assets/images/product-tailored-trousers.png", colors: ["#0A0A0A","#4A4A4A","#D4C4A8"], sizes: ["S","M","L","XL"], description: "Tapered slim joggers in tech fabric. Versatile enough for any wardrobe." },
    { id: 38, name: "Minimal Watch", price: 3999, category: "accessories", theme: "both", badge: "Popular", image: "assets/images/product-leather-loafers.png", colors: ["#C0C0C0","#FFD700","#0A0A0A"], sizes: ["One Size"], description: "Ultra-thin minimal dial watch. Timeless in every sense." },
    { id: 39, name: "Canvas Tote Bag", price: 1299, category: "accessories", theme: "both", badge: "", image: "assets/images/product-linen-shirt.png", colors: ["#F5F0EB","#0A0A0A"], sizes: ["One Size"], description: "Heavy-duty canvas tote with leather handles. Style meets sustainability." },
    { id: 40, name: "White Leather Sneakers", price: 3499, category: "footwear", theme: "both", badge: "Essential", image: "assets/images/product-chunky-sneakers.png", colors: ["#FFFFFF","#0A0A0A"], sizes: ["7","8","9","10","11"], description: "Clean white leather sneakers. The one shoe every wardrobe needs." },
];

// Helper functions
function getProductById(id) {
    return PRODUCTS.find(p => p.id === parseInt(id));
}

function getProductsByTheme(theme) {
    return PRODUCTS.filter(p => p.theme === theme || p.theme === 'both');
}

function getProductsByCategory(category, theme) {
    let products = theme ? getProductsByTheme(theme) : PRODUCTS;
    if (category && category !== 'all') {
        products = products.filter(p => p.category === category);
    }
    return products;
}

function searchProducts(query) {
    const q = query.toLowerCase();
    return PRODUCTS.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
}

function getCategories(theme) {
    const products = theme ? getProductsByTheme(theme) : PRODUCTS;
    return [...new Set(products.map(p => p.category))];
}

function formatPrice(price) {
    return '₹' + price.toLocaleString('en-IN');
}
