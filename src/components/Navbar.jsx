import React, { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";

export default function Navbar({ isAdmin, onOpenLogin, onLogout }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const navItems = [
    { path: "/", label: "Bosh sahifa" },
    { path: "/catalog", label: "Katalog" },
    { path: "/collections", label: "Kolleksiyalar" },
    { path: "/about", label: "Biz haqimizda" },
    { path: "/contact", label: "Aloqa" }
  ];

  return (
    <>
      <style>{`
        .aurelia-nav {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 80px;
          z-index: 1000;
          display: flex;
          align-items: center;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          background: rgba(9, 9, 11, 0.55);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(212, 175, 55, 0.08);
        }

        .aurelia-nav.scrolled {
          height: 70px;
          background: rgba(9, 9, 11, 0.9);
          backdrop-filter: blur(18px);
          border-bottom: 1px solid rgba(212, 175, 55, 0.25);
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.55);
        }

        .nav-container {
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 28px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .nav-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          group: true;
        }

        .logo-emblem {
          width: 38px;
          height: 38px;
          border: 1.5px solid var(--gold-primary);
          transform: rotate(45deg);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease;
          background: linear-gradient(135deg, rgba(212, 175, 55, 0.16), transparent);
        }

        .nav-logo:hover .logo-emblem {
          transform: rotate(225deg);
          box-shadow: 0 0 18px rgba(212, 175, 55, 0.4);
        }

        .logo-emblem span {
          transform: rotate(-45deg);
          font-family: 'Cormorant Garamond', serif;
          font-size: 18px;
          font-weight: 700;
          color: var(--gold-light);
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .nav-logo:hover .logo-emblem span {
          transform: rotate(-225deg);
        }

        .logo-text {
          display: flex;
          flex-direction: column;
          line-height: 1.05;
        }

        .logo-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 24px;
          font-weight: 700;
          letter-spacing: 3px;
          color: var(--text-main);
        }

        .logo-sub {
          font-size: 9px;
          letter-spacing: 4px;
          color: var(--gold-primary);
          text-transform: uppercase;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 32px;
          list-style: none;
        }

        .nav-link {
          position: relative;
          text-decoration: none;
          color: var(--text-muted);
          font-size: 14px;
          font-weight: 500;
          letter-spacing: 0.6px;
          padding: 6px 0;
          transition: color 0.3s ease;
        }

        .nav-link::after {
          content: "";
          position: absolute;
          left: 50%;
          bottom: 0;
          width: 0%;
          height: 1.5px;
          background: linear-gradient(90deg, transparent, var(--gold-primary), transparent);
          transform: translateX(-50%);
          transition: width 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .nav-link:hover,
        .nav-link.active {
          color: var(--gold-light);
        }

        .nav-link:hover::after,
        .nav-link.active::after {
          width: 100%;
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .btn-gold-outline {
          padding: 9px 20px;
          border-radius: 999px;
          border: 1px solid rgba(212, 175, 55, 0.55);
          background: rgba(212, 175, 55, 0.08);
          color: var(--gold-light);
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.6px;
          cursor: pointer;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: all 0.3s ease;
        }

        .btn-gold-outline:hover {
          background: var(--gold-primary);
          color: #09090b;
          box-shadow: 0 0 22px rgba(212, 175, 55, 0.35);
          transform: translateY(-1px);
        }

        .btn-admin-solid {
          padding: 9px 20px;
          border-radius: 999px;
          border: none;
          background: linear-gradient(135deg, #d4af37, #f3e5ab);
          color: #09090b;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.5px;
          cursor: pointer;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: all 0.3s ease;
          box-shadow: 0 4px 16px rgba(212, 175, 55, 0.28);
        }

        .btn-admin-solid:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(212, 175, 55, 0.45);
        }

        .btn-logout-icon {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: 1px solid rgba(239, 68, 68, 0.4);
          background: rgba(239, 68, 68, 0.1);
          color: #fca5a5;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }

        .btn-logout-icon:hover {
          background: #ef4444;
          color: #ffffff;
          transform: scale(1.06);
        }

        .hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: transparent;
          border: none;
          cursor: pointer;
          padding: 6px;
        }

        .hamburger span {
          width: 24px;
          height: 2px;
          background: var(--gold-light);
          border-radius: 2px;
          transition: all 0.3s ease;
        }

        .hamburger.open span:nth-child(1) {
          transform: translateY(7px) rotate(45deg);
        }
        .hamburger.open span:nth-child(2) {
          opacity: 0;
        }
        .hamburger.open span:nth-child(3) {
          transform: translateY(-7px) rotate(-45deg);
        }

        .mobile-drawer {
          position: fixed;
          top: 70px;
          left: 0;
          width: 100%;
          background: rgba(12, 12, 16, 0.97);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border-gold);
          padding: 24px 28px 32px;
          display: flex;
          flex-direction: column;
          gap: 18px;
          z-index: 999;
          transform: translateY(-120%);
          opacity: 0;
          pointer-events: none;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .mobile-drawer.open {
          transform: translateY(0);
          opacity: 1;
          pointer-events: auto;
        }

        .mobile-link {
          text-decoration: none;
          color: var(--text-main);
          font-size: 17px;
          font-family: 'Cormorant Garamond', serif;
          letter-spacing: 1px;
          padding: 8px 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
        }

        .mobile-link.active {
          color: var(--gold-primary);
        }

        @media (max-width: 960px) {
          .nav-links,
          .nav-actions {
            display: none;
          }
          .hamburger {
            display: flex;
          }
        }
      `}</style>

      <header className={`aurelia-nav ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-container">
          <Link to="/" className="nav-logo">
            <div className="logo-emblem">
              <span>A</span>
            </div>
            <div className="logo-text">
              <span className="logo-title">AURELIA</span>
              <span className="logo-sub">Fine Jewelry</span>
            </div>
          </Link>

          <ul className="nav-links">
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    isActive ? "nav-link active" : "nav-link"
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            {isAdmin ? (
              <>
                <Link to="/admin" className="btn-admin-solid">
                  <span>✦</span> Admin Panel
                </Link>
                <button
                  onClick={onLogout}
                  className="btn-logout-icon"
                  title="Tizimdan chiqish"
                >
                  ⏻
                </button>
              </>
            ) : (
              <button onClick={onOpenLogin} className="btn-gold-outline">
                <span>◆</span> Kirish
              </button>
            )}
          </div>

          <button
            className={`hamburger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Menyuni ochish"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <div className={`mobile-drawer ${menuOpen ? "open" : ""}`}>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              isActive ? "mobile-link active" : "mobile-link"
            }
          >
            {item.label}
          </NavLink>
        ))}

        <div style={{ display: "flex", gap: "12px", marginTop: "8px" }}>
          {isAdmin ? (
            <>
              <Link to="/admin" className="btn-admin-solid" style={{ flex: 1, justifyContent: "center" }}>
                ✦ Admin Panel
              </Link>
              <button onClick={onLogout} className="btn-logout-icon" title="Chiqish">
                ⏻
              </button>
            </>
          ) : (
            <button
              onClick={() => {
                setMenuOpen(false);
                onOpenLogin();
              }}
              className="btn-gold-outline"
              style={{ width: "100%", justifyContent: "center" }}
            >
              ◆ Admin Kirish
            </button>
          )}
        </div>
      </div>
    </>
  );
}