
import { Link } from "react-router-dom";

import {
  Search,
  ShoppingCart,
  UserRound,
  Menu,
} from "lucide-react";

function Navbar() {
  return (
    <header className="bg-smarttech-navy text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-5">

        {/* Logo */}
        <Link to="/" className="text-2xl font-bold tracking-wide">
          Smart<span className="text-smarttech-sky">Tech</span>
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link to="/" className="hover:text-smarttech-sky">
            Home
          </Link>

          <Link to="/products" className="hover:text-smarttech-sky">
            Products
          </Link>

          <Link to="/smart-finder" className="hover:text-smarttech-sky">
            Smart Finder
          </Link>

          <Link to="/about" className="hover:text-smarttech-sky">
            About
          </Link>
        </nav>

        {/* Search */}
        <div className="hidden items-center rounded-lg bg-white px-3 py-2 md:flex">
          <Search size={19} className="text-gray-500" />

          <input
            type="text"
            placeholder="Search products..."
            className="ml-2 w-36 bg-transparent text-sm text-gray-800 outline-none lg:w-48"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <Link to="/login" aria-label="Account">
            <UserRound size={22} />
          </Link>

          <Link to="/cart" aria-label="Shopping cart">
            <ShoppingCart size={22} />
          </Link>

          <button className="md:hidden" aria-label="Open menu">
            <Menu size={24} />
          </button>
        </div>

      </div>
    </header>
  );
}

export default Navbar;
