
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import Products from "./pages/Products";
import About from "./pages/About";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Account from "./pages/Account";
import Admin from "./pages/Admin";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CartProvider from "./context/CartProvider";
import AuthProvider from "./context/AuthProvider";
import { GuestOnly, RequireAdmin, RequireAuth } from "./components/auth/RouteGuards";

function NotFound() {
  return (
    <>
      <Navbar />
      <main className="grid min-h-[55vh] place-items-center bg-[#F5F7FA] px-5 py-16 text-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-smarttech-blue">404</p>
          <h1 className="mt-3 text-3xl font-bold text-smarttech-navy">Page not found</h1>
          <p className="mt-3 text-slate-600">This page isn’t available yet.</p>
          <Link to="/" className="mt-6 inline-flex min-h-11 items-center rounded-lg bg-smarttech-blue px-5 py-2.5 font-semibold text-white transition hover:bg-smarttech-navy">
            Back to SmartTech
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/about" element={<About />} />
            <Route element={<GuestOnly />}>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
            </Route>
            <Route element={<RequireAuth />}>
              <Route path="/account" element={<Account />} />
            </Route>
            <Route element={<RequireAdmin />}>
              <Route path="/admin" element={<Admin />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
