import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Cpu, ShieldCheck, Sparkles, Zap } from "lucide-react";
import Navbar from "../Navbar";
import Footer from "../Footer";
import AuthWelcomeAtmosphere from "./AuthWelcomeAtmosphere";

type AuthPageLayoutProps = {
  welcomeTitle: string;
  welcomeDescription: string;
  children: ReactNode;
  floatingVisual?: ReactNode;
  showInfoCardOnMobile?: boolean;
};

function AuthPageLayout({
  welcomeTitle,
  welcomeDescription,
  children,
  floatingVisual,
  showInfoCardOnMobile = false,
}: AuthPageLayoutProps) {
  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      <Navbar />

      <main className="relative isolate overflow-hidden px-4 py-4 sm:px-6 sm:py-6 lg:py-4">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-[#E6F7FC] to-transparent"
          aria-hidden="true"
        />
        <div className="relative mx-auto grid max-w-6xl overflow-hidden rounded-[1.75rem] border border-white bg-white shadow-[0_28px_90px_rgba(27,54,93,0.15)] lg:grid-cols-[0.95fr_1.05fr]">
          <aside className="auth-welcome-panel relative isolate flex min-h-[220px] flex-col justify-between overflow-hidden px-6 py-7 text-white sm:min-h-[255px] sm:px-10 sm:py-9 lg:min-h-[600px] lg:px-12 lg:py-10">
            <AuthWelcomeAtmosphere />

            <div className="relative z-10">
              <Link to="/" className="auth-welcome-enter auth-welcome-enter--logo inline-flex items-center gap-2 text-xl font-bold tracking-wide">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/15 text-smarttech-sky ring-1 ring-white/15">
                  <Cpu size={19} aria-hidden="true" />
                </span>
                <span>
                  Smart<span className="text-smarttech-sky">Tech</span>
                </span>
              </Link>

              <div className="auth-welcome-enter auth-welcome-enter--badge mt-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/85 backdrop-blur-sm sm:mt-9">
                <Sparkles size={13} className="text-smarttech-sky" aria-hidden="true" />
                Your tech, thoughtfully chosen
              </div>

              <h1 className="auth-welcome-enter auth-welcome-enter--heading mt-4 max-w-md text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:mt-6 lg:text-[2.65rem]">
                {welcomeTitle}
              </h1>
              <p className="auth-welcome-enter auth-welcome-enter--description mt-3 max-w-md text-sm leading-6 text-blue-50/85 sm:text-base sm:leading-7">
                {welcomeDescription}
              </p>
            </div>

            {floatingVisual && (
              <div className="relative z-10 my-4 flex min-h-[150px] w-full flex-1 items-center justify-center sm:min-h-[175px] lg:my-2">
                {floatingVisual}
              </div>
            )}

            <div
              className={`auth-welcome-enter auth-welcome-enter--card relative z-10 mt-8 rounded-2xl border border-white/15 bg-white/[0.08] p-4 backdrop-blur-md ${showInfoCardOnMobile ? "block" : "hidden sm:block"} lg:mt-12 lg:max-w-sm`}
            >
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-smarttech-sky/15 text-smarttech-sky">
                  <ShieldCheck size={21} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold">A smarter way to shop tech</p>
                  <p className="mt-0.5 text-xs leading-5 text-blue-50/70">
                    Explore the devices and accessories that fit your day.
                  </p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-medium text-blue-50/80">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1.5">
                  <Zap size={12} className="text-smarttech-sky" aria-hidden="true" />
                  Latest devices
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1.5">
                  <Cpu size={12} className="text-smarttech-sky" aria-hidden="true" />
                  Everyday essentials
                </span>
              </div>
            </div>
          </aside>

          <section className="flex items-center justify-center px-5 py-7 sm:px-10 sm:py-8 lg:px-10 lg:py-8">
            <div className="w-full max-w-md">{children}</div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default AuthPageLayout;
