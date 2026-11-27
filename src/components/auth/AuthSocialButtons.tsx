type SocialProvider = "Google" | "Apple";

type AuthSocialButtonsProps = {
  onSelect: (provider: SocialProvider) => void;
};

function GoogleLogo() {
  return (
    <svg viewBox="0 0 48 48" className="h-[19px] w-[19px]" aria-hidden="true">
      <path fill="#4285F4" d="M43.6 20.5H42V20H24v8h11.3A12 12 0 1 1 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7A20 20 0 1 0 44 24c0-1.2-.1-2.4-.4-3.5Z" />
      <path fill="#34A853" d="M6.3 14.7 12.9 19A12 12 0 0 1 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7A20 20 0 0 0 24 4C16.6 4 10.2 8.2 6.3 14.7Z" />
      <path fill="#FBBC05" d="M24 44c5.3 0 10.1-2 13.7-5.3l-6.3-5.2A12 12 0 0 1 12.8 29l-6.5 5A20 20 0 0 0 24 44Z" />
      <path fill="#EA4335" d="M43.6 20.5H42V20H24v8h11.3a12 12 0 0 1-3.9 5.5l6.3 5.2C41.3 35.1 44 30 44 24c0-1.2-.1-2.4-.4-3.5Z" />
    </svg>
  );
}

function AppleLogo() {
  return (
    <svg viewBox="0 0 384 512" className="h-[18px] w-[16px] fill-current" aria-hidden="true">
      <path d="M318.7 268.7c-.2-36.7 16.4-64.3 49.6-84.6-18.7-26.7-47-41.4-84.5-44.2-35.5-2.8-74.3 20.8-88.5 20.8-15 0-49.4-19.8-76.2-19.8C63.8 141.8 0 193.8 0 280.2c0 25.5 4.7 51.8 14.1 78.9 12.6 36.7 58 126.6 105.4 125.1 24.8-.6 42.3-17.6 74.9-17.6 31.6 0 47.8 17.6 75.5 17.6 47.8-.7 88.9-82.4 100.9-119.2-64.1-30.2-52.1-93.9-52.1-96.3ZM262.5 105.5c26-31 23.6-59.3 22.8-69.5-22.9 1.3-49.6 15.7-64.7 33.3-16.7 18.9-26.5 42.3-24.4 68.6 24.9 1.9 47.6-10.9 66.3-32.4Z" />
    </svg>
  );
}

function AuthSocialButtons({ onSelect }: AuthSocialButtonsProps) {
  return (
    <div className="mt-5">
      <div className="flex items-center gap-3" aria-hidden="true">
        <span className="h-px flex-1 bg-slate-200" />
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
          Or continue with
        </span>
        <span className="h-px flex-1 bg-slate-200" />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
        <button
          type="button"
          onClick={() => onSelect("Google")}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition hover:border-smarttech-sky hover:bg-sky-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-smarttech-sky/25 sm:text-sm"
        >
          <GoogleLogo />
          <span>Continue with Google</span>
        </button>
        <button
          type="button"
          onClick={() => onSelect("Apple")}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition hover:border-smarttech-sky hover:bg-sky-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-smarttech-sky/25 sm:text-sm"
        >
          <AppleLogo />
          <span>Continue with Apple</span>
        </button>
      </div>
    </div>
  );
}

export default AuthSocialButtons;
