import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";

const COLLECTIONS_DATA = [
  {
    id: "royal-solitaire",
    tag: "Nikoh va Abadiylik",
    title: "Royal Solitaire",
    year: "2026 Signature",
    categoryMatch: "Uzuklar",
    karat: "750 Proba Oq Oltin",
    stone: "GIA VVS1 Tabiiy Olmos",
    edition: "Cheklangan — 40 dona",
    image:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=80",
    story:
      "Hayotning eng muhim lahzalari uchun yaratilgan mumtoz nikoh va unashtiruv uzuklari. Har bir olmos 57 qirrali ideal kesim orqali maksimal nur taratadi."
  },
  {
    id: "imperial-gold",
    tag: "Italiya Qo‘l Mehnati",
    title: "Imperial Gold",
    year: "Milan Atelier",
    categoryMatch: "Marjonlar",
    karat: "585 / 750 Sariq Oltin",
    stone: "Satin & Mirror Sayqal",
    edition: "Maxsus Seriya",
    image:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=80",
    story:
      "Antik qirollik bezaklari va zamonaviy minimalizm uyg‘unligi. Bo‘yin chizig‘iga nafis o‘rnashuvchi marjonlar hamda yorqin oltin kulonlar to‘plami."
  },
  {
    id: "celestial-night",
    tag: "Kechki Hashamat",
    title: "Celestial Night",
    year: "Haute Couture",
    categoryMatch: "Sirg'alar",
    karat: "18K Oq va Pushti Oltin",
    stone: "Olmos & Tabiiy Zumrad",
    edition: "Cheklangan — 25 dona",
    image:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=80",
    story:
      "Tungi osmon yulduzlaridan ilhomlangan sirg‘a va bilaguzuklar. Har bir harakatda yorug‘likni o‘ynatuvchi nafis osma konstruksiya bilan ajralib turadi."
  },
  {
    id: "sovereign-time",
    tag: "Shveytsariya Aniqligi",
    title: "Sovereign Time",
    year: "Chronograph Line",
    categoryMatch: "Soatlar",
    karat: "18K Pushti Oltin Korpus",
    stone: "Sapfir Oyna & Mexanika",
    edition: "VIP Buyurtma",
    image:
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=1000&q=80",
    story:
      "Vaqt va nufuz ramzi. Yuqori aniqlikdagi avtomatik mexanizm hamda qo‘lda sayqallangan oltin korpus uyg‘unligidagi elita soatlar kolleksiyasi."
  }
];

const LOOKBOOK_GALLERY = [
  {
    id: 1,
    span: "large",
    label: "Atelier 01",
    title: "Oltin va Yorug‘lik Muvozanati",
    image:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: 2,
    span: "normal",
    label: "Atelier 02",
    title: "Zumrad Nafas",
    image:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    span: "normal",
    label: "Atelier 03",
    title: "Minimalist Brilliance",
    image:
      "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    span: "wide",
    label: "Atelier 04",
    title: "Shaxsiy Eskizdan Tayyor Durdonagacha",
    image:
      "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1200&q=80"
  }
];

export default function Collections({ products = [] }) {
  const [activeId, setActiveId] = useState(COLLECTIONS_DATA[0].id);

  const activeCollection = useMemo(
    () => COLLECTIONS_DATA.find((c) => c.id === activeId) || COLLECTIONS_DATA[0],
    [activeId]
  );

  const relatedProducts = useMemo(() => {
    const matched = products.filter(
      (p) =>
        p.category &&
        p.category.toLowerCase() === activeCollection.categoryMatch.toLowerCase()
    );
    return matched.length > 0 ? matched.slice(0, 3) : products.slice(0, 3);
  }, [products, activeCollection]);

  return (
    <>
      <style>{`
        @keyframes spotlightSwap {
          from {
            opacity: 0;
            transform: translateY(18px) scale(0.985);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes pulseGoldLine {
          0%, 100% { opacity: 0.45; }
          50% { opacity: 1; }
        }

        .collections-page {
          max-width: 1280px;
          margin: 0 auto;
          padding: 46px 28px 40px;
        }

        /* HEADER */
        .col-hero {
          text-align: center;
          max-width: 760px;
          margin: 0 auto 54px;
          animation: fadeUp 0.7s ease forwards;
        }

        .col-kicker {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--gold-primary);
          margin-bottom: 12px;
        }

        .col-title {
          font-size: clamp(38px, 5vw, 62px);
          line-height: 1.06;
          color: var(--text-main);
          margin-bottom: 16px;
        }

        .col-subtitle {
          font-size: 15.5px;
          color: var(--text-muted);
          line-height: 1.75;
        }

        /* COLLECTION SELECTOR TABS */
        .col-tabs {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 14px;
          margin-bottom: 34px;
          animation: fadeUp 0.85s ease forwards;
        }

        .col-tab-btn {
          position: relative;
          padding: 18px 20px;
          border-radius: 18px;
          border: 1px solid rgba(255, 255, 255, 0.09);
          background: rgba(20, 20, 25, 0.8);
          text-align: left;
          cursor: pointer;
          transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
          overflow: hidden;
        }

        .col-tab-btn::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0%;
          height: 2px;
          background: linear-gradient(90deg, var(--gold-dark), var(--gold-light));
          transition: width 0.4s ease;
        }

        .col-tab-btn:hover {
          border-color: rgba(212, 175, 55, 0.4);
          transform: translateY(-3px);
        }

        .col-tab-btn.active {
          border-color: rgba(212, 175, 55, 0.65);
          background: linear-gradient(155deg, rgba(212, 175, 55, 0.14), rgba(16, 16, 22, 0.95));
          box-shadow: 0 14px 32px rgba(0, 0, 0, 0.5), 0 0 22px rgba(212, 175, 55, 0.12);
        }

        .col-tab-btn.active::after {
          width: 100%;
        }

        .tab-index {
          display: block;
          font-size: 11px;
          letter-spacing: 2px;
          color: var(--gold-primary);
          margin-bottom: 4px;
          font-weight: 600;
        }

        .tab-name {
          display: block;
          font-family: 'Cormorant Garamond', serif;
          font-size: 22px;
          font-weight: 600;
          color: var(--text-main);
          margin-bottom: 2px;
        }

        .tab-meta {
          font-size: 12px;
          color: var(--text-muted);
        }

        /* SPOTLIGHT SHOWCASE */
        .spotlight-card {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          border-radius: 28px;
          overflow: hidden;
          border: 1px solid rgba(212, 175, 55, 0.3);
          background: linear-gradient(150deg, #16161d 0%, #0d0d11 100%);
          box-shadow: 0 28px 65px rgba(0, 0, 0, 0.65);
          margin-bottom: 72px;
          animation: spotlightSwap 0.55s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .spotlight-media {
          position: relative;
          min-height: 470px;
          overflow: hidden;
          background: #09090c;
        }

        .spotlight-media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .spotlight-card:hover .spotlight-media img {
          transform: scale(1.05);
        }

        .spotlight-badge {
          position: absolute;
          top: 22px;
          left: 22px;
          padding: 8px 16px;
          border-radius: 999px;
          background: rgba(9, 9, 11, 0.78);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(212, 175, 55, 0.4);
          color: var(--gold-light);
          font-size: 11.5px;
          font-weight: 600;
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }

        .spotlight-info {
          padding: 46px 42px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .spotlight-tag {
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: var(--gold-primary);
          margin-bottom: 10px;
        }

        .spotlight-title {
          font-size: clamp(34px, 4vw, 48px);
          line-height: 1.08;
          color: var(--text-main);
          margin-bottom: 16px;
        }

        .spotlight-story {
          font-size: 15px;
          color: var(--text-muted);
          line-height: 1.8;
          margin-bottom: 28px;
        }

        .spec-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
          margin-bottom: 30px;
        }

        .spec-box {
          padding: 14px;
          border-radius: 14px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(212, 175, 55, 0.16);
        }

        .spec-box span {
          display: block;
          font-size: 10.5px;
          letter-spacing: 1.2px;
          text-transform: uppercase;
          color: var(--gold-primary);
          margin-bottom: 4px;
        }

        .spec-box strong {
          font-size: 13px;
          color: var(--text-main);
          font-weight: 600;
        }

        .spotlight-actions {
          display: flex;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
        }

        .btn-col-primary {
          padding: 13px 26px;
          border-radius: 999px;
          background: linear-gradient(135deg, #d4af37, #f3e5ab);
          color: #09090b;
          text-decoration: none;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.7px;
          text-transform: uppercase;
          transition: all 0.3s ease;
          box-shadow: 0 8px 22px rgba(212, 175, 55, 0.28);
        }

        .btn-col-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 28px rgba(212, 175, 55, 0.44);
        }

        .btn-col-ghost {
          padding: 13px 24px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          color: var(--text-main);
          text-decoration: none;
          font-size: 13px;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .btn-col-ghost:hover {
          border-color: var(--gold-primary);
          color: var(--gold-light);
          background: rgba(212, 175, 55, 0.08);
        }

        /* MATCHING PIECES STRIP */
        .related-section {
          margin-bottom: 84px;
        }

        .sub-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
          margin-bottom: 28px;
        }

        .sub-header h2 {
          font-size: clamp(28px, 3.5vw, 40px);
          color: var(--text-main);
        }

        .sub-header a {
          color: var(--gold-light);
          text-decoration: none;
          font-size: 14px;
          font-weight: 600;
          border-bottom: 1px solid rgba(212, 175, 55, 0.45);
          padding-bottom: 3px;
        }

        .related-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .rel-card {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 14px;
          border-radius: 18px;
          background: linear-gradient(155deg, #16161d, #101015);
          border: 1px solid rgba(255, 255, 255, 0.08);
          transition: all 0.35s ease;
        }

        .rel-card:hover {
          border-color: rgba(212, 175, 55, 0.45);
          transform: translateY(-4px);
          box-shadow: 0 14px 30px rgba(0, 0, 0, 0.45);
        }

        .rel-thumb {
          width: 86px;
          height: 86px;
          border-radius: 12px;
          object-fit: cover;
          flex-shrink: 0;
          border: 1px solid rgba(212, 175, 55, 0.2);
        }

        .rel-body {
          min-width: 0;
        }

        .rel-cat {
          font-size: 11px;
          color: var(--gold-primary);
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .rel-name {
          font-family: 'Cormorant Garamond', serif;
          font-size: 20px;
          color: var(--text-main);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          margin: 2px 0 4px;
        }

        .rel-price {
          font-size: 15px;
          font-weight: 700;
          color: var(--gold-light);
        }

        /* BENTO LOOKBOOK */
        .lookbook-section {
          margin-bottom: 40px;
        }

        .bento-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          grid-auto-rows: 260px;
          gap: 22px;
        }

        .bento-card {
          position: relative;
          border-radius: 24px;
          overflow: hidden;
          border: 1px solid rgba(212, 175, 55, 0.18);
          background: #101014;
          group: true;
        }

        .bento-card.large {
          grid-column: span 2;
          grid-row: span 2;
        }

        .bento-card.wide {
          grid-column: span 3;
          height: 290px;
        }

        .bento-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.75s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .bento-card:hover img {
          transform: scale(1.07);
        }

        .bento-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to top,
            rgba(7, 7, 10, 0.88) 0%,
            rgba(7, 7, 10, 0.2) 55%,
            transparent 100%
          );
          padding: 26px;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
        }

        .bento-label {
          font-size: 11px;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: var(--gold-primary);
          margin-bottom: 6px;
        }

        .bento-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 28px;
          color: var(--text-main);
          line-height: 1.15;
        }

        .bento-line {
          width: 44px;
          height: 2px;
          background: var(--gold-primary);
          margin-top: 12px;
          animation: pulseGoldLine 2.8s ease-in-out infinite;
          transition: width 0.35s ease;
        }

        .bento-card:hover .bento-line {
          width: 96px;
        }

        @media (max-width: 1024px) {
          .col-tabs {
            grid-template-columns: repeat(2, 1fr);
          }
          .spotlight-card {
            grid-template-columns: 1fr;
          }
          .spotlight-media {
            min-height: 320px;
            max-height: 360px;
          }
          .related-grid {
            grid-template-columns: 1fr;
          }
          .bento-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .bento-card.large,
          .bento-card.wide {
            grid-column: span 2;
            grid-row: span 1;
          }
        }

        @media (max-width: 640px) {
          .col-tabs {
            grid-template-columns: 1fr;
          }
          .spotlight-info {
            padding: 28px 22px;
          }
          .spec-grid {
            grid-template-columns: 1fr;
          }
          .bento-grid {
            grid-template-columns: 1fr;
            grid-auto-rows: 240px;
          }
          .bento-card.large,
          .bento-card.wide {
            grid-column: span 1;
          }
        }
      `}</style>

      <div className="collections-page">
        <header className="col-hero">
          <span className="col-kicker">
            <span>✦</span> Eksklyuziv Mavsumiy To‘plamlar <span>✦</span>
          </span>
          <h1 className="col-title">
            AURELIA <span className="gold-gradient-text">Kolleksiyalari</span>
          </h1>
          <p className="col-subtitle">
            Har bir kolleksiya o‘ziga xos falsafa, oltin tarkibi va cheklangan
            sonli nashr bilan yaratiladi. Quyidan to‘plamni tanlang va uning
            tarixini kashf eting.
          </p>
        </header>

        {/* TABS */}
        <div className="col-tabs">
          {COLLECTIONS_DATA.map((col, index) => (
            <button
              key={col.id}
              type="button"
              className={`col-tab-btn ${activeId === col.id ? "active" : ""}`}
              onClick={() => setActiveId(col.id)}
            >
              <span className="tab-index">0{index + 1}</span>
              <span className="tab-name">{col.title}</span>
              <span className="tab-meta">{col.tag}</span>
            </button>
          ))}
        </div>

        {/* SPOTLIGHT */}
        <section className="spotlight-card" key={activeCollection.id}>
          <div className="spotlight-media">
            <img src={activeCollection.image} alt={activeCollection.title} />
            <span className="spotlight-badge">{activeCollection.year}</span>
          </div>

          <div className="spotlight-info">
            <span className="spotlight-tag">{activeCollection.tag}</span>
            <h2 className="spotlight-title">{activeCollection.title}</h2>
            <p className="spotlight-story">{activeCollection.story}</p>

            <div className="spec-grid">
              <div className="spec-box">
                <span>Metall</span>
                <strong>{activeCollection.karat}</strong>
              </div>
              <div className="spec-box">
                <span>Toshlar</span>
                <strong>{activeCollection.stone}</strong>
              </div>
              <div className="spec-box">
                <span>Nashr</span>
                <strong>{activeCollection.edition}</strong>
              </div>
            </div>

            <div className="spotlight-actions">
              <Link to="/catalog" className="btn-col-primary">
                Katalogda Ko‘rish
              </Link>
              <Link to="/contact" className="btn-col-ghost">
                Shaxsiy Taqdimotga Yozilish →
              </Link>
            </div>
          </div>
        </section>

        {/* RELATED LIVE PRODUCTS */}
        {relatedProducts.length > 0 && (
          <section className="related-section">
            <div className="sub-header">
              <div>
                <span className="col-kicker" style={{ marginBottom: "4px" }}>
                  To‘plamga Mos Tanlov
                </span>
                <h2>{activeCollection.title} Namunalari</h2>
              </div>
              <Link to="/catalog">Barcha taqinchoqlar →</Link>
            </div>

            <div className="related-grid">
              {relatedProducts.map((item) => (
                <div className="rel-card" key={item.id}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="rel-thumb"
                    onError={(e) => {
                      e.target.src =
                        "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80";
                    }}
                  />
                  <div className="rel-body">
                    <span className="rel-cat">
                      {item.category || "Zargarlik"}
                    </span>
                    <h3 className="rel-name">{item.name}</h3>
                    <div className="rel-price">
                      ${Number(item.price).toLocaleString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* LOOKBOOK BENTO GALLERY */}
        <section className="lookbook-section">
          <div className="sub-header">
            <div>
              <span className="col-kicker" style={{ marginBottom: "4px" }}>
                Editorial Lookbook
              </span>
              <h2>Zargarlik Uyi Muhiti</h2>
            </div>
          </div>

          <div className="bento-grid">
            {LOOKBOOK_GALLERY.map((card) => (
              <div
                key={card.id}
                className={`bento-card ${card.span !== "normal" ? card.span : ""}`}
              >
                <img src={card.image} alt={card.title} />
                <div className="bento-overlay">
                  <span className="bento-label">{card.label}</span>
                  <h3 className="bento-title">{card.title}</h3>
                  <div className="bento-line" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}