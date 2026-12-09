import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 4000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <style>{`
        .aurelia-footer {
          position: relative;
          background: linear-gradient(180deg, #0b0b0f 0%, #050507 100%);
          border-top: 1px solid rgba(212, 175, 55, 0.2);
          padding: 72px 28px 32px;
          margin-top: 90px;
          overflow: hidden;
        }

        .aurelia-footer::before {
          content: "";
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 60%;
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--gold-primary), transparent);
        }

        .footer-glow {
          position: absolute;
          top: -120px;
          left: 50%;
          transform: translateX(-50%);
          width: 520px;
          height: 220px;
          background: radial-gradient(circle, rgba(212, 175, 55, 0.08), transparent 70%);
          pointer-events: none;
        }

        .footer-container {
          position: relative;
          z-index: 1;
          max-width: 1280px;
          margin: 0 auto;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1.4fr;
          gap: 44px;
          padding-bottom: 52px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.07);
        }

        .footer-brand-logo {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          margin-bottom: 18px;
        }

        .footer-emblem {
          width: 34px;
          height: 34px;
          border: 1.5px solid var(--gold-primary);
          transform: rotate(45deg);
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(212, 175, 55, 0.1);
        }

        .footer-emblem span {
          transform: rotate(-45deg);
          font-family: 'Cormorant Garamond', serif;
          font-size: 16px;
          font-weight: 700;
          color: var(--gold-light);
        }

        .footer-brand-name {
          font-family: 'Cormorant Garamond', serif;
          font-size: 24px;
          font-weight: 700;
          letter-spacing: 3px;
          color: var(--text-main);
        }

        .footer-desc {
          color: var(--text-muted);
          font-size: 14px;
          line-height: 1.75;
          max-width: 320px;
          margin-bottom: 24px;
        }

        .footer-socials {
          display: flex;
          gap: 10px;
        }

        .social-pill {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: 1px solid rgba(212, 175, 55, 0.28);
          background: rgba(255, 255, 255, 0.03);
          color: var(--gold-light);
          text-decoration: none;
          font-size: 12px;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }

        .social-pill:hover {
          background: var(--gold-primary);
          color: #09090b;
          transform: translateY(-3px);
          box-shadow: 0 6px 18px rgba(212, 175, 55, 0.32);
        }

        .footer-heading {
          font-family: 'Cormorant Garamond', serif;
          font-size: 20px;
          font-weight: 600;
          color: var(--gold-light);
          letter-spacing: 0.8px;
          margin-bottom: 18px;
        }

        .footer-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 11px;
        }

        .footer-links a {
          text-decoration: none;
          color: var(--text-muted);
          font-size: 14px;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: all 0.25s ease;
        }

        .footer-links a::before {
          content: "◇";
          font-size: 10px;
          color: var(--gold-primary);
          opacity: 0.45;
          transition: all 0.25s ease;
        }

        .footer-links a:hover {
          color: var(--gold-light);
          transform: translateX(4px);
        }

        .footer-links a:hover::before {
          opacity: 1;
        }

        .footer-contact-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 12px;
          color: var(--text-muted);
          font-size: 14px;
        }

        .footer-contact-list li {
          display: flex;
          align-items: flex-start;
          gap: 10px;
        }

        .contact-icon {
          color: var(--gold-primary);
          font-size: 14px;
          margin-top: 2px;
        }

        .newsletter-text {
          color: var(--text-muted);
          font-size: 13.5px;
          margin-bottom: 16px;
          line-height: 1.65;
        }

        .newsletter-form {
          display: flex;
          gap: 8px;
        }

        .newsletter-input {
          flex: 1;
          min-width: 0;
          padding: 11px 14px;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: rgba(255, 255, 255, 0.04);
          color: var(--text-main);
          font-size: 13px;
          font-family: inherit;
          outline: none;
          transition: all 0.3s ease;
        }

        .newsletter-input:focus {
          border-color: var(--gold-primary);
          background: rgba(212, 175, 55, 0.06);
        }

        .newsletter-btn {
          padding: 11px 18px;
          border-radius: 10px;
          border: none;
          background: linear-gradient(135deg, #d4af37, #f3e5ab);
          color: #09090b;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
          white-space: nowrap;
        }

        .newsletter-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 18px rgba(212, 175, 55, 0.35);
        }

        .newsletter-success {
          margin-top: 10px;
          font-size: 12.5px;
          color: #86efac;
          animation: fadeUp 0.35s ease forwards;
        }

        .footer-bottom {
          padding-top: 26px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
        }

        .footer-copy {
          font-size: 13px;
          color: #64748b;
        }

        .footer-copy span {
          color: var(--gold-primary);
        }

        .back-to-top {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 16px;
          border-radius: 999px;
          border: 1px solid rgba(212, 175, 55, 0.3);
          background: rgba(212, 175, 55, 0.06);
          color: var(--gold-light);
          font-size: 12.5px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .back-to-top:hover {
          background: var(--gold-primary);
          color: #09090b;
          transform: translateY(-2px);
        }

        @media (max-width: 980px) {
          .footer-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 32px;
          }
          .newsletter-form {
            flex-direction: column;
          }
          .footer-bottom {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>

      <footer className="aurelia-footer">
        <div className="footer-glow" />
        <div className="footer-container">
          <div className="footer-grid">
            <div>
              <Link to="/" className="footer-brand-logo">
                <div className="footer-emblem">
                  <span>A</span>
                </div>
                <span className="footer-brand-name">AURELIA</span>
              </Link>
              <p className="footer-desc">
                Nafislik, sof oltin va abadiy go‘zallik uyg‘unligi. Har bir
                taqinchoq mohir zargarlar qo‘lida yuqori aniqlik bilan
                yaratiladi.
              </p>
              <div className="footer-socials">
                <a href="#instagram" onClick={(e) => e.preventDefault()} className="social-pill" title="Instagram">
                  IG
                </a>
                <a href="#telegram" onClick={(e) => e.preventDefault()} className="social-pill" title="Telegram">
                  TG
                </a>
                <a href="#youtube" onClick={(e) => e.preventDefault()} className="social-pill" title="YouTube">
                  YT
                </a>
              </div>
            </div>

            <div>
              <h3 className="footer-heading">Sahifalar</h3>
              <ul className="footer-links">
                <li><Link to="/">Bosh sahifa</Link></li>
                <li><Link to="/catalog">Katalog</Link></li>
                <li><Link to="/collections">Kolleksiyalar</Link></li>
                <li><Link to="/about">Biz haqimizda</Link></li>
                <li><Link to="/contact">Aloqa</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="footer-heading">Bog‘lanish</h3>
              <ul className="footer-contact-list">
                <li>
                  <span className="contact-icon">◈</span>
                  <span>Toshkent sh., Amir Temur shoh ko‘chasi, 108-uy</span>
                </li>
                <li>
                  <span className="contact-icon">◈</span>
                  <span>+998 (71) 200-77-77</span>
                </li>
                <li>
                  <span className="contact-icon">◈</span>
                  <span>concierge@aurelia.uz</span>
                </li>
                <li>
                  <span className="contact-icon">◈</span>
                  <span>Har kuni: 10:00 – 21:00</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="footer-heading">VIP Klub</h3>
              <p className="newsletter-text">
                Yangi cheklangan kolleksiyalar va yopiq taqdimotlardan birinchi
                bo‘lib xabardor bo‘ling.
              </p>
              <form className="newsletter-form" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  className="newsletter-input"
                  placeholder="Email manzilingiz..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className="newsletter-btn">
                  Qo‘shilish
                </button>
              </form>
              {subscribed && (
                <p className="newsletter-success">
                  ✦ Tabriklaymiz! VIP klubimizga muvaffaqiyatli obuna bo‘ldingiz.
                </p>
              )}
            </div>
          </div>

          <div className="footer-bottom">
            <p className="footer-copy">
              © {new Date().getFullYear()} <span>AURELIA JEWELRY</span>. Barcha huquqlar himoyalangan.
            </p>
            <button onClick={scrollToTop} className="back-to-top">
              Yuqoriga ↑
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}