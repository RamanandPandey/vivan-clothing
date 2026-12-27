import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Eye, EyeOff, Lock, Mail } from "lucide-react";
import "./LoginPage.css";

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
    <section className="lp-section">
      <div className="lp-card">
        <div className="lp-editorial">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=80"
            alt="Vivan Clothing editorial"
          />
          <div className="lp-editorial-overlay" />
          <div className="lp-editorial-content">
            <p className="lp-eyebrow">Vivan Clothing</p>
            <h2 className="lp-editorial-title">Welcome back to your wardrobe.</h2>
          </div>
          <p className="lp-editorial-copy">
            Track orders, manage saved addresses, and enjoy seamless checkout.
          </p>
        </div>

        <div className="lp-form-pane">
          <Link to="/" className="lp-back-link">
            <ArrowLeft size={14} /> Back to Storefront
          </Link>

          <h1 className="lp-title">Sign In</h1>
          <p className="lp-subtitle">Enter your email and password to access your account.</p>

          <form onSubmit={handleSubmit} className="lp-form">
            <div>
              <label className="lp-label">Email Address</label>
              <div className="lp-input-wrap">
                <span className="lp-input-icon">
                  <Mail size={16} />
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="lp-input"
                />
              </div>
            </div>

            <div>
              <label className="lp-label">Password</label>
              <div className="lp-input-wrap">
                <span className="lp-input-icon">
                  <Lock size={16} />
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="lp-input"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label="Toggle password visibility"
                  className="lp-eye-btn"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && <p className="lp-error">{error}</p>}

            <button type="submit" className="lp-submit">
              Sign In
            </button>
          </form>

          <p className="lp-footer-text">
            New to Vivan Clothing?{" "}
            <Link to="/signup" className="lp-footer-link">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}