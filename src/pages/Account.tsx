import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Account() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout().catch(() => undefined);
    navigate("/", { replace: true });
  };

  return (
    <>
      <Navbar />
      <main className="min-h-[55vh] bg-[#F5F7FA] px-4 py-10 sm:px-6 sm:py-14">
        <section className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-smarttech-blue">Your SmartTech account</p>
          <h1 className="mt-2 text-3xl font-bold text-smarttech-navy">Welcome, {user?.fullName}</h1>
          <dl className="mt-7 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-slate-50 p-4"><dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Email</dt><dd className="mt-1 break-all font-medium text-slate-800">{user?.email}</dd></div>
            <div className="rounded-xl bg-slate-50 p-4"><dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Phone</dt><dd className="mt-1 font-medium text-slate-800">{user?.phoneNumber || "Not added"}</dd></div>
          </dl>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/products" className="inline-flex min-h-11 items-center rounded-lg bg-smarttech-blue px-5 py-2.5 font-semibold text-white transition hover:bg-smarttech-navy">Explore products</Link>
            <button type="button" onClick={handleLogout} className="inline-flex min-h-11 items-center rounded-lg border border-slate-300 px-5 py-2.5 font-semibold text-smarttech-navy transition hover:bg-slate-50">Sign out</button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default Account;
