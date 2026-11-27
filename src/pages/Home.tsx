
import { lazy, Suspense } from "react";
import {
  Laptop,
  Smartphone,
  Gamepad2,
  Headphones,
  ArrowRight,
  Sparkles,
} from "lucide-react";

import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";

const Hero3DProductShowcase = lazy(
  () => import("../components/Hero3DProductShowcase"),
);

const categories = [
  { name: "Laptops", icon: Laptop },
  { name: "Smartphones", icon: Smartphone },
  { name: "Gaming", icon: Gamepad2 },
  { name: "Accessories", icon: Headphones },
];

const products = [
  {
    name: "Lenovo IdeaPad Gaming",
    category: "Gaming Laptop",
    price: "LKR 230,000",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600",
  },
  {
    name: "Premium Smartphone",
    category: "Smartphone",
    price: "LKR 125,000",
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600",
  },
  {
    name: "Wireless Headphones",
    category: "Accessories",
    price: "LKR 18,500",
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
  },
  {
    name: "Gaming Laptop",
    category: "Gaming Laptop",
    price: "LKR 245,000",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600",
  },
];

function Home() {
  return (
    <>
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="bg-smarttech-light">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 md:grid-cols-2 md:py-28">

            <div>
              <p className="mb-4 font-semibold uppercase tracking-widest text-smarttech-blue">
                Welcome to SmartTech
              </p>

              <h1 className="text-4xl font-bold leading-tight text-smarttech-navy md:text-6xl">
                Discover Your Next Favourite Technology
              </h1>

              <p className="mt-6 max-w-lg text-lg leading-8 text-gray-700">
                Explore the latest electronics, discover
                great deals and find the perfect technology
                for your needs.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#products"
                  className="rounded-lg bg-smarttech-blue px-7 py-3 font-semibold text-white transition hover:bg-smarttech-navy"
                >
                  Explore Products
                </a>

                <a
                  href="#smart-finder"
                  className="rounded-lg border-2 border-smarttech-blue px-7 py-3 font-semibold text-smarttech-blue transition hover:bg-white"
                >
                  Smart Product Finder
                </a>
              </div>
            </div>

            <div className="flex justify-center">
              <Suspense
                fallback={
                  <div
                    className="flex aspect-[4/3] min-h-[290px] w-full max-w-xl items-center justify-center text-sm font-medium text-smarttech-navy/70"
                    role="status"
                  >
                    Loading 3D showcase…
                  </div>
                }
              >
                <Hero3DProductShowcase />
              </Suspense>
            </div>

          </div>
        </section>

        {/* Categories */}
        <section id="categories" className="mx-auto max-w-7xl px-6 py-20">

          <div className="text-center">
            <h2 className="text-3xl font-bold text-smarttech-navy">
              Shop by Category
            </h2>
            <p className="mt-3 text-gray-500">
              Explore our range of technology products.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-4">
            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <a
                  href="#products"
                  key={category.name}
                  className="group rounded-xl border border-gray-200 bg-white p-8 text-center transition hover:-translate-y-1 hover:border-smarttech-sky hover:shadow-lg"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-smarttech-light/50 text-smarttech-blue transition group-hover:bg-smarttech-blue group-hover:text-white">
                    <Icon size={30} />
                  </div>

                  <h3 className="mt-5 font-semibold text-smarttech-navy">
                    {category.name}
                  </h3>
                </a>
              );
            })}
          </div>
        </section>

        {/* Featured Products */}
        <section id="products" className="bg-gray-50 px-6 py-20">

          <div className="mx-auto max-w-7xl">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-semibold text-smarttech-blue">
                  OUR COLLECTION
                </p>
                <h2 className="mt-2 text-3xl font-bold text-smarttech-navy">
                  Featured Products
                </h2>
                <p className="mt-3 text-gray-500">
                  Discover some of our popular products.
                </p>
              </div>

              <a
                href="#products"
                className="flex items-center gap-2 font-semibold text-smarttech-blue hover:text-smarttech-navy"
              >
                View All <ArrowRight size={18} />
              </a>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product.name} {...product} />
              ))}
            </div>
          </div>
        </section>

        {/* Smart Product Finder */}
        <section id="smart-finder" className="px-6 py-20">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 rounded-2xl bg-smarttech-navy p-10 text-white md:flex-row md:p-16">

            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-smarttech-sky">
                <Sparkles size={22} />
                <span className="font-semibold">SMART TECHNOLOGY</span>
              </div>

              <h2 className="mt-4 text-3xl font-bold md:text-4xl">
                Find the Right Product with Smart Product Finder
              </h2>

              <p className="mt-5 leading-7 text-gray-300">
                Tell us what you need, your preferred usage
                and your budget. Our intelligent recommendation
                system will help you discover suitable products.
              </p>

              <a
                href="#smart-finder"
                className="mt-7 inline-flex items-center gap-2 rounded-lg bg-smarttech-sky px-6 py-3 font-semibold text-smarttech-navy transition hover:bg-white"
              >
                Try Smart Finder <ArrowRight size={18} />
              </a>
            </div>

            <div className="flex h-40 w-40 shrink-0 items-center justify-center rounded-full bg-white/10">
              <Sparkles size={85} className="text-smarttech-sky" />
            </div>

          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Home;
