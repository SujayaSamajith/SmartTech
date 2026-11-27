
import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";

const products = [
  {
    name: "Lenovo IdeaPad Gaming",
    category: "Laptops",
    price: "LKR 230,000",
    amount: 230000,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600",
  },
  {
    name: "ASUS TUF Gaming",
    category: "Laptops",
    price: "LKR 245,000",
    amount: 245000,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600",
  },
  {
    name: "Premium Smartphone",
    category: "Smartphones",
    price: "LKR 125,000",
    amount: 125000,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600",
  },
  {
    name: "Wireless Headphones",
    category: "Accessories",
    price: "LKR 18,500",
    amount: 18500,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
  },
  {
    name: "Gaming Laptop",
    category: "Gaming",
    price: "LKR 210,000",
    amount: 210000,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600",
  },
  {
    name: "Modern Smartphone",
    category: "Smartphones",
    price: "LKR 95,000",
    amount: 95000,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600",
  },
  {
    name: "Computer Accessories",
    category: "Accessories",
    price: "LKR 12,500",
    amount: 12500,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600",
  },
  {
    name: "Business Laptop",
    category: "Laptops",
    price: "LKR 175,000",
    amount: 175000,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600",
  },
];

const categories = [
  "All Products",
  "Laptops",
  "Smartphones",
  "Gaming",
  "Accessories",
];

function Products() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("All Products");
  const [sort, setSort] = useState("default");

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === "All Products" ||
        product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });

    if (sort === "low-high") {
      result.sort((a, b) => a.amount - b.amount);
    } else if (sort === "high-low") {
      result.sort((a, b) => b.amount - a.amount);
    } else if (sort === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [search, selectedCategory, sort]);

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50">

        {/* Page Heading */}
        <section className="bg-smarttech-light px-6 py-12">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm font-medium text-smarttech-blue">
              Home / Products
            </p>

            <h1 className="mt-4 text-4xl font-bold text-smarttech-navy">
              Explore Our Products
            </h1>

            <p className="mt-3 text-gray-700">
              Find the right technology for your everyday needs.
            </p>
          </div>
        </section>

        {/* Product Listing */}
        <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">

          {/* Search and Sorting */}
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row">

            <div className="flex items-center gap-3 rounded-lg border border-gray-300 bg-white px-4 py-3 md:w-96">
              <Search size={20} className="text-gray-500" />

              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full outline-none"
              />
            </div>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-smarttech-navy outline-none"
            >
              <option value="default">Sort: Default</option>
              <option value="low-high">Price: Low to High</option>
              <option value="high-low">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>

          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-4">

            {/* Category Sidebar */}
            <aside className="h-fit rounded-xl border border-gray-200 bg-white p-5">

              <div className="mb-5 flex items-center gap-2">
                <SlidersHorizontal
                  size={20}
                  className="text-smarttech-blue"
                />
                <h2 className="text-lg font-bold text-smarttech-navy">
                  Categories
                </h2>
              </div>

              <div className="flex flex-row flex-wrap gap-2 md:flex-col">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-lg px-4 py-3 text-left text-sm font-medium transition ${
                      selectedCategory === category
                        ? "bg-smarttech-blue text-white"
                        : "bg-gray-50 text-gray-700 hover:bg-smarttech-light"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

            </aside>

            {/* Products Grid */}
            <div className="md:col-span-3">

              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-bold text-smarttech-navy">
                  {selectedCategory}
                </h2>

                <p className="text-sm text-gray-500">
                  {filteredProducts.length} products found
                </p>
              </div>

              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.name}
                      name={product.name}
                      category={product.category}
                      price={product.price}
                      image={product.image}
                      rating={product.rating}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-xl bg-white p-12 text-center">
                  <h3 className="text-xl font-semibold text-smarttech-navy">
                    No products found
                  </h3>
                  <p className="mt-2 text-gray-500">
                    Try another search or select a different category.
                  </p>
                  <button
                    onClick={() => {
                      setSearch("");
                      setSelectedCategory("All Products");
                    }}
                    className="mt-5 rounded-lg bg-smarttech-blue px-5 py-2 text-white"
                  >
                    Clear Filters
                  </button>
                </div>
              )}

            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Products;
