import React, { useState, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Catalog({ products }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Barchasi");
  const [sortBy, setSortBy] = useState("default");
  const [activeProduct, setActiveProduct] = useState(null);

  const categories = useMemo(() => {
    const uniqueCats = Array.from(
      new Set(products.map((p) => p.category).filter(Boolean))
    );
    return ["Barchasi", ...uniqueCats];
  }, [products]);

  const filteredProducts = useMemo(() => {
    let list = products.filter((item) => {
      const matchesCat =
        selectedCategory === "Barchasi" || item.category === selectedCategory;
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        (item.description && item.description.toLowerCase().includes(query));
      return matchesCat && matchesSearch;
    });

    if (sortBy === "price-asc") {
      list = [...list].sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortBy === "price-desc") {
      list = [...list].sort((a, b) => Number(b.price) - Number(a.price));
    }

    return list;
  }, [products, searchQuery, selectedCategory, sortBy]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setActiveProduct(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  useEffect(() => {
    document.body.style.overflow = activeProduct ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [activeProduct]);

  return (
    <>
      <style>{`
        .catalog-page {
          max-width: 1280px;
          margin: 0 auto;
          padding: 46px 28px 40px;
          min-height: 75vh;
        }

        .catalog-hero {
          text-align: center;
          max-width: 720px;
          margin: 0 auto 48px;
          animation: fadeUp 0.7s ease forwards;
        }

        .catalog-kicker {
          display: inline-block;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--gold-primary);
          margin-bottom: 10px;
        }

        .catalog-title {
          font-size: clamp(38px, 5vw, 58px);
          color: var(--text-main);
          line-height: 1.08;
          margin-bottom: 14px;
        }

        .catalog-subtitle {
          color: var(--text-muted);
          font-size: 15px;
          line-height: 1.7;
        }

        /* FILTER BAR */
        .catalog-controls {
          background: linear-gradient(160deg, rgba(24, 24, 30, 0.85), rgba(14, 14, 18, 0.92));
          border: 1px solid rgba(212, 175, 55, 0.22);
          border-radius: 22px;
          padding: 22px 24px;
          margin-bottom: 36px;
          display: flex;
          flex-direction: column;
          gap: 18px;
          box-shadow: 0 18px 40px rgba(0, 0, 0, 0.45);
          animation: fadeUp 0.85s ease forwards;
        }

        .controls-top {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
        }

        .search-box {
          position: relative;
          flex: 1;
          min-width: 240px;
        }

        .search-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--gold-primary);
          font-size: 15px;
          pointer-events: none;
        }

        .search-input {
          width: 100%;
          padding: 13px 16px 13px 44px;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: rgba(255, 255, 255, 0.04);
          color: var(--text-main);
          font-size: 14px;
          font-family: inherit;
          outline: none;
          transition: all 0.3s ease;
        }

        .search-input:focus {
          border-color: var(--gold-primary);
          background: rgba(212, 175, 55, 0.06);
          box-shadow: 0 0 0 4px rgba(212, 175, 55, 0.1);
        }

        .sort-select {
          padding: 13px 18px;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: #141419;
          color: var(--text-main);
          font-size: 14px;
          font-family: inherit;
          outline: none;
          cursor: pointer;
          transition: border-color 0.3s ease;
        }

        .sort-select:focus {
          border-color: var(--gold-primary);
        }

        .category-pills {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }

        .cat-pill {
          padding: 8px 18px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: rgba(255, 255, 255, 0.03);
          color: var(--text-muted);
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .cat-pill:hover {
          border-color: rgba(212, 175, 55, 0.5);
          color: var(--gold-light);
        }

        .cat-pill.active {
          background: linear-gradient(135deg, #d4af37, #f3e5ab);
          color: #09090b;
          border-color: transparent;
          font-weight: 700;
          box-shadow: 0 6px 18px rgba(212, 175, 55, 0.3);
        }

        .results-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 24px;
          font-size: 13.5px;
          color: var(--text-muted);
        }

        .results-meta strong {
          color: var(--gold-light);
        }

        /* PRODUCT GRID */
        .catalog-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 28px;
        }

        .cat-card {
          position: relative;
          background: linear-gradient(180deg, #16161d 0%, #0f0f14 100%);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 22px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          animation: fadeUp 0.6s ease forwards;
        }

        .cat-card:hover {
          transform: translateY(-9px);
          border-color: rgba(212, 175, 55, 0.48);
          box-shadow: 0 24px 50px rgba(0, 0, 0, 0.65), 0 0 28px rgba(212, 175, 55, 0.12);
        }

        .cat-card-media {
          position: relative;
          width: 100%;
          aspect-ratio: 4 / 3;
          overflow: hidden;
          background: #0b0b0e;
          cursor: pointer;
        }

        .cat-card-media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.65s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .cat-card:hover .cat-card-media img {
          transform: scale(1.08);
        }

        .cat-card-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(9, 9, 11, 0.8), transparent 55%);
          opacity: 0;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          padding-bottom: 18px;
          transition: opacity 0.35s ease;
        }

        .cat-card:hover .cat-card-overlay {
          opacity: 1;
        }

        .quick-view-chip {
          padding: 9px 18px;
          border-radius: 999px;
          background: rgba(212, 175, 55, 0.92);
          color: #09090b;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.7px;
          text-transform: uppercase;
          border: none;
          cursor: pointer;
          transform: translateY(10px);
          transition: transform 0.35s ease;
        }

        .cat-card:hover .quick-view-chip {
          transform: translateY(0);
        }

        .cat-badge {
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
        }

        .cat-card-content {
          padding: 22px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .cat-card-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 24px;
          font-weight: 600;
          color: var(--text-main);
          margin-bottom: 8px;
          line-height: 1.2;
        }

        .cat-card-desc {
          font-size: 13.5px;
          color: var(--text-muted);
          line-height: 1.65;
          margin-bottom: 20px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          flex: 1;
        }

        .cat-card-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 16px;
          border-top: 1px solid rgba(255, 255, 255, 0.07);
        }

        .cat-price {
          font-size: 20px;
          font-weight: 700;
          color: var(--gold-light);
        }

        .cat-btn-view {
          padding: 8px 16px;
          border-radius: 999px;
          border: 1px solid rgba(212, 175, 55, 0.45);
          background: rgba(212, 175, 55, 0.08);
          color: var(--gold-light);
          font-size: 12.5px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .cat-btn-view:hover {
          background: var(--gold-primary);
          color: #09090b;
        }

        /* EMPTY STATE */
        .catalog-empty {
          text-align: center;
          padding: 72px 24px;
          border-radius: 24px;
          border: 1px dashed rgba(212, 175, 55, 0.3);
          background: rgba(255, 255, 255, 0.02);
        }

        .catalog-empty h3 {
          font-size: 28px;
          color: var(--text-main);
          margin-bottom: 10px;
        }

        .catalog-empty p {
          color: var(--text-muted);
          margin-bottom: 22px;
        }

        .reset-filter-btn {
          padding: 11px 24px;
          border-radius: 999px;
          border: none;
          background: var(--gold-primary);
          color: #09090b;
          font-weight: 700;
          cursor: pointer;
        }

        /* QUICK VIEW MODAL */
        .qv-backdrop {
          position: fixed;
          inset: 0;
          z-index: 2100;
          background: rgba(5, 5, 8, 0.82);
          backdrop-filter: blur(14px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          animation: fadeUp 0.25s ease forwards;
        }

        .qv-modal {
          position: relative;
          width: 100%;
          max-width: 860px;
          background: linear-gradient(155deg, #16161d 0%, #0d0d11 100%);
          border: 1px solid rgba(212, 175, 55, 0.35);
          border-radius: 26px;
          overflow: hidden;
          display: grid;
          grid-template-columns: 1fr 1fr;
          box-shadow: 0 30px 80px rgba(0, 0, 0, 0.8);
          animation: scaleIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .qv-close {
          position: absolute;
          top: 16px;
          right: 16px;
          z-index: 5;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.16);
          background: rgba(9, 9, 11, 0.72);
          color: var(--text-main);
          font-size: 16px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.25s ease;
        }

        .qv-close:hover {
          border-color: var(--gold-primary);
          color: var(--gold-light);
          transform: rotate(90deg);
        }

        .qv-img-side {
          background: #0a0a0d;
          min-height: 380px;
        }

        .qv-img-side img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .qv-info-side {
          padding: 38px 34px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .qv-cat {
          font-size: 11.5px;
          font-weight: 700;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: var(--gold-primary);
          margin-bottom: 10px;
        }

        .qv-name {
          font-size: 34px;
          line-height: 1.12;
          color: var(--text-main);
          margin-bottom: 14px;
        }

        .qv-price {
          font-size: 26px;
          font-weight: 700;
          color: var(--gold-light);
          margin-bottom: 18px;
        }

        .qv-desc {
          font-size: 14.5px;
          color: var(--text-muted);
          line-height: 1.75;
          margin-bottom: 24px;
        }

        .qv-perks {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 28px;
          font-size: 13px;
          color: #cbd5e1;
        }

        .qv-perks li::before {
          content: "✦ ";
          color: var(--gold-primary);
        }

        .qv-actions {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        .qv-order-btn {
          flex: 1;
          padding: 13px 22px;
          border-radius: 12px;
          background: linear-gradient(135deg, #d4af37, #f3e5ab);
          color: #09090b;
          text-decoration: none;
          text-align: center;
          font-size: 13.5px;
          font-weight: 700;
          letter-spacing: 0.6px;
          text-transform: uppercase;
          transition: all 0.3s ease;
        }

        .qv-order-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 24px rgba(212, 175, 55, 0.38);
        }

        @media (max-width: 1024px) {
          .catalog-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 760px) {
          .qv-modal {
            grid-template-columns: 1fr;
            max-height: 90vh;
            overflow-y: auto;
          }
          .qv-img-side {
            min-height: 250px;
            max-height: 280px;
          }
          .qv-info-side {
            padding: 26px 22px;
          }
        }

        @media (max-width: 640px) {
          .catalog-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="catalog-page">
        <header className="catalog-hero">
          <span className="catalog-kicker">AURELIA Katalogi</span>
          <h1 className="catalog-title">
            Noyob <span className="gold-gradient-text">Zargarlik</span> Durdonalari
          </h1>
          <p className="catalog-subtitle">
            O‘zingizga mos bo‘lgan uzuk, marjon, sirg‘a yoki hashamatli soatni
            toping. Admin panel orqali qo‘shilgan barcha yangi taqinchoqlar shu
            yerda darhol ko‘rinadi.
          </p>
        </header>

        <section className="catalog-controls">
          <div className="controls-top">
            <div className="search-box">
              <span className="search-icon">⌕</span>
              <input
                type="text"
                className="search-input"
                placeholder="Taqinchoq nomi yoki izoh bo'yicha qidirish..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <select
              className="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="default">Saralash: Yangilari</option>
              <option value="price-asc">Narx: Arzondan qimmatga</option>
              <option value="price-desc">Narx: Qimmatdan arzonga</option>
            </select>
          </div>

          <div className="category-pills">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`cat-pill ${selectedCategory === cat ? "active" : ""}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        <div className="results-meta">
          <span>
            Topilgan mahsulotlar: <strong>{filteredProducts.length}</strong> ta
          </span>
          {selectedCategory !== "Barchasi" && (
            <span>Kategoriya: <strong>{selectedCategory}</strong></span>
          )}
        </div>

        {filteredProducts.length > 0 ? (
          <div className="catalog-grid">
            {filteredProducts.map((item) => (
              <article className="cat-card" key={item.id}>
                <div
                  className="cat-card-media"
                  onClick={() => setActiveProduct(item)}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    onError={(e) => {
                      e.target.src =
                        "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80";
                    }}
                  />
                  {item.category && (
                    <span className="cat-badge">{item.category}</span>
                  )}
                  <div className="cat-card-overlay">
                    <button type="button" className="quick-view-chip">
                      Batafsil ko'rish
                    </button>
                  </div>
                </div>

                <div className="cat-card-content">
                  <h2 className="cat-card-title">{item.name}</h2>
                  <p className="cat-card-desc">{item.description}</p>
                  <div className="cat-card-bottom">
                    <span className="cat-price">
                      ${Number(item.price).toLocaleString()}
                    </span>
                    <button
                      type="button"
                      className="cat-btn-view"
                      onClick={() => setActiveProduct(item)}
                    >
                      Ko‘rish →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="catalog-empty">
            <h3>Mahsulot topilmadi</h3>
            <p>
              Qidiruv so‘rovingiz yoki tanlangan kategoriya bo‘yicha taqinchoq
              mavjud emas.
            </p>
            <button
              type="button"
              className="reset-filter-btn"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("Barchasi");
                setSortBy("default");
              }}
            >
              Filtrlarni tozalash
            </button>
          </div>
        )}
      </div>

      {/* QUICK VIEW MODAL */}
      {activeProduct && (
        <div className="qv-backdrop" onClick={() => setActiveProduct(null)}>
          <div className="qv-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="qv-close"
              onClick={() => setActiveProduct(null)}
            >
              ✕
            </button>

            <div className="qv-img-side">
              <img
                src={activeProduct.image}
                alt={activeProduct.name}
                onError={(e) => {
                  e.target.src =
                    "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80";
                }}
              />
            </div>

            <div className="qv-info-side">
              <span className="qv-cat">
                {activeProduct.category || "Eksklyuziv Taqinchoq"}
              </span>
              <h2 className="qv-name">{activeProduct.name}</h2>
              <div className="qv-price">
                ${Number(activeProduct.price).toLocaleString()}
              </div>
              <p className="qv-desc">{activeProduct.description}</p>

              <ul className="qv-perks">
                <li>Rasmiy sifat sertifikati va firma qutisi</li>
                <li>Toshkent bo‘ylab bepul va xavfsiz VIP yetkazish</li>
                <li>Umrbod bepul sayqallash va texnik xizmat</li>
              </ul>

              <div className="qv-actions">
                <Link
                  to="/contact"
                  className="qv-order-btn"
                  onClick={() => setActiveProduct(null)}
                >
                  Buyurtma Berish / Maslahat
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}