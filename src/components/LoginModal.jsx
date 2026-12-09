import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginModal({ isOpen, onClose, onSuccess }) {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [shake, setShake] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      setLogin("");
      setPassword("");
      setError("");
      setShowPassword(false);
      setLoading(false);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const triggerShake = () => {
    setShake(false);
    setTimeout(() => setShake(true), 10);
    setTimeout(() => setShake(false), 500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!login.trim() || !password.trim()) {
      setError("Iltimos, login va parolni to'liq kiriting.");
      triggerShake();
      return;
    }

    setLoading(true);

    setTimeout(() => {
      if (login.trim() === "said" && password.trim() === "7777") {
        setLoading(false);
        onSuccess();
        navigate("/admin");
      } else {
        setLoading(false);
        setError("Login yoki parol noto'g'ri! Qaytadan urinib ko'ring.");
        triggerShake();
      }
    }, 450);
  };

  return (
    <>
      <style>{`
        @keyframes modalBackdropIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes modalCardIn {
          from {
            opacity: 0;
            transform: translateY(24px) scale(0.94);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes modalShake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-9px); }
          40% { transform: translateX(9px); }
          60% { transform: translateX(-6px); }
          80% { transform: translateX(6px); }
        }

        @keyframes spinLoader {
          to { transform: rotate(360deg); }
        }

        .login-backdrop {
          position: fixed;
          inset: 0;
          z-index: 2000;
          background: rgba(5, 5, 8, 0.78);
          backdrop-filter: blur(14px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          animation: modalBackdropIn 0.3s ease forwards;
        }

        .login-card {
          position: relative;
          width: 100%;
          max-width: 440px;
          background: linear-gradient(160deg, #16161c 0%, #0d0d11 100%);
          border: 1px solid rgba(212, 175, 55, 0.32);
          border-radius: 24px;
          padding: 40px 34px 34px;
          box-shadow:
            0 25px 70px rgba(0, 0, 0, 0.75),
            0 0 40px rgba(212, 175, 55, 0.12);
          animation: modalCardIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          overflow: hidden;
        }

        .login-card.shake {
          animation: modalShake 0.42s ease;
        }

        .login-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 15%;
          right: 15%;
          height: 2px;
          background: linear-gradient(90deg, transparent, var(--gold-primary), transparent);
        }

        .login-close-btn {
          position: absolute;
          top: 18px;
          right: 18px;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: rgba(255, 255, 255, 0.04);
          color: var(--text-muted);
          font-size: 18px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.25s ease;
        }

        .login-close-btn:hover {
          border-color: var(--gold-primary);
          color: var(--gold-light);
          transform: rotate(90deg);
          background: rgba(212, 175, 55, 0.1);
        }

        .login-header {
          text-align: center;
          margin-bottom: 28px;
        }

        .login-crown {
          width: 54px;
          height: 54px;
          margin: 0 auto 14px;
          border-radius: 16px;
          border: 1px solid rgba(212, 175, 55, 0.4);
          background: radial-gradient(circle at top, rgba(212, 175, 55, 0.22), rgba(212, 175, 55, 0.03));
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 22px;
          color: var(--gold-light);
          box-shadow: 0 0 24px rgba(212, 175, 55, 0.16);
        }

        .login-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 30px;
          font-weight: 700;
          color: var(--text-main);
          letter-spacing: 0.8px;
          margin-bottom: 6px;
        }

        .login-subtitle {
          font-size: 13px;
          color: var(--text-muted);
        }

        .login-form {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .input-group {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .input-label {
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 1px;
          text-transform: uppercase;
          color: var(--gold-light);
        }

        .input-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }

        .login-input {
          width: 100%;
          padding: 13px 16px;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: rgba(255, 255, 255, 0.04);
          color: var(--text-main);
          font-size: 14px;
          font-family: inherit;
          outline: none;
          transition: all 0.3s ease;
        }

        .login-input.has-toggle {
          padding-right: 46px;
        }

        .login-input::placeholder {
          color: #64748b;
        }

        .login-input:focus {
          border-color: var(--gold-primary);
          background: rgba(212, 175, 55, 0.06);
          box-shadow: 0 0 0 4px rgba(212, 175, 55, 0.12);
        }

        .toggle-pass-btn {
          position: absolute;
          right: 12px;
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          font-size: 13px;
          padding: 4px 6px;
          transition: color 0.25s ease;
        }

        .toggle-pass-btn:hover {
          color: var(--gold-light);
        }

        .login-error {
          padding: 11px 14px;
          border-radius: 10px;
          background: rgba(239, 68, 68, 0.12);
          border: 1px solid rgba(239, 68, 68, 0.38);
          color: #fca5a5;
          font-size: 13px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .login-submit-btn {
          margin-top: 6px;
          width: 100%;
          padding: 14px;
          border: none;
          border-radius: 12px;
          background: linear-gradient(135deg, #c9a227 0%, #f3e5ab 50%, #d4af37 100%);
          background-size: 200% auto;
          color: #09090b;
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 0.8px;
          text-transform: uppercase;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          transition: all 0.35s ease;
          box-shadow: 0 8px 24px rgba(212, 175, 55, 0.28);
        }

        .login-submit-btn:hover:not(:disabled) {
          background-position: right center;
          transform: translateY(-2px);
          box-shadow: 0 12px 30px rgba(212, 175, 55, 0.42);
        }

        .login-submit-btn:disabled {
          opacity: 0.75;
          cursor: not-allowed;
        }

        .btn-spinner {
          width: 16px;
          height: 16px;
          border: 2px solid rgba(9, 9, 11, 0.3);
          border-top-color: #09090b;
          border-radius: 50%;
          animation: spinLoader 0.65s linear infinite;
        }

        .login-hint {
          margin-top: 20px;
          padding-top: 16px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          text-align: center;
          font-size: 12px;
          color: var(--text-muted);
        }

        .login-hint strong {
          color: var(--gold-light);
          font-weight: 600;
        }
      `}</style>

      <div className="login-backdrop" onClick={onClose}>
        <div
          className={`login-card ${shake ? "shake" : ""}`}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            className="login-close-btn"
            onClick={onClose}
            aria-label="Oynani yopish"
          >
            ✕
          </button>

          <div className="login-header">
            <div className="login-crown">✦</div>
            <h2 className="login-title">Admin Kirish</h2>
            <p className="login-subtitle">
              AURELIA boshqaruv paneliga kirish uchun ma'lumotlarni kiriting
            </p>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="input-group">
              <label className="input-label" htmlFor="admin-login">
                Login
              </label>
              <div className="input-wrapper">
                <input
                  id="admin-login"
                  type="text"
                  className="login-input"
                  placeholder="Loginni kiriting..."
                  value={login}
                  onChange={(e) => setLogin(e.target.value)}
                  autoFocus
                />
              </div>
            </div>

            <div className="input-group">
              <label className="input-label" htmlFor="admin-password">
                Parol
              </label>
              <div className="input-wrapper">
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  className="login-input has-toggle"
                  placeholder="Parolni kiriting..."
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="toggle-pass-btn"
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? "Yashirish" : "Ko'rish"}
                </button>
              </div>
            </div>

            {error && (
              <div className="login-error">
                <span>⚠</span>
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              className="login-submit-btn"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="btn-spinner" />
                  Tekshirilmoqda...
                </>
              ) : (
                "Panelga kirish"
              )}
            </button>
          </form>

          <div className="login-hint">
            Tizim xavfsizligi himoyalangan • <strong>AURELIA JEWELRY</strong>
          </div>
        </div>
      </div>
    </>
  );
}