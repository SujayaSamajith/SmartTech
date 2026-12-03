export type Product = {
  id: string;
  name: string;
  category: string;
  price: string;
  amount: number;
  rating: number;
  image: string;
  brand?: string;
  description?: string;
  images?: string[];
  specifications?: Record<string, string>;
  stock?: number;
  reviewCount?: number;
};

export const products: Product[] = [
  {
    id: "lenovo-ideapad-gaming",
    name: "Lenovo IdeaPad Gaming",
    category: "Laptops",
    brand: "Lenovo",
    price: "LKR 230,000",
    amount: 230000,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=82",
  },
  {
    id: "asus-tuf-gaming",
    name: "ASUS TUF Gaming",
    category: "Laptops",
    brand: "ASUS",
    price: "LKR 245,000",
    amount: 245000,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=900&q=82",
  },
  {
    id: "premium-smartphone",
    name: "Premium Smartphone",
    category: "Smartphones",
    price: "LKR 125,000",
    amount: 125000,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=82",
  },
  {
    id: "wireless-headphones",
    name: "Wireless Headphones",
    category: "Accessories",
    price: "LKR 18,500",
    amount: 18500,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=82",
  },
  {
    id: "gaming-laptop",
    name: "Gaming Laptop",
    category: "Gaming",
    price: "LKR 210,000",
    amount: 210000,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=900&q=82",
  },
  {
    id: "modern-smartphone",
    name: "Modern Smartphone",
    category: "Smartphones",
    price: "LKR 95,000",
    amount: 95000,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=900&q=82",
  },
  {
    id: "computer-accessories",
    name: "Computer Accessories",
    category: "Accessories",
    price: "LKR 12,500",
    amount: 12500,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=82",
  },
  {
    id: "business-laptop",
    name: "Business Laptop",
    category: "Laptops",
    price: "LKR 175,000",
    amount: 175000,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=900&q=82",
  },
];

export function getProductById(id: string | undefined) {
  return products.find((product) => product.id === id);
}
