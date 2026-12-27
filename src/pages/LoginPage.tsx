import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Eye, EyeOff, Lock, Mail } from "lucide-react";

interface LoginPageProps {
  onLogin: (payload: { email: string; name: string }) => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail.includes("@") || password.length < 6) {
      setError("Please enter a valid email address and a password (at least 6 characters).");
      return;
    }
    setError(null);
    const derivedName = cleanEmail.split("@")[0].replace(/[._-]/g, " ");
    const formattedName = derivedName.charAt(0).toUpperCase() + derivedName.slice(1);
    onLogin({ email: cleanEmail, name: formattedName });
    navigate("/account");
  };

  return (
    <section className="mx-auto flex min-h-[78vh] max-w-[1440px] items-center justify-center px-5 py-12 lg:px-10">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-3xl border border-[#E4E2DD] bg-[#F2F1EE] md:grid-cols-2 dark:border-[#262930] dark:bg-[#15171B]">
        <div className="relative hidden flex-col justify-between bg-[#111214] p-8 text-white md:flex">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=80"
            alt="Vivan Clothing editorial"
            className="absolute inset-0 h-full w-full object-cover opacity-40"
          />
          <div className="relative z-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D49A6A]">
              Vivan Clothing
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight">
              Welcome back to your wardrobe.
            </h2>
          </div>
          <p className="relative z-10 text-xs text-white/75">
            Track orders, manage saved addresses, and enjoy seamless checkout.
          </p>
        </div>

        <div className="p-7 sm:p-10">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5A5E66] hover:text-[#B87A4B] dark:text-[#9CA3AF]"
          >
            <ArrowLeft className="size-3.5" /> Back to Storefront
          </Link>

          <h1 className="mt-4 text-2xl font-bold tracking-tight">Sign In</h1>
          <p className="mt-1 text-xs text-[#5A5E66] dark:text-[#9CA3AF]">
            Enter your email and password to access your account.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold">Email Address</label>
              <div className="relative flex items-center">
                <Mail className="pointer-events-none absolute left-3.5 size-4 text-[#5A5E66]" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[#E4E2DD] bg-[#FAF9F7] py-2.5 pl-10 pr-3.5 text-xs outline-none focus:border-[#B87A4B] dark:border-[#262930] dark:bg-[#0B0C0E]"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold">Password</label>
              <div className="relative flex items-center">
                <Lock className="pointer-events-none absolute left-3.5 size-4 text-[#5A5E66]" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-[#E4E2DD] bg-[#FAF9F7] py-2.5 pl-10 pr-10 text-xs outline-none focus:border-[#B87A4B] dark:border-[#262930] dark:bg-[#0B0C0E]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label="Toggle password visibility"
                  className="absolute right-3 text-[#5A5E66] hover:text-[#B87A4B]"
                >
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </div>

            {error && <p className="text-xs font-medium text-red-600">{error}</p>}

            <button
              type="submit"
              className="w-full rounded-full bg-[#111214] py-3 text-xs font-bold uppercase tracking-wider text-[#FAF9F7] transition hover:bg-[#B87A4B] dark:bg-[#D49A6A] dark:text-[#0B0C0E]"
            >
              Sign In
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-[#5A5E66] dark:text-[#9CA3AF]">
            New to Vivan Clothing?{" "}
            <Link to="/signup" className="font-semibold text-[#B87A4B] hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}