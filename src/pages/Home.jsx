import React from "react";
import { Link } from "react-router-dom";

export default function Home({ products }) {
  const featuredProducts = products.slice(0, 4);

  const pillars = [
    {
      icon: "✦",
      title: "GIA Sertifikatlangan Olmoslar",
      desc: "Har bir qimmatbaho tosh xalqaro laboratoriya nazoratidan o‘tgan va rasmiy pasportga ega."
    },
    {
      icon: "❖",
      title: "Qo‘l Mehnati & Italiya Uslubi",
      desc: "Tajribali zargarlarimiz har bir detalni mikroskop ostida mukammal aniqlik bilan sayqallaydi."
    },
    {
      icon: "◈",
      title: "Umrbod Kafolat va Servis",
      desc: "AURELIA mijozlari uchun bepul tozalash, jilolash va o‘lcham moslashtirish xizmati."
    }
  ];

  const marqueeItems = [
    "750 PROBA OQ OLTIN",
    "GIA SERTIFIKAT",
    "EKSKLYUZIV DIZAYN",
    "QO‘L MEHNATI",
    "VIP YETKAZIB BERISH",
    "ABADIY KAFOLAT"
  ];

  return (
    <>
      <style>{`
        @keyframes heroOrbFloat {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(18px, -22px) scale(1.06); }
        }

        @keyframes ringRotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes marqueeSlide {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .home-page {
          width: 100%;
          overflow: hidden;
        }

        /* HERO SECTION */
        .hero-section {
          position: relative;
          min-height: calc(100vh - 80px);
          display: flex;
          align-items: center;
          padding: 50px 28px 80px;
          background:
            radial-gradient(circle at 18% 25%, rgba(212, 175, 55, 0.14), transparent 45%),
            radial-gradient(circle at 82% 75%, rgba(212, 175, 55, 0.1), transparent 45%),
            #09090b;
        }

        .hero-orb {
          position: absolute;
          top: 12%;
          right: 8%;
          width: 340px;
          height: 340px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(212, 175, 55, 0.16), transparent 68%);
          filter: blur(26px);
          animation: heroOrbFloat 8s ease-in-out infinite;
          pointer-events: none;
        }

        .hero-container {
          position: relative;
          z-index: 2;
          max-width: 1280px;
          width: 100%;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1.12fr 0.88fr;
          gap: 56px;
          align-items: center;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 8px 18px;
          border-radius: 999px;
          border: 1px solid rgba(212, 175, 55, 0.35);
          background: rgba(212, 175, 55, 0.08);
          color: var(--gold-light);
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-bottom: 24px;
          animation: fadeUp 0.65s ease forwards;
        }

        .hero-title {
          font-size: clamp(44px, 5.5vw, 76px);
          line-height: 1.04;
          font-weight: 600;
          color: var(--text-main);
          margin-bottom: 22px;
          animation: fadeUp 0.8s ease forwards;
        }

        .hero-desc {
          color: var(--text-muted);
          font-size: 16px;
          line-height: 1.8;
          max-width: 530px;
          margin-bottom: 34px;
          animation: fadeUp 0.95s ease forwards;
        }

        .hero-cta-group {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
          margin-bottom: 44px;
          animation: fadeUp 1.05s ease forwards;
        }

        .hero-btn-primary {
          padding: 15px 32px;
          border-radius: 999px;
          background: linear-gradient(135deg, #d4af37, #f5e6b3, #c49b27);
          background-size: 200% auto;
          color: #09090b;
          text-decoration: none;
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 0.8px;
          text-transform: uppercase;
          transition: all 0.35s ease;
          box-shadow: 0 10px 30px rgba(212, 175, 55, 0.32);
        }

        .hero-btn-primary:hover {
          background-position: right center;
          transform: translateY(-3px);
          box-shadow: 0 16px 38px rgba(212, 175, 55, 0.45);
        }

        .hero-btn-secondary {
          padding: 15px 30px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.18);
          background: rgba(255, 255, 255, 0.03);
          color: var(--text-main);
          text-decoration: none;
          font-size: 14px;
          font-weight: 600;
          letter-spacing: 0.6px;
          transition: all 0.3s ease;
        }

        .hero-btn-secondary:hover {
          border-color: var(--gold-primary);
          color: var(--gold-light);
          background: rgba(212, 175, 55, 0.08);
          transform: translateY(-2px);
        }

        .hero-stats {
          display: flex;
          gap: 36px;
          flex-wrap: wrap;
          padding-top: 26px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          animation: fadeUp 1.15s ease forwards;
        }

        .stat-item h4 {
          font-family: 'Cormorant Garamond', serif;
          font-size: 32px;
          font-weight: 700;
          color: var(--gold-light);
          line-height: 1.1;
        }

        .stat-item p {
          font-size: 12.5px;
          color: var(--text-muted);
          letter-spacing: 0.4px;
        }

        /* HERO VISUAL */
        .hero-visual {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          animation: scaleIn 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .hero-orbit-ring {
          position: absolute;
          width: 440px;
          height: 440px;
          border-radius: 50%;
          border: 1px dashed rgba(212, 175, 55, 0.28);
          animation: ringRotate 28s linear infinite;
          pointer-events: none;
        }

        .hero-frame {
          position: relative;
          width: 100%;
          max-width: 430px;
          aspect-ratio: 4 / 5;
          border-radius: 220px 220px 28px 28px;
          padding: 12px;
          border: 1px solid rgba(212, 175, 55, 0.38);
          background: linear-gradient(160deg, rgba(212, 175, 55, 0.14), rgba(18, 18, 22, 0.9));
          box-shadow: 0 30px 70px rgba(0, 0, 0, 0.7);
        }

        .hero-frame img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 210px 210px 20px 20px;
          display: block;
          transition: transform 0.7s ease;
        }

        .hero-frame:hover img {
          transform: scale(1.04);
        }

        .floating-tag {
          position: absolute;
          bottom: 26px;
          left: -28px;
          padding: 14px 20px;
          border-radius: 16px;
          background: rgba(18, 18, 24, 0.88);
          backdrop-filter: blur(14px);
          border: 1px solid rgba(212, 175, 55, 0.35);
          box-shadow: 0 14px 34px rgba(0, 0, 0, 0.6);
          animation: floatSlow 4.5s ease-in-out infinite;
        }

        .floating-tag span {
          display: block;
          font-size: 11px;
          letter-spacing: 1.6px;
          text-transform: uppercase;
          color: var(--gold-primary);
        }

        .floating-tag strong {
          font-family: 'Cormorant Garamond', serif;
          font-size: 20px;
          color: var(--text-main);
        }

        /* MARQUEE STRIP */
        .gold-marquee {
          width: 100%;
          padding: 16px 0;
          border-top: 1px solid rgba(212, 175, 55, 0.22);
          border-bottom: 1px solid rgba(212, 175, 55, 0.22);
          background: linear-gradient(90deg, #101014, #171510, #101014);
          overflow: hidden;
        }

        .marquee-track {
          display: flex;
          width: max-content;
          animation: marqueeSlide 24s linear infinite;
        }

        .marquee-item {
          display: inline-flex;
          align-items: center;
          gap: 24px;
          padding-right: 24px;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 3px;
          color: var(--gold-light);
          white-space: nowrap;
        }

        .marquee-dot {
          color: var(--gold-primary);
          font-size: 10px;
        }

        /* SECTIONS */
        .home-section {
          max-width: 1280px;
          margin: 0 auto;
          padding: 96px 28px 0;
        }

        .section-head {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
          margin-bottom: 44px;
        }

        .section-kicker {
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--gold-primary);
          margin-bottom: 8px;
          display: block;
        }

        .section-title {
          font-size: clamp(32px, 4vw, 48px);
          font-weight: 600;
          color: var(--text-main);
          line-height: 1.1;
        }

        .section-link {
          text-decoration: none;
          color: var(--gold-light);
          font-size: 14px;
          font-weight: 600;
          padding-bottom: 4px;
          border-bottom: 1px solid rgba(212, 175, 55, 0.45);
          transition: all 0.3s ease;
        }

        .section-link:hover {
          color: var(--gold-primary);
          border-color: var(--gold-primary);
          transform: translateX(4px);
        }

        /* FEATURED PRODUCTS GRID */
        .featured-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }

        .jewelry-card {
          position: relative;
          background: linear-gradient(180deg, #16161c 0%, #101014 100%);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 20px;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          display: flex;
          flex-direction: column;
        }

        .jewelry-card:hover {
          transform: translateY(-8px);
          border-color: rgba(212, 175, 55, 0.45);
          box-shadow: 0 22px 45px rgba(0, 0, 0, 0.6), 0 0 24px rgba(212, 175, 55, 0.1);
        }

        .card-img-box {
          position: relative;
          width: 100%;
          aspect-ratio: 1 / 1;
          overflow: hidden;
          background: #0c0c0f;
        }

        .card-img-box img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.65s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .jewelry-card:hover .card-img-box img {
          transform: scale(1.08);
        }

        .card-cat-badge {
          position: absolute;
          top: 14px;
          left: 14px;
          padding: 5px 12px;
          border-radius: 999px;
          background: rgba(9, 9, 11, 0.78);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(212, 175, 55, 0.35);
          color: var(--gold-light);
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.6px;
        }

        .card-body {
          padding: 20px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .card-name {
          font-family: 'Cormorant Garamond', serif;
          font-size: 22px;
          font-weight: 600;
          color: var(--text-main);
          margin-bottom: 8px;
          line-height: 1.2;
        }

        .card-desc {
          font-size: 13px;
          color: var(--text-muted);
          line-height: 1.6;
          margin-bottom: 18px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          flex: 1;
        }

        .card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 14px;
          border-top: 1px solid rgba(255, 255, 255, 0.06);
        }

        .card-price {
          font-size: 18px;
          font-weight: 700;
          color: var(--gold-light);
        }

        .card-detail-link {
          font-size: 12.5px;
          font-weight: 600;
          color: var(--gold-primary);
          text-decoration: none;
          transition: letter-spacing 0.25s ease;
        }

        .card-detail-link:hover {
          letter-spacing: 0.6px;
        }

        /* PILLARS */
        .pillars-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .pillar-card {
          padding: 34px 28px;
          border-radius: 22px;
          background: linear-gradient(155deg, rgba(24, 24, 30, 0.9), rgba(13, 13, 17, 0.95));
          border: 1px solid rgba(212, 175, 55, 0.16);
          transition: all 0.35s ease;
        }

        .pillar-card:hover {
          border-color: rgba(212, 175, 55, 0.45);
          transform: translateY(-6px);
        }

        .pillar-icon {
          width: 52px;
          height: 52px;
          border-radius: 14px;
          background: rgba(212, 175, 55, 0.1);
          border: 1px solid rgba(212, 175, 55, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 22px;
          color: var(--gold-light);
          margin-bottom: 20px;
        }

        .pillar-card h3 {
          font-size: 24px;
          color: var(--text-main);
          margin-bottom: 10px;
        }

        .pillar-card p {
          font-size: 14px;
          color: var(--text-muted);
          line-height: 1.7;
        }

        /* VIP BANNER */
        .vip-banner {
          position: relative;
          border-radius: 28px;
          padding: 58px 48px;
          background:
            radial-gradient(circle at top right, rgba(212, 175, 55, 0.22), transparent 55%),
            linear-gradient(135deg, #161513 0%, #0e0e12 100%);
          border: 1px solid rgba(212, 175, 55, 0.32);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 32px;
          flex-wrap: wrap;
          overflow: hidden;
        }

        .vip-banner-text h2 {
          font-size: clamp(30px, 3.6vw, 44px);
          color: var(--text-main);
          margin-bottom: 10px;
        }

        .vip-banner-text p {
          color: var(--text-muted);
          font-size: 15px;
          max-width: 560px;
        }

        @media (max-width: 1100px) {
          .featured-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 900px) {
          .hero-container {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .hero-desc {
            margin-left: auto;
            margin-right: auto;
          }
          .hero-cta-group,
          .hero-stats {
            justify-content: center;
          }
          .hero-orbit-ring {
            width: 320px;
            height: 320px;
          }
          .floating-tag {
            left: 10px;
            bottom: 14px;
          }
          .pillars-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 600px) {
          .featured-grid {
            grid-template-columns: 1fr;
          }
          .vip-banner {
            padding: 36px 24px;
          }
        }
      `}</style>

      <div className="home-page">
        {/* 1. HERO SECTION */}
        <section className="hero-section">
          <div className="hero-orb" />
          <div className="hero-container">
            <div>
              <div className="hero-badge">
                <span>✦</span> 2026 Haute Joaillerie Kolleksiyasi
              </div>
              <h1 className="hero-title">
                Abadiy Nafislik va <br />
                <span className="gold-gradient-text">Sof Oltin San’ati</span>
              </h1>
              <p className="hero-desc">
                AURELIA zargarlik uyi sizga tabiiy olmoslar va 750 probali oltindan
                qo‘l mehnati bilan yaratilgan noyob taqinchoqlarni taqdim etadi.
                Har bir buyum — sizning betakror maqomingiz ifodasidir.
              </p>

              <div className="hero-cta-group">
                <Link to="/catalog" className="hero-btn-primary">
                  Katalogni Ko‘rish
                </Link>
                <Link to="/collections" className="hero-btn-secondary">
                  Kolleksiyalar →
                </Link>
              </div>

              <div className="hero-stats">
                <div className="stat-item">
                  <h4>18+</h4>
                  <p>Yillik Zargarlik Tajribasi</p>
                </div>
                <div className="stat-item">
                  <h4>4,500+</h4>
                  <p>Mamnun VIP Mijozlar</p>
                </div>
                <div className="stat-item">
                  <h4>100%</h4>
                  <p>Sertifikatlangan Sifat</p>
                </div>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-orbit-ring" />
              <div className="hero-frame">
                <img
                  src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=900&q=80"
                  alt="Aurelia Luxury Jewelry"
                />
                <div className="floating-tag">
                  <span>Cheklangan Nashr</span>
                  <strong>Royal Brilliance 18K</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. GOLD MARQUEE */}
        <div className="gold-marquee">
          <div className="marquee-track">
            {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((text, idx) => (
              <div className="marquee-item" key={idx}>
                <span>{text}</span>
                <span className="marquee-dot">◆</span>
              </div>
            ))}
          </div>
        </div>

        {/* 3. FEATURED PRODUCTS */}
        <section className="home-section">
          <div className="section-head">
            <div>
              <span className="section-kicker">Eng Sara Tanlovlar</span>
              <h2 className="section-title">Mashhur Taqinchoqlar</h2>
            </div>
            <Link to="/catalog" className="section-link">
              Barcha mahsulotlar ({products.length}) →
            </Link>
          </div>

          <div className="featured-grid">
            {featuredProducts.map((item) => (
              <article className="jewelry-card" key={item.id}>
                <div className="card-img-box">
                  <img
                    src={item.image}
                    alt={item.name}
                    onError={(e) => {
                      e.target.src =
                        "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80";
                    }}
                  />
                  {item.category && (
                    <span className="card-cat-badge">{item.category}</span>
                  )}
                </div>
                <div className="card-body">
                  <h3 className="card-name">{item.name}</h3>
                  <p className="card-desc">{item.description}</p>
                  <div className="card-footer">
                    <span className="card-price">
                      ${Number(item.price).toLocaleString()}
                    </span>
                    <Link to="/catalog" className="card-detail-link">
                      Batafsil →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 4. WHY AURELIA */}
        <section className="home-section">
          <div className="section-head">
            <div>
              <span className="section-kicker">Nima Uchun Biz?</span>
              <h2 className="section-title">AURELIA Standartlari</h2>
            </div>
          </div>

          <div className="pillars-grid">
            {pillars.map((pillar, idx) => (
              <div className="pillar-card" key={idx}>
                <div className="pillar-icon">{pillar.icon}</div>
                <h3>{pillar.title}</h3>
                <p>{pillar.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. VIP BANNER */}
        <section className="home-section">
          <div className="vip-banner">
            <div className="vip-banner-text">
              <span className="section-kicker">Shaxsiy Zargar Xizmati</span>
              <h2>Individual Dizayn Buyurtma Qiling</h2>
              <p>
                Orzuingizdagi nikoh uzugi yoki eksklyuziv sovg‘ani shaxsiy eskiz
                asosida maxsus tayyorlab beramiz. Bepul VIP maslahatga yoziling.
              </p>
            </div>
            <Link to="/contact" className="hero-btn-primary">
              Uchrashuv Belgilash
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}