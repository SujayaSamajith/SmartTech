import {
  ArrowRight,
  Compass,
  Headphones,
  Laptop,
  Monitor,
  Search,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Target,
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const benefits = [
  {
    title: "Easy Product Discovery",
    description: "Browse electronics by category and explore product details in one place.",
    icon: Search,
  },
  {
    title: "Smart Product Recommendations",
    description: "The planned Smart Finder will help connect product options with your needs and budget.",
    icon: Sparkles,
  },
  {
    title: "User-Friendly Shopping",
    description: "A clear, straightforward experience makes it easier to explore technology.",
    icon: ShoppingBag,
  },
  {
    title: "A Range of Electronics",
    description: "Explore laptops, smartphones, monitors, headphones and other accessories.",
    icon: Laptop,
  },
];

function About() {
  return (
    <>
      <Navbar />

      <main className="overflow-hidden bg-white">
        <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#F5F7FA] via-[#E8F8FC] to-[#C9EEF7]">
          <div className="pointer-events-none absolute -right-40 -top-36 -z-10 h-[34rem] w-[34rem] rounded-full border border-smarttech-blue/10" aria-hidden="true">
            <div className="absolute inset-10 rounded-full border border-smarttech-blue/10" />
            <div className="absolute inset-20 rounded-full border border-smarttech-blue/10" />
          </div>

          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 lg:px-10 lg:py-24">
            <div className="about-enter about-enter--one max-w-2xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-smarttech-blue/15 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-smarttech-blue shadow-sm sm:text-sm">
                <Sparkles size={15} aria-hidden="true" />
                About SmartTech
              </p>
              <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-smarttech-navy sm:text-5xl lg:text-6xl">
                About SmartTech
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-slate-700 sm:text-lg sm:leading-8">
                Discover technology that matches your lifestyle, work and entertainment needs.
              </p>
              <Link
                to="/products"
                className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-xl bg-smarttech-blue px-6 py-3 font-semibold text-white shadow-lg shadow-smarttech-navy/15 transition hover:-translate-y-0.5 hover:bg-smarttech-navy focus:outline-none focus-visible:ring-4 focus-visible:ring-smarttech-sky/40 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                Explore Products <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>

            <div className="about-enter about-enter--two relative mx-auto w-full max-w-2xl">
              <div className="absolute -inset-3 rounded-[2rem] bg-smarttech-sky/25 blur-2xl" aria-hidden="true" />
              <div className="relative h-[280px] overflow-hidden rounded-[1.75rem] border border-white/80 bg-smarttech-navy shadow-[0_28px_70px_rgba(27,54,93,0.2)] sm:h-[390px] lg:h-[450px]">
                <img
                  src="https://images.unsplash.com/photo-1639413665566-2f75adf7b7ca?auto=format&fit=crop&w=1400&q=85"
                  alt="Computer monitor on a clean desk setup"
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07182E]/75 via-[#07182E]/5 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 sm:bottom-6 sm:left-6 sm:right-6">
                  <div className="rounded-2xl border border-white/20 bg-[#102B4C]/65 px-4 py-3 text-white shadow-lg backdrop-blur-md sm:px-5 sm:py-4">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-smarttech-sky sm:text-xs">
                      Find what fits you
                    </p>
                    <p className="mt-1 text-sm font-semibold sm:text-base">
                      Explore the world of SmartTech
                    </p>
                  </div>
                  <div className="hidden shrink-0 gap-2 sm:flex" aria-hidden="true">
                    {[Laptop, Smartphone, Monitor, Headphones].map((Icon, index) => (
                      <span key={index} className="grid h-10 w-10 place-items-center rounded-xl border border-white/20 bg-white/15 text-white backdrop-blur-sm">
                        <Icon size={18} />
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div className="about-enter about-enter--one">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-smarttech-blue">Our platform</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-smarttech-navy sm:text-4xl">
                Who We Are
              </h2>
            </div>
            <div className="about-enter about-enter--two space-y-4 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              <p>
                SmartTech is an electronics e-commerce platform designed to help customers explore technology products in one place.
              </p>
              <p>
                Browse different electronics categories, learn about available products and discover options that may suit your everyday needs, work or entertainment.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-5 md:mt-16 md:grid-cols-2">
            <article className="about-enter about-enter--one group rounded-3xl border border-slate-200/80 bg-gradient-to-br from-white to-[#F3FAFC] p-6 shadow-[0_14px_36px_rgba(27,54,93,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_44px_rgba(27,54,93,0.11)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-8">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-smarttech-blue/10 text-smarttech-blue">
                <Target size={23} aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-2xl font-bold text-smarttech-navy">Our Mission</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
                To make discovering and choosing suitable technology products easier through a user-friendly shopping experience.
              </p>
            </article>

            <article className="about-enter about-enter--two group rounded-3xl border border-smarttech-sky/35 bg-gradient-to-br from-[#EFFBFE] to-white p-6 shadow-[0_14px_36px_rgba(27,54,93,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_44px_rgba(27,54,93,0.11)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-8">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-smarttech-sky/20 text-smarttech-blue">
                <Compass size={23} aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-2xl font-bold text-smarttech-navy">Our Vision</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
                To create a smarter electronics shopping experience by combining technology, convenience and personalized product discovery.
              </p>
            </article>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-gradient-to-br from-smarttech-navy via-[#194570] to-smarttech-blue px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-10 lg:py-24">
          <div className="pointer-events-none absolute -right-20 -top-44 -z-10 h-[34rem] w-[34rem] rounded-full border border-white/10" aria-hidden="true">
            <div className="absolute inset-10 rounded-full border border-white/10" />
            <div className="absolute inset-20 rounded-full border border-white/10" />
          </div>
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-16">
            <div className="about-enter about-enter--one">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-bold uppercase tracking-[0.16em] text-smarttech-sky">
                <Sparkles size={15} aria-hidden="true" />
                Personalized discovery
              </p>
              <h2 className="mt-5 max-w-2xl text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                Smart Product Finder
              </h2>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-blue-50/85 sm:text-base sm:leading-8">
                Customers will be able to enter their intended use, budget and product requirements to discover relevant options. The planned recommendation approach uses TF-IDF to represent product descriptions and cosine similarity to compare them with a customer’s request.
              </p>
              <p className="mt-5 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.08] px-3.5 py-2 text-xs font-medium text-blue-50/90">
                <span className="h-2 w-2 rounded-full bg-smarttech-sky" aria-hidden="true" />
                Product Finder page is not available yet
              </p>
            </div>

            <div className="about-enter about-enter--two grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/15 bg-white/[0.08] p-5 backdrop-blur-sm sm:p-6">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-smarttech-sky">Step 01</p>
                <h3 className="mt-3 text-lg font-bold">Describe your needs</h3>
                <p className="mt-2 text-sm leading-6 text-blue-50/75">Share intended use, budget and product requirements.</p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/[0.08] p-5 backdrop-blur-sm sm:p-6">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-smarttech-sky">Step 02</p>
                <h3 className="mt-3 text-lg font-bold">Find relevant options</h3>
                <p className="mt-2 text-sm leading-6 text-blue-50/75">Compare the request with product descriptions using planned similarity methods.</p>
              </div>
              <Link
                to="/products"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-smarttech-sky px-5 py-3 font-semibold text-smarttech-navy transition hover:-translate-y-0.5 hover:bg-white focus:outline-none focus-visible:ring-4 focus-visible:ring-white/30 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:col-span-2"
              >
                Browse Products in the meantime <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-smarttech-blue">The SmartTech experience</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-smarttech-navy sm:text-4xl">
              Why Choose SmartTech?
            </h2>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-12 lg:grid-cols-4">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <article
                  key={benefit.title}
                  className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_10px_30px_rgba(27,54,93,0.05)] transition duration-300 hover:-translate-y-1 hover:border-smarttech-sky/50 hover:shadow-[0_20px_40px_rgba(27,54,93,0.11)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-6"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-smarttech-light/40 text-smarttech-blue transition group-hover:bg-smarttech-blue group-hover:text-white motion-reduce:transition-none">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-base font-bold leading-6 text-smarttech-navy">{benefit.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{benefit.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="bg-[#F5F7FA] px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="about-enter mx-auto max-w-7xl rounded-[2rem] border border-smarttech-sky/30 bg-gradient-to-r from-[#E8F8FC] via-white to-[#D9F3FA] px-6 py-10 text-center shadow-sm sm:px-10 sm:py-14">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-smarttech-blue">Start exploring</p>
            <h2 className="mx-auto mt-3 max-w-3xl text-3xl font-bold tracking-tight text-smarttech-navy sm:text-4xl">
              Find Your Next Favourite Technology.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
              Explore our electronics collection and discover products that suit your needs.
            </p>
            <Link
              to="/products"
              className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-xl bg-smarttech-blue px-6 py-3 font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-smarttech-navy focus:outline-none focus-visible:ring-4 focus-visible:ring-smarttech-sky/40 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              Explore Products <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default About;
