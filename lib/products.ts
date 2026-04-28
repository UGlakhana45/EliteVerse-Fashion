export type ProductSize = "S" | "M" | "L" | "XL" | "XXL";

export type Product = {
  slug: string;
  sku: string;
  name: string;
  gender: "men" | "women";
  category: "jacket";
  color: string;
  priceMrp: number;
  priceSale: number;
  discountPct: number;
  sizes: ProductSize[];
  images: string[];
  description: string;
  highlights: string[];
  care: string[];
};

export const products: Product[] = [
  {
    "slug": "eliteverse-mens-rust-brown-quilted-leather-jacket-dual-zipper-design-matte-finish",
    "sku": "EVLJ-MLJ-011",
    "name": "Eliteverse Men’s Rust Brown Quilted Leather Jacket – Dual Zipper Design & Matte Finish",
    "gender": "men",
    "category": "jacket",
    "color": "Rust",
    "priceMrp": 6499,
    "priceSale": 3499.4,
    "discountPct": 46,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "images": [
      "/images/products/EVLJ-MLJ-011-IP.jpeg",
      "/images/products/EVLJ-MLJ-011-04.jpeg",
      "/images/products/EVLJ-MLJ-011-02.jpeg",
      "/images/products/EVLJ-MLJ-011-01.jpeg",
      "/images/products/EVLJ-MLJ-011-03.jpeg"
    ],
    "description": "Own the spotlight with the Eliteverse Men’s Rust Brown Quilted Leather Jacket. Designed with precision stitching, quilted shoulders, and a warm rust-brown tone, this jacket embodies bold craftsmanship and timeless biker appeal.",
    "highlights": [
      "Material: 100% Genuine Leather",
      "Fit: Slim Fit",
      "Closure: Front Zip",
      "Sizes Available: S, M, L, XL, XXL"
    ],
    "care": [
      "Do not wash or bleach",
      "Use leather conditioner occasionally",
      "Professional leather clean only",
      "Keep away from direct sunlight for extended periods"
    ]
  },
  {
    "slug": "eliteverse-mens-chocolate-brown-leather-jacket-rider-style-with-waist-straps-dual-chest-zippers",
    "sku": "EVLJ-MLJ-010",
    "name": "Eliteverse Men’s Chocolate Brown Leather Jacket – Rider Style with Waist Straps & Dual Chest Zippers",
    "gender": "men",
    "category": "jacket",
    "color": "Chocolate",
    "priceMrp": 6499,
    "priceSale": 3499.4,
    "discountPct": 46,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "images": [
      "/images/products/EVLJ-MLJ-010-IP.jpeg",
      "/images/products/EVLJ-MLJ-010-01.jpeg",
      "/images/products/EVLJ-MLJ-010-02.jpeg",
      "/images/products/EVLJ-MLJ-010-03.jpeg",
      "/images/products/EVLJ-MLJ-010-04.jpeg"
    ],
    "description": "Own the road with the Eliteverse Men’s Chocolate Brown Leather Jacket. Handcrafted from genuine leather, it features dual chest zippers, a high-neck snap collar, and adjustable waist straps for a bold, confident silhouette.",
    "highlights": [
      "Material: 100% Genuine Leather",
      "Fit: Slim Fit",
      "Closure: Front Zip",
      "Sizes Available: S, M, L, XL, XXL"
    ],
    "care": [
      "Do not wash or bleach",
      "Use leather conditioner occasionally",
      "Professional leather clean only",
      "Keep away from direct sunlight for extended periods"
    ]
  },
  {
    "slug": "eliteverse-mens-dark-brown-leather-jacket-dual-zipper-chest-design-classic-collar",
    "sku": "EVLJ-MLJ-009",
    "name": "Eliteverse Men’s Dark Brown Leather Jacket – Dual Zipper Chest Design & Classic Collar",
    "gender": "men",
    "category": "jacket",
    "color": "Brown",
    "priceMrp": 6499,
    "priceSale": 3499.4,
    "discountPct": 46,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "images": [
      "/images/products/EVLJ-MLJ-009-IP.jpeg",
      "/images/products/EVLJ-MLJ-009-01.jpeg",
      "/images/products/EVLJ-MLJ-009-02.jpeg",
      "/images/products/EVLJ-MLJ-009-03.jpeg",
      "/images/products/EVLJ-MLJ-009-04.jpeg"
    ],
    "description": "Experience refined simplicity with the Eliteverse Men’s Dark Brown Leather Jacket. Crafted from 100% genuine leather, this jacket features dual chest zippers and a timeless design that blends classic craftsmanship with modern sophistication.",
    "highlights": [
      "Material: 100% Genuine Leather",
      "Fit: Slim Fit",
      "Closure: Front Zip",
      "Sizes Available: S, M, L, XL, XXL"
    ],
    "care": [
      "Do not wash or bleach",
      "Use leather conditioner occasionally",
      "Professional leather clean only",
      "Keep away from direct sunlight for extended periods"
    ]
  },
  {
    "slug": "eliteverse-mens-classic-black-leather-jacket-dual-snap-collar-four-zipper-design",
    "sku": "EVLJ-MLJ-008",
    "name": "Eliteverse Men’s Classic Black Leather Jacket – Dual Snap Collar & Four Zipper Design",
    "gender": "men",
    "category": "jacket",
    "color": "Black",
    "priceMrp": 6499,
    "priceSale": 3499.4,
    "discountPct": 46,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "images": [
      "/images/products/EVLJ-MLJ-008-IP.jpeg",
      "/images/products/EVLJ-MLJ-008-01.jpeg",
      "/images/products/EVLJ-MLJ-008-02.jpeg",
      "/images/products/EVLJ-MLJ-008-03.jpeg",
      "/images/products/EVLJ-MLJ-008-04.jpeg"
    ],
    "description": "Refined. Confident. Timeless. The Eliteverse Men’s Classic Black Leather Jacket features dual snap collar styling, four functional zipper pockets, and precision craftsmanship — the perfect everyday statement of modern masculinity.",
    "highlights": [
      "Material: 100% Genuine Leather",
      "Fit: Slim Fit",
      "Closure: Front Zip",
      "Sizes Available: S, M, L, XL, XXL"
    ],
    "care": [
      "Do not wash or bleach",
      "Use leather conditioner occasionally",
      "Professional leather clean only",
      "Keep away from direct sunlight for extended periods"
    ]
  },
  {
    "slug": "eliteverse-mens-maroon-leather-jacket-premium-slim-fit-with-zipper-cuffs-stand-collar",
    "sku": "EVLJ-MLJ-007",
    "name": "Eliteverse Men’s Maroon Leather Jacket – Premium Slim Fit with Zipper Cuffs & Stand Collar",
    "gender": "men",
    "category": "jacket",
    "color": "Maroon",
    "priceMrp": 6499,
    "priceSale": 3499.4,
    "discountPct": 46,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "images": [
      "/images/products/EVLJ-MLJ-007-IP.jpeg",
      "/images/products/EVLJ-MLJ-007-01.jpeg",
      "/images/products/EVLJ-MLJ-007-02.jpeg",
      "/images/products/EVLJ-MLJ-007-03.jpeg",
      "/images/products/EVLJ-MLJ-007-04.jpeg",
      "/images/products/EVLJ-MLJ-007-05.jpeg"
    ],
    "description": "Turn heads with the Eliteverse Men’s Maroon Leather Jacket, crafted from genuine leather in a bold wine hue. Featuring zipper cuffs, sleek pockets, and a structured collar — it’s designed for those who dare to stand out with class.",
    "highlights": [
      "Material: 100% Genuine Leather",
      "Fit: Slim Fit",
      "Closure: Front Zip",
      "Sizes Available: S, M, L, XL, XXL"
    ],
    "care": [
      "Do not wash or bleach",
      "Use leather conditioner occasionally",
      "Professional leather clean only",
      "Keep away from direct sunlight for extended periods"
    ]
  },
  {
    "slug": "eliteverse-mens-black-adventure-leather-jacket-four-pocket-design-premium-matte-finish",
    "sku": "EVLJ-MLJ-006",
    "name": "Eliteverse Men’s Black Adventure Leather Jacket – Four Pocket Design & Premium Matte Finish",
    "gender": "men",
    "category": "jacket",
    "color": "Black",
    "priceMrp": 6499,
    "priceSale": 3499.4,
    "discountPct": 46,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "images": [
      "/images/products/EVLJ-MLJ-006-IP.jpeg",
      "/images/products/EVLJ-MLJ-006-01.jpeg",
      "/images/products/EVLJ-MLJ-006-02.jpeg",
      "/images/products/EVLJ-MLJ-006-03.jpeg",
      "/images/products/EVLJ-MLJ-006-04.jpeg"
    ],
    "description": "Command every look with the Eliteverse Men’s Black Adventure Leather Jacket. Designed with four spacious pockets, quilted shoulder detailing, and a sleek matte finish — this jacket blends rugged functionality with refined modern style.",
    "highlights": [
      "Material: 100% Genuine Leather",
      "Fit: Slim Fit",
      "Closure: Front Zip",
      "Sizes Available: S, M, L, XL, XXL"
    ],
    "care": [
      "Do not wash or bleach",
      "Use leather conditioner occasionally",
      "Professional leather clean only",
      "Keep away from direct sunlight for extended periods"
    ]
  },
  {
    "slug": "eliteverse-mens-brown-leather-jacket-military-style-with-shoulder-epaulettes-zipper-detailing",
    "sku": "EVLJ-MLJ-005",
    "name": "Eliteverse Men’s Brown Leather Jacket – Military Style with Shoulder Epaulettes & Zipper Detailing",
    "gender": "men",
    "category": "jacket",
    "color": "Brown",
    "priceMrp": 6499,
    "priceSale": 3499.4,
    "discountPct": 46,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "images": [
      "/images/products/EVLJ-MLJ-005-IP.jpeg",
      "/images/products/EVLJ-MLJ-005-03.jpeg",
      "/images/products/EVLJ-MLJ-005-02.jpeg",
      "/images/products/EVLJ-MLJ-005-01.jpeg",
      "/images/products/EVLJ-MLJ-005-04.jpeg"
    ],
    "description": "Command attention with the Eliteverse Men’s Brown Leather Jacket. Crafted from premium genuine leather, this military-inspired design features bold shoulder epaulettes, four zippers, and a rich brown tone that defines timeless masculine style.",
    "highlights": [
      "Material: 100% Genuine Leather",
      "Fit: Slim Fit",
      "Closure: Front Zip",
      "Sizes Available: S, M, L, XL, XXL"
    ],
    "care": [
      "Do not wash or bleach",
      "Use leather conditioner occasionally",
      "Professional leather clean only",
      "Keep away from direct sunlight for extended periods"
    ]
  },
  {
    "slug": "eliteverse-mens-black-bomber-leather-jacket-red-trim-detailing-ribbed-design",
    "sku": "EVLJ-MLJ-004",
    "name": "Eliteverse Men’s Black Bomber Leather Jacket – Red Trim Detailing & Ribbed Design",
    "gender": "men",
    "category": "jacket",
    "color": "Black",
    "priceMrp": 6499,
    "priceSale": 3499.4,
    "discountPct": 46,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "images": [
      "/images/products/EVLJ-MLJ-004-IP.jpeg",
      "/images/products/EVLJ-MLJ-004-03.jpeg",
      "/images/products/EVLJ-MLJ-004-02.jpeg",
      "/images/products/EVLJ-MLJ-004-01.jpeg"
    ],
    "description": "Sport meets sophistication with the Eliteverse Men’s Black Bomber Leather Jacket. Featuring red piping detail and ribbed cuffs for a perfect fit, this jacket combines modern streetwear attitude with timeless leather elegance.",
    "highlights": [
      "Material: 100% Genuine Leather",
      "Fit: Slim Fit",
      "Closure: Front Zip",
      "Sizes Available: S, M, L, XL, XXL"
    ],
    "care": [
      "Do not wash or bleach",
      "Use leather conditioner occasionally",
      "Professional leather clean only",
      "Keep away from direct sunlight for extended periods"
    ]
  },
  {
    "slug": "eliteverse-mens-vintage-grey-leather-jacket-distressed-finish-stand-collar",
    "sku": "EVLJ-MLJ-003",
    "name": "Eliteverse Men’s Vintage Grey Leather Jacket – Distressed Finish & Stand Collar",
    "gender": "men",
    "category": "jacket",
    "color": "Grey",
    "priceMrp": 6499,
    "priceSale": 3499.4,
    "discountPct": 46,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "images": [
      "/images/products/EVLJ-MLJ-003-IP.jpeg",
      "/images/products/EVLJ-MLJ-003-01.jpeg",
      "/images/products/EVLJ-MLJ-003-02.jpeg",
      "/images/products/EVLJ-MLJ-003-03.jpeg",
      "/images/products/EVLJ-MLJ-003-04.jpeg"
    ],
    "description": "Bring timeless charm to your wardrobe with the Eliteverse Men’s Vintage Grey Leather Jacket. Crafted from genuine leather with a hand-finished washed effect, this jacket blends rugged confidence and sophisticated style — perfect for both casual and travel wear.",
    "highlights": [
      "Material: 100% Genuine Leather",
      "Fit: Slim Fit",
      "Closure: Front Zip",
      "Sizes Available: S, M, L, XL, XXL"
    ],
    "care": [
      "Do not wash or bleach",
      "Use leather conditioner occasionally",
      "Professional leather clean only",
      "Keep away from direct sunlight for extended periods"
    ]
  },
  {
    "slug": "eliteverse-mens-classic-black-leather-jacket-minimalist-design-with-stand-collar",
    "sku": "EVLJ-MLJ-002",
    "name": "Eliteverse Men’s Classic Black Leather Jacket – Minimalist Design with Stand Collar",
    "gender": "men",
    "category": "jacket",
    "color": "Black",
    "priceMrp": 6499,
    "priceSale": 3499.4,
    "discountPct": 46,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "images": [
      "/images/products/EVLJ-MLJ-002-IP.jpeg",
      "/images/products/EVLJ-MLJ-002-01.jpeg",
      "/images/products/EVLJ-MLJ-002-02.jpeg",
      "/images/products/EVLJ-MLJ-002-03.jpeg",
      "/images/products/EVLJ-MLJ-002-05.jpeg"
    ],
    "description": "Experience sophistication in simplicity. The Eliteverse Men’s Classic Black Leather Jacket combines premium craftsmanship with a modern minimal design. Made from 100% genuine leather, it’s perfect for men who prefer subtle style with timeless appeal.",
    "highlights": [
      "Material: 100% Genuine Leather",
      "Fit: Slim Fit",
      "Closure: Front Zip",
      "Sizes Available: S, M, L, XL, XXL"
    ],
    "care": [
      "Do not wash or bleach",
      "Use leather conditioner occasionally",
      "Professional leather clean only",
      "Keep away from direct sunlight for extended periods"
    ]
  },
  {
    "slug": "eliteverse-mens-black-leather-biker-jacket-quilted-design-with-metallic-zippers",
    "sku": "EVLJ-MLJ-001",
    "name": "Eliteverse Men’s Black Leather Biker Jacket – Quilted Design with Metallic Zippers",
    "gender": "men",
    "category": "jacket",
    "color": "Black",
    "priceMrp": 6499,
    "priceSale": 3499.4,
    "discountPct": 46,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "images": [
      "/images/products/EVLJ-MLJ-001-IP.jpeg",
      "/images/products/EVLJ-MLJ-001-01.jpeg",
      "/images/products/EVLJ-MLJ-001-04.jpeg",
      "/images/products/EVLJ-MLJ-001-02.jpeg",
      "/images/products/EVLJ-MLJ-001-03.jpeg"
    ],
    "description": "Unleash your bold style with the Eliteverse Men’s Black Leather Biker Jacket. Handcrafted from premium genuine leather, it features quilted detailing, high-quality metal zippers, and a sleek matte finish that defines power and confidence. Designed for the modern man who rides through life with attitude.",
    "highlights": [
      "Material: 100% Genuine Leather",
      "Fit: Slim Fit",
      "Closure: Front Zip",
      "Sizes Available: S, M, L, XL, XXL"
    ],
    "care": [
      "Do not wash or bleach",
      "Use leather conditioner occasionally",
      "Professional leather clean only",
      "Keep away from direct sunlight for extended periods"
    ]
  },
  {
    "slug": "womens-tan-brown-leather-jacket-with-quilted-sleeves-zip-detailing-eliteverse",
    "sku": "EVLJ-BLK-004",
    "name": "Women's Tan Brown Leather Jacket with Quilted Sleeves & Zip Detailing – Eliteverse",
    "gender": "women",
    "category": "jacket",
    "color": "Tan",
    "priceMrp": 6499,
    "priceSale": 3499.4,
    "discountPct": 46,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "images": [
      "/images/products/EVLJ-BLK-004-IP.jpeg",
      "/images/products/EVLJ-BLK-004-IP.jpeg",
      "/images/products/EVLJ-BLK-004-I5.jpeg",
      "/images/products/EVLJ-BLK-004-I4.jpeg",
      "/images/products/EVLJ-BLK-004-I3.jpeg",
      "/images/products/EVLJ-BLK-004-I2.jpeg",
      "/images/products/EVLJ-BLK-004-I1.jpeg"
    ],
    "description": "Chic and versatile, this tan brown leather jacket features quilted sleeves, zip pockets, and a flattering cut — crafted for the modern woman who commands style and sophistication.",
    "highlights": [
      "Material: 100% Genuine Leather",
      "Fit: Slim Fit",
      "Closure: Front Zip",
      "Sizes Available: S, M, L, XL, XXL"
    ],
    "care": [
      "Do not wash or bleach",
      "Use leather conditioner occasionally",
      "Professional leather clean only",
      "Keep away from direct sunlight for extended periods"
    ]
  },
  {
    "slug": "womens-bold-red-cropped-leather-jacket-eliteverse-street-luxe",
    "sku": "EVLJ-BLK-005",
    "name": "Women's Bold Red Cropped Leather Jacket – Eliteverse Street Luxe",
    "gender": "women",
    "category": "jacket",
    "color": "Red",
    "priceMrp": 6499,
    "priceSale": 3499,
    "discountPct": 46,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "images": [
      "/images/products/EVLJ-BLK-005-IP.jpeg",
      "/images/products/EVLJ-BLK-005-I5.jpeg",
      "/images/products/EVLJ-BLK-005-I4.jpeg",
      "/images/products/EVLJ-BLK-005-I3.jpeg",
      "/images/products/EVLJ-BLK-005-I2.jpeg",
      "/images/products/EVLJ-BLK-005-I1.jpeg"
    ],
    "description": "A power-packed red leather jacket designed for bold personalities. With its cropped fit and clean silhouette, this piece makes a confident statement from day to night.",
    "highlights": [
      "Material: 100% Genuine Leather",
      "Fit: Slim Fit",
      "Closure: Front Zip",
      "Sizes Available: S, M, L, XL, XXL"
    ],
    "care": [
      "Do not wash or bleach",
      "Use leather conditioner occasionally",
      "Professional leather clean only",
      "Keep away from direct sunlight for extended periods"
    ]
  },
  {
    "slug": "womens-rustic-brown-vintage-leather-jacket-with-quilted-sleeves-eliteverse-collection",
    "sku": "EVLJ-BLK-003",
    "name": "Women's Rustic Brown Vintage Leather Jacket with Quilted Sleeves – Eliteverse Collection",
    "gender": "women",
    "category": "jacket",
    "color": "Rust",
    "priceMrp": 6499,
    "priceSale": 3899.4,
    "discountPct": 40,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "images": [
      "/images/products/EVLJ-BLK-003-IP.jpeg",
      "/images/products/EVLJ-BLK-003-I4.jpeg",
      "/images/products/EVLJ-BLK-003-I3.jpeg",
      "/images/products/EVLJ-BLK-003-I2.jpeg",
      "/images/products/EVLJ-BLK-003-I1.jpeg",
      "/images/products/EVLJ-BLK-003-I5.jpeg"
    ],
    "description": "Bold. Refined. Timeless. This rustic brown leather jacket adds an edge to your wardrobe with its classic design, premium finish, and quilted arm detailing — crafted to stand out.",
    "highlights": [
      "Material: 100% Genuine Leather",
      "Fit: Slim Fit",
      "Closure: Front Zip",
      "Sizes Available: S, M, L, XL, XXL"
    ],
    "care": [
      "Do not wash or bleach",
      "Use leather conditioner occasionally",
      "Professional leather clean only",
      "Keep away from direct sunlight for extended periods"
    ]
  },
  {
    "slug": "womens-stylish-brown-asymmetrical-leather-jacket-eliteverse-edition",
    "sku": "EVLJ-BLK-002",
    "name": "Women's Stylish Brown Asymmetrical Leather Jacket – Eliteverse Edition",
    "gender": "women",
    "category": "jacket",
    "color": "Brown",
    "priceMrp": 6499,
    "priceSale": 3899.4,
    "discountPct": 40,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "images": [
      "/images/products/EVLJ-BLK-002-IP-1.jpeg",
      "/images/products/EVLJ-BLK-002-I5-1.jpeg",
      "/images/products/EVLJ-BLK-002-I4-1.jpeg",
      "/images/products/EVLJ-BLK-002-I3-1.jpeg",
      "/images/products/EVLJ-BLK-002-I2-1.jpeg",
      "/images/products/EVLJ-BLK-002-I1-1.jpeg"
    ],
    "description": "Make a bold statement with this sleek, slim-fit brown leather jacket for women. Featuring an asymmetrical zipper, flattering fit, and premium finish — it's a wardrobe essential for confident, modern women.",
    "highlights": [
      "Material: 100% Genuine Leather",
      "Fit: Slim Fit",
      "Closure: Front Zip",
      "Sizes Available: S, M, L, XL, XXL"
    ],
    "care": [
      "Do not wash or bleach",
      "Use leather conditioner occasionally",
      "Professional leather clean only",
      "Keep away from direct sunlight for extended periods"
    ]
  },
  {
    "slug": "womens-classic-brown-genuine-leather-biker-jacket-eliteverse-edition",
    "sku": "EVLJ-BLK-001",
    "name": "Women's Classic Brown Genuine Leather Biker Jacket – Eliteverse Edition",
    "gender": "women",
    "category": "jacket",
    "color": "Brown",
    "priceMrp": 6499,
    "priceSale": 3899.4,
    "discountPct": 40,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "images": [
      "/images/products/EVLJ-BLK-001-IP.png",
      "/images/products/EVLJ-BLK-001-I5.jpeg",
      "/images/products/EVLJ-BLK-001-I3.jpeg",
      "/images/products/EVLJ-BLK-001-I2.jpeg",
      "/images/products/EVLJ-BLK-001-I4.jpeg",
      "/images/products/EVLJ-BLK-001-I1.png"
    ],
    "description": "Elevate your look with this timeless brown genuine leather biker jacket. Crafted for comfort, durability, and style — this is your go-to jacket for everyday edge and weekend adventures.",
    "highlights": [
      "Material: 100% Genuine Leather",
      "Fit: Slim Fit",
      "Closure: Front Zip",
      "Sizes Available: S, M, L, XL, XXL"
    ],
    "care": [
      "Do not wash or bleach",
      "Use leather conditioner occasionally",
      "Professional leather clean only",
      "Keep away from direct sunlight for extended periods"
    ]
  }
] as Product[];

export const productMap = new Map(products.map((product) => [product.slug, product]));

export const getProductBySlug = (slug: string) => productMap.get(slug);

export const menProducts = products.filter((product) => product.gender === "men");
export const womenProducts = products.filter((product) => product.gender === "women");
