import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Eye, EyeOff, LoaderCircle, LockKeyhole, Mail } from "lucide-react";
import AuthPageLayout from "../components/auth/AuthPageLayout";
import AuthFloatingElectronics from "../components/auth/AuthFloatingElectronics";
import AuthSocialButtons from "../components/auth/AuthSocialButtons";
import AuthTextField from "../components/auth/AuthTextField";
import { getAuthErrorMessage } from "../services/auth";
import { useAuth } from "../context/AuthContext";

type LoginForm = {
  email: string;
  password: string;
  rememberMe: boolean;
};

type LoginErrors = Partial<Record<"email" | "password", string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function Login() {
  const [form, setForm] = useState<LoginForm>({
    email: "",
    password: "",
    rememberMe: false,
  });
  const [errors, setErrors] = useState<LoginErrors>({});
  const [statusMessage, setStatusMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasError, setHasError] = useState(false);
  const submissionLock = useRef(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const updateField = (field: "email" | "password", value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setStatusMessage("");
    setHasError(false);
  };

  const validate = (): LoginErrors => {
    const nextErrors: LoginErrors = {};

    if (!form.email.trim()) {
      nextErrors.email = "Enter your email address.";
    } else if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!form.password) nextErrors.password = "Enter your password.";

    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submissionLock.current) return;
    setStatusMessage("");
    setHasError(false);

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatusMessage("Please check the highlighted fields.");
      return;
    }

    submissionLock.current = true;
    setIsSubmitting(true);
    try {
      const signedInUser = await login({
        email: form.email.trim(),
        password: form.password,
        rememberMe: form.rememberMe,
      });
      const redirect = (location.state as { from?: { pathname?: string; search?: string; hash?: string } } | null)?.from;
      const destination = redirect?.pathname
        ? `${redirect.pathname}${redirect.search ?? ""}${redirect.hash ?? ""}`
        : signedInUser.role === "admin" ? "/admin" : "/account";
      navigate(destination, { replace: true });
    } catch (error) {
      setHasError(true);
      setStatusMessage(getAuthErrorMessage(error, "Invalid email or password."));
    } finally {
      submissionLock.current = false;
      setIsSubmitting(false);
    }
  };

  const showSocialMessage = (provider: "Google" | "Apple") => {
    setStatusMessage(`${provider} authentication is not connected yet. No authentication was started.`);
  };

  return (
    <AuthPageLayout
      welcomeTitle="Welcome back"
      welcomeDescription="Sign in to pick up where you left off and find the technology that fits your life."
      floatingVisual={<AuthFloatingElectronics />}
      showInfoCardOnMobile
    >
      <div className="mb-5 inline-flex items-center rounded-full bg-sky-50 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-smarttech-blue">
        Account access
      </div>
      <h2 className="text-2xl font-bold tracking-tight text-smarttech-navy sm:text-[1.8rem]">
        Sign in to SmartTech
      </h2>
      <p className="mt-2 text-sm leading-6 text-slate-500">
        Enter your details below to continue.
      </p>

      <form className="mt-6" noValidate onSubmit={handleSubmit}>
        <div className="space-y-4">
          <AuthTextField
            id="login-email"
            label="Email address"
            type="email"
            value={form.email}
            onChange={(value) => updateField("email", value)}
            placeholder="you@example.com"
            autoComplete="email"
            inputMode="email"
            icon={Mail}
            error={errors.email}
          />

          <AuthTextField
            id="login-password"
            label="Password"
            type={showPassword ? "text" : "password"}
            value={form.password}
            onChange={(value) => updateField("password", value)}
            placeholder="Enter your password"
            autoComplete="current-password"
            icon={LockKeyhole}
            error={errors.password}
            labelAction={
              <button
                type="button"
                onClick={() => setStatusMessage("Password reset will be available when account services are connected.")}
                className="text-xs font-semibold text-smarttech-blue underline-offset-4 transition hover:text-smarttech-navy hover:underline focus:outline-none focus-visible:underline"
              >
                Forgot password?
              </button>
            }
            trailingAction={
              <button
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                className="absolute right-2.5 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-smarttech-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-smarttech-blue"
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            }
          />

          <label className="flex w-fit cursor-pointer items-center gap-2.5 py-0.5 text-sm text-slate-600">
            <input
              type="checkbox"
              checked={form.rememberMe}
              onChange={(event) => {
                setForm((current) => ({ ...current, rememberMe: event.currentTarget.checked }));
                setStatusMessage("");
              }}
              className="h-4 w-4 rounded border-slate-300 accent-smarttech-blue focus:ring-smarttech-blue"
            />
            Remember me
          </label>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-smarttech-blue px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-smarttech-navy focus:outline-none focus-visible:ring-4 focus-visible:ring-smarttech-sky/40 disabled:cursor-wait disabled:opacity-75"
        >
          {isSubmitting ? (
            <>
              <LoaderCircle size={18} className="animate-spin" aria-hidden="true" />
              Checking details…
            </>
          ) : (
            "Sign In"
          )}
        </button>
      </form>

      {statusMessage && (
        <p
          className={`mt-4 rounded-xl border px-3.5 py-3 text-sm leading-5 ${hasError ? "border-rose-200 bg-rose-50 text-rose-800" : "border-sky-100 bg-sky-50 text-smarttech-navy"}`}
          role={hasError ? "alert" : "status"}
          aria-live="polite"
        >
          {statusMessage}
        </p>
      )}

      <AuthSocialButtons onSelect={showSocialMessage} />

      <p className="mt-6 text-center text-sm text-slate-600">
        New to SmartTech?{" "}
        <Link to="/register" className="font-semibold text-smarttech-blue underline-offset-4 hover:text-smarttech-navy hover:underline">
          Create an account
        </Link>
      </p>
    </AuthPageLayout>
  );
}

export default Login;
