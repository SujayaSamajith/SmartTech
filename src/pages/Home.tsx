import { lazy, Suspense } from "react";
import {
  ArrowRight,
  BadgeCheck,
  CreditCard,
  Headphones,
  Headset,
  Laptop,
  Monitor,
  SearchCheck,
  Smartphone,
  Sparkles,
  Truck,
} from "lucide-react";
import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";
import { products } from "../data/products";

const Hero3DProductShowcase = lazy(
  () => import("../components/Hero3DProductShowcase"),
);

const categories = [
  {
    name: "Laptops",
    description: "Work, study and create",
    icon: Laptop,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1000&q=82",
  },
  {
    name: "Smartphones",
    description: "Everyday, made smarter",
    icon: Smartphone,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1000&q=82",
  },
  {
    name: "Monitors",
    description: "Clearer views for every setup",
    icon: Monitor,
    image: "https://images.unsplash.com/photo-1639413665566-2f75adf7b7ca?auto=format&fit=crop&w=1000&q=82",
  },
  {
    name: "Accessories",
    description: "The details that connect",
    icon: Headphones,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=82",
  },
];

const featuredProductIds = [
  "lenovo-ideapad-gaming",
  "premium-smartphone",
  "wireless-headphones",
  "asus-tuf-gaming",
];
const featuredProducts = featuredProductIds
  .map((id) => products.find((product) => product.id === id))
  .filter((product) => product !== undefined);

const storeBenefits = [
  {
    title: "Secure Payments",
    description: "Review available payment methods before placing an order.",
    icon: CreditCard,
  },
  {
    title: "Warranty Information",
    description: "Check product listings for available warranty details.",
    icon: BadgeCheck,
  },
  {
    title: "Delivery Options",
    description: "Look for delivery options and timing where available.",
    icon: Truck,
  },
  {
    title: "Customer Support",
    description: "Get help with choosing devices and managing an order.",
    icon: Headset,
  },
];

function Home() {
  return (
    <>
      <Navbar />

      <main>
        <section className="relative isolate overflow-hidden bg-[linear-gradient(125deg,#DDF6FC_0%,#A0E0EF_48%,#EFFBFE_100%)]">
          <div
            className="pointer-events-none absolute -right-40 top-8 -z-10 h-[34rem] w-[34rem] rounded-full bg-white/35 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-48 left-[38%] -z-10 h-[28rem] w-[48rem] rounded-full bg-smarttech-sky/20 blur-3xl"
            aria-hidden="true"
          />
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-14 sm:px-8 sm:py-16 md:grid-cols-2 md:gap-5 lg:min-h-[85vh] lg:gap-8 lg:px-10 lg:py-12">
            <div className="relative z-10 max-w-2xl">
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-smarttech-blue/15 bg-white/55 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-smarttech-blue shadow-sm backdrop-blur-sm sm:text-sm">
                <Sparkles size={15} aria-hidden="true" />
                Welcome to SmartTech
              </p>

              <h1 className="max-w-xl text-4xl font-bold leading-[1.08] tracking-tight text-smarttech-navy sm:text-5xl lg:text-6xl xl:text-7xl">
                Discover Your Next Favourite Technology
              </h1>

              <p className="mt-6 max-w-lg text-base leading-7 text-smarttech-navy/80 sm:text-lg sm:leading-8">
                Explore the latest electronics, discover great deals and find
                the perfect technology for your needs.
              </p>

              <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
                <a
                  href="#products"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-smarttech-blue px-6 py-3 font-semibold text-white shadow-lg shadow-smarttech-navy/15 transition hover:-translate-y-0.5 hover:bg-smarttech-navy focus:outline-none focus-visible:ring-4 focus-visible:ring-smarttech-blue/25 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:px-7"
                >
                  Explore Products <ArrowRight size={18} aria-hidden="true" />
                </a>
                <a
                  href="#smart-finder"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-smarttech-blue/60 bg-white/45 px-6 py-3 font-semibold text-smarttech-blue backdrop-blur-sm transition hover:-translate-y-0.5 hover:bg-white/80 focus:outline-none focus-visible:ring-4 focus-visible:ring-smarttech-blue/20 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:px-7"
                >
                  Smart Product Finder
                </a>
              </div>

              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-smarttech-navy/70">
                <span className="inline-flex items-center gap-2">
                  <BadgeCheck size={17} className="text-smarttech-blue" aria-hidden="true" />
                  Curated technology
                </span>
                <span className="inline-flex items-center gap-2">
                  <SearchCheck size={17} className="text-smarttech-blue" aria-hidden="true" />
                  Find the right fit
                </span>
              </div>
            </div>

            <div className="relative z-10 flex min-w-0 justify-center md:-mr-3 lg:-mr-8">
              <Suspense
                fallback={
                  <div
                    className="flex aspect-[1.12/1] min-h-[340px] w-full max-w-2xl items-center justify-center rounded-[2rem] text-sm font-medium text-smarttech-navy/70 sm:min-h-[420px]"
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

        <section id="categories" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-smarttech-blue">
              Find your next favourite
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-smarttech-navy sm:text-4xl">
              Shop by Category
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
              Explore devices and accessories for work, play and everything in between.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-5 lg:grid-cols-4">
            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <a
                  href="#products"
                  key={category.name}
                  aria-label={`Explore ${category.name}`}
                  className="group relative isolate flex min-h-[190px] overflow-hidden rounded-2xl bg-smarttech-navy shadow-[0_14px_34px_rgba(27,54,93,0.12)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_42px_rgba(27,54,93,0.2)] focus:outline-none focus-visible:ring-4 focus-visible:ring-smarttech-sky/60 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:min-h-[250px] lg:min-h-[285px]"
                >
                  <img
                    src={category.image}
                    alt={`${category.name} products`}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07182E]/90 via-[#07182E]/25 to-[#07182E]/5" />
                  <div className="mt-auto flex w-full items-end justify-between gap-2 p-4 text-white sm:p-5">
                    <div>
                      <span className="mb-3 grid h-9 w-9 place-items-center rounded-xl border border-white/25 bg-white/15 backdrop-blur-sm sm:h-10 sm:w-10">
                        <Icon size={19} aria-hidden="true" />
                      </span>
                      <h3 className="text-base font-bold sm:text-xl">{category.name}</h3>
                      <p className="mt-1 hidden text-xs text-white/80 sm:block sm:text-sm">
                        {category.description}
                      </p>
                    </div>
                    <span className="mb-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/15 transition group-hover:bg-white group-hover:text-smarttech-blue motion-reduce:transition-none">
                      <ArrowRight size={17} aria-hidden="true" />
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </section>

        <section id="products" className="bg-[#F5F8FB] px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-wrap items-end justify-between gap-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-smarttech-blue">
                  Our collection
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-smarttech-navy sm:text-4xl">
                  Featured Products
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
                  A few popular picks from the SmartTech collection.
                </p>
              </div>

              <Link
                to="/products"
                className="group inline-flex min-h-11 items-center gap-2 rounded-lg px-2 font-semibold text-smarttech-blue transition hover:text-smarttech-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-smarttech-blue"
              >
                View All Products
                <ArrowRight size={18} className="transition group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:mt-10 lg:grid-cols-4">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} variant="featured" productId={product.id} {...product} />
              ))}
            </div>
          </div>
        </section>

        <section id="smart-finder" className="px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="relative isolate mx-auto flex max-w-7xl flex-col justify-between gap-10 overflow-hidden rounded-[2rem] bg-gradient-to-br from-smarttech-navy via-[#174878] to-smarttech-blue p-7 text-white shadow-xl shadow-smarttech-navy/15 sm:p-10 md:flex-row md:items-center md:p-14">
            <div className="pointer-events-none absolute -right-16 -top-28 -z-10 h-80 w-80 rounded-full border border-white/10" aria-hidden="true">
              <div className="absolute inset-8 rounded-full border border-white/10" />
              <div className="absolute inset-16 rounded-full border border-white/10" />
            </div>
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-smarttech-sky">
                <Sparkles size={15} aria-hidden="true" />
                A smarter way to choose
              </div>
              <h2 className="mt-5 max-w-xl text-3xl font-bold leading-tight sm:text-4xl">
                Find the Perfect Tech for You
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-blue-50/85 sm:text-base">
                Smart Product Finder is planned to help match your needs and budget with suitable devices. In the meantime, browse the current product listings.
              </p>
              <Link
                to="/products"
                className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-xl bg-smarttech-sky px-6 py-3 font-semibold text-smarttech-navy shadow-sm transition hover:-translate-y-0.5 hover:bg-white focus:outline-none focus-visible:ring-4 focus-visible:ring-white/30 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                Browse Products <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>

            <div className="flex h-36 w-36 shrink-0 items-center justify-center self-center rounded-full border border-white/15 bg-white/[0.08] shadow-[0_0_70px_rgba(96,193,229,0.16)] sm:h-44 sm:w-44 md:mr-4">
              <Sparkles size={76} strokeWidth={1.3} className="text-smarttech-sky sm:h-24 sm:w-24" aria-hidden="true" />
            </div>
          </div>
        </section>

        <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-smarttech-blue">
                Shop with confidence
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-smarttech-navy sm:text-4xl">
                Why Shop With SmartTech
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
                Helpful details to consider as you choose your next device.
              </p>
            </div>

            <div className="mt-9 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-12 lg:grid-cols-4">
              {storeBenefits.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <article
                    key={benefit.title}
                    className="rounded-2xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50 p-5 shadow-[0_8px_24px_rgba(27,54,93,0.05)] sm:p-6"
                  >
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-smarttech-light/45 text-smarttech-blue">
                      <Icon size={23} aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 text-base font-bold text-smarttech-navy">{benefit.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{benefit.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="px-5 pb-16 pt-5 sm:px-8 sm:pb-20 lg:px-10">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 rounded-3xl border border-smarttech-sky/35 bg-gradient-to-r from-[#F2FBFE] via-white to-[#E5F7FC] p-6 sm:p-9 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-smarttech-blue">Special Offers</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-smarttech-navy sm:text-3xl">
                Verified deals, when they’re available
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
                There are no verified discount details in the current product data. We’ll show confirmed offers here when that information is available.
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl border border-smarttech-blue/30 bg-white px-5 py-3 font-semibold text-smarttech-blue shadow-sm transition hover:border-smarttech-blue hover:bg-smarttech-blue hover:text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-smarttech-blue/20 motion-reduce:transition-none"
            >
              Browse Products <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Home;
