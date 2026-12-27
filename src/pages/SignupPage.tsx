import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Eye, EyeOff, Lock, Mail, Phone, User } from "lucide-react";
import "./LoginPage.css";

interface SignupPageProps {
  onSignup: (payload: { name: string; email: string; phone: string }) => void;
}

export function SignupPage({ onSignup }: SignupPageProps) {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes("@") || phone.trim().length < 10 || password.length < 6) {
      setError("Please fill all fields correctly (10-digit phone and 6+ character password).");
      return;
    }
    setError(null);
    onSignup({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
    });
    navigate("/account");
  };

  return (
    <section className="lp-section">
      <div className="lp-card">
        <div className="lp-editorial">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=80"
            alt="Vivan Clothing studio"
          />
          <div className="lp-editorial-overlay" />
          <div className="lp-editorial-content">
            <p className="lp-eyebrow">Join Vivan Atelier</p>
            <h2 className="lp-editorial-title">Flagship fashion, tailored to you.</h2>
          </div>
          <p className="lp-editorial-copy">
            Save your wishlist, get early access to new drops, and track Delhivery shipments.
          </p>
        </div>

        <div className="lp-form-pane">
          <Link to="/" className="lp-back-link">
            <ArrowLeft size={14} /> Back to Storefront
          </Link>

          <h1 className="lp-title">Create Account</h1>
          <p className="lp-subtitle">
            Register to manage orders, addresses, and wishlist items.
          </p>

          <form onSubmit={handleSubmit} className="lp-form">
            <div>
              <label className="lp-label">Full Name</label>
              <div className="lp-input-wrap">
                <span className="lp-input-icon">
                  <User size={16} />
                </span>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="lp-input"
                />
              </div>
            </div>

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
              <label className="lp-label">Mobile Number</label>
              <div className="lp-input-wrap">
                <span className="lp-input-icon">
                  <Phone size={16} />
                </span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile number"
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
                  placeholder="Minimum 6 characters"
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
              Create Account
            </button>
          </form>

          <p className="lp-footer-text">
            Already have an account?{" "}
            <Link to="/login" className="lp-footer-link">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}