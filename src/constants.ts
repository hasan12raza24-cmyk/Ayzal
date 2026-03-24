import { Product } from "./types";

export const BRAND_STRATEGY = {
  name: "Ayzal",
  personality: ["Bold", "Sophisticated", "Accessible", "Trend-setting"],
  tone: "Confident, aspirational, yet relatable.",
  usp: "High-Street Luxury, Street-Smart Prices. Tailored for the Indian urban fit.",
  emotionalTrigger: "Confidence and Social Status.",
  whyChooseUs: "Ayzal combines the aesthetic of luxury fashion with the accessibility of street prices, ensuring every piece feels like a statement without breaking the bank."
};

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Midnight Silk Oversized Shirt",
    price: 1899,
    originalPrice: 2499,
    image: "https://picsum.photos/seed/shirt1/800/1000",
    category: "Shirts",
    description: "A premium silk-blend oversized shirt designed for the urban night. Breathable, wrinkle-resistant, and effortlessly cool.",
    sizes: ["S", "M", "L", "XL"],
    stock: 5,
    reviews: [
      { id: "r1", user: "Arjun K.", rating: 5, comment: "The fit is insane. Feels way more expensive than it is.", date: "2 days ago", verified: true },
      { id: "r2", user: "Priya S.", rating: 4, comment: "Love the fabric. A bit long for me but looks great tucked in.", date: "1 week ago", verified: true }
    ]
  },
  {
    id: "2",
    name: "Urban Cargo Joggers - Sand",
    price: 2199,
    originalPrice: 2999,
    image: "https://picsum.photos/seed/cargo1/800/1000",
    category: "Bottoms",
    description: "Heavyweight cotton cargo joggers with reinforced stitching. Perfect for the street-style enthusiast.",
    sizes: ["30", "32", "34", "36"],
    stock: 12,
    reviews: []
  },
  {
    id: "3",
    name: "Signature Boxy Tee - Charcoal",
    price: 999,
    originalPrice: 1499,
    image: "https://picsum.photos/seed/tee1/800/1000",
    category: "Tees",
    description: "240 GSM premium cotton boxy tee. Minimalist branding, maximum impact.",
    sizes: ["S", "M", "L", "XL"],
    stock: 20,
    reviews: []
  },
  {
    id: "4",
    name: "Ayzal Classic Bomber Jacket",
    price: 3499,
    originalPrice: 4999,
    image: "https://picsum.photos/seed/jacket1/800/1000",
    category: "Outerwear",
    description: "Water-resistant, satin-finish bomber jacket. The ultimate layering piece for the Indian winter.",
    sizes: ["M", "L", "XL"],
    stock: 3,
    reviews: []
  }
];

export const TRUST_BADGES = [
  { icon: "Truck", label: "Free Shipping", sub: "On orders above ₹1499" },
  { icon: "RotateCcw", label: "7-Day Returns", sub: "No questions asked" },
  { icon: "ShieldCheck", label: "Secure Payment", sub: "100% encrypted" },
  { icon: "Star", label: "4.8/5 Rating", sub: "10,000+ Happy Customers" }
];
