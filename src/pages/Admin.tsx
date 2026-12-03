import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";

function Admin() {
  const { user } = useAuth();
  return (
    <>
      <Navbar />
      <main className="min-h-[55vh] bg-[#F5F7FA] px-4 py-10 sm:px-6 sm:py-14">
        <section className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-smarttech-blue">Administrator</p>
          <h1 className="mt-2 text-3xl font-bold text-smarttech-navy">Welcome, {user?.fullName}</h1>
          <p className="mt-3 text-slate-600">Your administrator session is active. Admin tools can be added here in a later phase.</p>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default Admin;
