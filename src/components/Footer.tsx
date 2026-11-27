
function Footer() {
  return (
    <footer className="bg-smarttech-navy px-6 py-10 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">

        <div>
          <h2 className="text-2xl font-bold">
            Smart<span className="text-smarttech-sky">Tech</span>
          </h2>
          <p className="mt-3 max-w-sm text-sm text-gray-300">
            Discover the latest technology and find
            the right products for your needs.
          </p>
        </div>

        <div>
          <h3 className="font-semibold">Quick Links</h3>
          <div className="mt-3 flex flex-col gap-2 text-sm text-gray-300">
            <a href="/">Home</a>
            <a href="#categories">Categories</a>
            <a href="#products">Products</a>
            <a href="#smart-finder">Smart Product Finder</a>
          </div>
        </div>

        <div>
          <h3 className="font-semibold">Customer Support</h3>
          <div className="mt-3 flex flex-col gap-2 text-sm text-gray-300">
            <a href="#contact">Contact Us</a>
            <a href="#faq">FAQs</a>
            <a href="#privacy">Privacy Policy</a>
            <a href={`${import.meta.env.BASE_URL}models/CREDITS.md`}>3D Model Credits</a>
          </div>
        </div>

      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-white/20 pt-5 text-center text-sm text-gray-300">
        © 2026 SmartTech. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
