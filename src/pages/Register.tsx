import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  AtSign,
  Check,
  Eye,
  EyeOff,
  LoaderCircle,
  LockKeyhole,
  Phone,
  UserRound,
} from "lucide-react";
import AuthPageLayout from "../components/auth/AuthPageLayout";
import AuthFloatingElectronics from "../components/auth/AuthFloatingElectronics";
import AuthSocialButtons from "../components/auth/AuthSocialButtons";
import AuthTextField from "../components/auth/AuthTextField";
import { getAuthErrorMessage } from "../services/auth";
import { useAuth } from "../context/AuthContext";

type RegistrationForm = {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  acceptedTerms: boolean;
};

type RegistrationErrors = Partial<Record<keyof RegistrationForm, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^\+?[\d\s().-]+$/;

function Register() {
  const [form, setForm] = useState<RegistrationForm>({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    acceptedTerms: false,
  });
  const [errors, setErrors] = useState<RegistrationErrors>({});
  const [statusMessage, setStatusMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasError, setHasError] = useState(false);
  const submissionLock = useRef(false);
  const { register } = useAuth();
  const location = useLocation();

  const updateField = (field: keyof RegistrationForm, value: string | boolean) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({
      ...current,
      [field]: undefined,
      ...(field === "password" ? { confirmPassword: undefined } : {}),
    }));
    setStatusMessage("");
  };

  const validate = (): RegistrationErrors => {
    const nextErrors: RegistrationErrors = {};
    const digitsInPhone = form.phone.replace(/\D/g, "").length;

    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = "Enter your full name.";
    }
    if (!form.email.trim()) {
      nextErrors.email = "Enter your email address.";
    } else if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (form.phone.trim() && (!phonePattern.test(form.phone.trim()) || digitsInPhone < 7 || digitsInPhone > 15)) {
      nextErrors.phone = "Enter a valid phone number with 7 to 15 digits.";
    }
    if (!form.password) {
      nextErrors.password = "Create a password.";
    } else if (
      form.password.length < 8 ||
      !/[A-Za-z]/.test(form.password) ||
      !/\d/.test(form.password)
    ) {
      nextErrors.password = "Use at least 8 characters, with a letter and a number.";
    } else if (new TextEncoder().encode(form.password).length > 72) {
      nextErrors.password = "Use a password no longer than 72 UTF-8 bytes.";
    }
    if (!form.confirmPassword) {
      nextErrors.confirmPassword = "Confirm your password.";
    } else if (form.password !== form.confirmPassword) {
      nextErrors.confirmPassword = "The passwords do not match.";
    }
    if (!form.acceptedTerms) {
      nextErrors.acceptedTerms = "Accept the Terms and Conditions to continue.";
    }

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
      await register({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        password: form.password,
      });
      setStatusMessage("Account created successfully. You can now sign in.");
      setForm((current) => ({ ...current, password: "", confirmPassword: "" }));
    } catch (error) {
      setHasError(true);
      setStatusMessage(getAuthErrorMessage(error, "We couldn't create your account. Please try again."));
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
      welcomeTitle="Make room for better tech"
      welcomeDescription="Create your SmartTech account and keep your favorite devices and everyday essentials close at hand."
      floatingVisual={<AuthFloatingElectronics />}
    >
      <div className="mb-4 inline-flex items-center rounded-full bg-sky-50 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-smarttech-blue">
        Join SmartTech
      </div>
      <h2 className="text-2xl font-bold tracking-tight text-smarttech-navy sm:text-[1.8rem]">
        Create your account
      </h2>
      <p className="mt-2 text-sm leading-6 text-slate-500">
        Add your details to get started.
      </p>

      <form className="mt-4" noValidate onSubmit={handleSubmit}>
        <div className="space-y-3 lg:space-y-2.5">
          <div className="grid gap-3 lg:grid-cols-2 lg:gap-3">
            <AuthTextField
              id="register-name"
              label="Full name"
              type="text"
              value={form.fullName}
              onChange={(value) => updateField("fullName", value)}
              placeholder="Your name"
              autoComplete="name"
              icon={UserRound}
              error={errors.fullName}
            />

            <AuthTextField
              id="register-email"
              label="Email address"
              type="email"
              value={form.email}
              onChange={(value) => updateField("email", value)}
              placeholder="you@example.com"
              autoComplete="email"
              inputMode="email"
              icon={AtSign}
              error={errors.email}
            />
          </div>

          <div className="grid gap-3 lg:grid-cols-2 lg:gap-3">
            <AuthTextField
              id="register-phone"
              label="Phone number (optional)"
              type="tel"
              value={form.phone}
              onChange={(value) => updateField("phone", value)}
              placeholder="+94 77 123 4567"
              autoComplete="tel"
              inputMode="tel"
              icon={Phone}
              error={errors.phone}
              required={false}
            />

            <AuthTextField
              id="register-password"
              label="Password"
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={(value) => updateField("password", value)}
              placeholder="Create a password"
              autoComplete="new-password"
              icon={LockKeyhole}
              hint="At least 8 characters, including a letter and a number."
              error={errors.password}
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
          </div>

          <AuthTextField
            id="register-confirm-password"
            label="Confirm password"
            type={showConfirmPassword ? "text" : "password"}
            value={form.confirmPassword}
            onChange={(value) => updateField("confirmPassword", value)}
            placeholder="Re-enter your password"
            autoComplete="new-password"
            icon={LockKeyhole}
            error={errors.confirmPassword}
            trailingAction={
              <button
                type="button"
                onClick={() => setShowConfirmPassword((visible) => !visible)}
                aria-label={showConfirmPassword ? "Hide confirmed password" : "Show confirmed password"}
                aria-pressed={showConfirmPassword}
                className="absolute right-2.5 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-smarttech-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-smarttech-blue"
              >
                {showConfirmPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            }
          />
        </div>

        <div className="mt-4">
          <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-5 text-slate-600">
            <input
              type="checkbox"
              checked={form.acceptedTerms}
              required
              onChange={(event) => updateField("acceptedTerms", event.currentTarget.checked)}
              aria-invalid={Boolean(errors.acceptedTerms)}
              aria-describedby={errors.acceptedTerms ? "register-terms-error" : undefined}
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 accent-smarttech-blue focus:ring-smarttech-blue"
            />
            <span>
              I agree to the <span className="font-semibold text-smarttech-navy">Terms and Conditions</span>.
            </span>
          </label>
          {errors.acceptedTerms && (
            <p id="register-terms-error" role="alert" className="mt-1.5 text-xs font-medium text-rose-700">
              {errors.acceptedTerms}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-smarttech-blue px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-smarttech-navy focus:outline-none focus-visible:ring-4 focus-visible:ring-smarttech-sky/40 disabled:cursor-wait disabled:opacity-75"
        >
          {isSubmitting ? (
            <>
              <LoaderCircle size={18} className="animate-spin" aria-hidden="true" />
              Checking details…
            </>
          ) : (
            <>
              <Check size={17} aria-hidden="true" />
              Create Account
            </>
          )}
        </button>
      </form>

      {statusMessage && (
        <p
          className={`mt-3 rounded-xl border px-3.5 py-3 text-sm leading-5 ${hasError ? "border-rose-200 bg-rose-50 text-rose-800" : "border-emerald-200 bg-emerald-50 text-emerald-800"}`}
          role={hasError ? "alert" : "status"}
          aria-live="polite"
        >
          {statusMessage}
        </p>
      )}

      <AuthSocialButtons onSelect={showSocialMessage} />

      <p className="mt-5 text-center text-sm text-slate-600">
        Already have an account?{" "}
        <Link to="/login" state={location.state} className="font-semibold text-smarttech-blue underline-offset-4 hover:text-smarttech-navy hover:underline">
          Sign in
        </Link>
      </p>
    </AuthPageLayout>
  );
}

export default Register;
