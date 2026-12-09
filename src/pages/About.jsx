import React, { useState } from "react";
import { Link } from "react-router-dom";

const METALS_GUIDE = [
  {
    id: "gold-750",
    label: "750 Proba (18K)",
    purity: "75.5% Sof Oltin",
    color: "Shampan, Oq va Pushti tus",
    bestFor: "Olmosli nikoh uzuklari va Haute Joaillerie",
    desc: "Jahon zargarlik uylarining oltin standarti. 750 probali qotishma yuqori mustahkamlik va chuqur tabiiy yaltiroqlikni o‘zida mujassam etadi, qimmatbaho toshlarni ishonchli tutib turadi."
  },
  {
    id: "gold-585",
    label: "585 Proba (14K)",
    purity: "58.5% Sof Oltin",
    color: "Klassik iliq sariq tus",
    bestFor: "Kundalik bilaguzuk, marjon va sirg‘alar",
    desc: "Kundalik taqish uchun eng chidamli va amaliy qotishma. Tirnalishga va shakl o‘zgarishiga yuqori bardoshliligi sababli uzoq yillar o‘z jilosini yo‘qotmaydi."
  },
  {
    id: "platinum-950",
    label: "Platina 950",
    purity: "95.0% Sof Platina",
    color: "Tabiiy kumushsimon oq nur",
    bestFor: "Eksklyuziv solitaire uzuklar va VIP buyurtmalar",
    desc: "Noyob, gipoallergen va nihoyatda zich qimmatbaho metall. Vaqt o‘tishi bilan rangi o‘zgarmaydi va olmosning sof oq yorqinligini yanada kuchaytirib ko‘rsatadi."
  },
  {
    id: "gia-diamond",
    label: "GIA Olmoslar",
    purity: "D–F Rang / VVS1–VS1",
    color: "Ideal 57 qirrali kesim",
    bestFor: "Sertifikatlangan merosiy taqinchoqlar",
    desc: "AURELIA ustaxonasida faqat tabiiy, etik manbalardan olingan va Gemological Institute of America (GIA) lazer muhriga ega bo‘lgan olmoslar ishlatiladi."
  }
];

const CRAFT_STEPS = [
  {
    num: "01",
    title: "Shaxsiy Eskiz",
    desc: "Bosh dizaynerimiz mijoz xarakteri va dididan kelib chiqib, qog‘ozda dastlabki badiiy chizmalarni yaratadi."
  },
  {
    num: "02",
    title: "3D Mikro-Modellash",
    desc: "Har bir detal 0.01 mm aniqlikda raqamli 3D modelga o‘tkaziladi va proporsiyalar mukammallashtiriladi."
  },
  {
    num: "03",
    title: "Qo‘lda Qadash",
    desc: "Tajribali zargarlar mikroskop ostida har bir olmos va qimmatbaho toshni oltin o‘rindiqqa qo‘l mehnati bilan o‘rnatadi."
  },
  {
    num: "04",
    title: "Sayqal va Pasport",
    desc: "Ko‘p bosqichli oynasimon jilolashdan so‘ng, mahsulot proba nazoratidan o‘tadi va rasmiy sertifikat bilan qadoqlanadi."
  }
];

const MILESTONES = [
  {
    year: "2008",
    title: "Ilk Zargarlik Ustaxonasi",
    desc: "Toshkent markazida uch nafar mohir zargar bilan kichik oilaviy atelye sifatida faoliyat boshlandi."
  },
  {
    year: "2014",
    title: "Italiya Texnologiyalari",
    desc: "Milan zargarlik maktabi ustalari bilan hamkorlik yo‘lga qo‘yildi va zamonaviy lazer quyish tizimi joriy etildi."
  },
  {
    year: "2020",
    title: "GIA Xalqaro Standarti",
    desc: "Barcha olmosli kolleksiyalar xalqaro GIA sertifikati va umrbod bepul servis dasturi bilan ta’minlana boshlandi."
  },
  {
    year: "2026",
    title: "AURELIA Flagman Butigi",
    desc: "Raqamli katalog, shaxsiy VIP konsyerj va cheklangan Haute Joaillerie kolleksiyalari bilan yangi bosqichga ko‘tarildi."
  }
];

export default function About() {
  const [selectedMetal, setSelectedMetal] = useState(METALS_GUIDE[0].id);

  const currentMetal =
    METALS_GUIDE.find((m) => m.id === selectedMetal) || METALS_GUIDE[0];

  return (
    <>
      <style>{`
        @keyframes metalFade {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .about-page {
          max-width: 1280px;
          margin: 0 auto;
          padding: 46px 28px 40px;
        }

        /* HERO STORY */
        .about-hero {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: 54px;
          align-items: center;
          margin-bottom: 96px;
        }

        .about-kicker {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--gold-primary);
          margin-bottom: 14px;
        }

        .about-title {
          font-size: clamp(38px, 4.8vw, 60px);
          line-height: 1.06;
          color: var(--text-main);
          margin-bottom: 20px;
          animation: fadeUp 0.7s ease forwards;
        }

        .about-lead {
          font-size: 15.5px;
          color: var(--text-muted);
          line-height: 1.85;
          margin-bottom: 24px;
          animation: fadeUp 0.85s ease forwards;
        }

        .about-quote {
          padding: 22px 24px;
          border-left: 2px solid var(--gold-primary);
          background: linear-gradient(90deg, rgba(212, 175, 55, 0.09), transparent);
          border-radius: 0 16px 16px 0;
          margin-bottom: 30px;
          animation: fadeUp 0.95s ease forwards;
        }

        .about-quote p {
          font-family: 'Cormorant Garamond', serif;
          font-size: 22px;
          font-style: italic;
          color: var(--gold-light);
          line-height: 1.45;
          margin-bottom: 6px;
        }

        .about-quote span {
          font-size: 12px;
          letter-spacing: 1.6px;
          text-transform: uppercase;
          color: var(--text-muted);
        }

        .about-metrics {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          animation: fadeUp 1.05s ease forwards;
        }

        .metric-tile {
          padding: 18px 16px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(212, 175, 55, 0.18);
          text-align: center;
        }

        .metric-tile strong {
          display: block;
          font-family: 'Cormorant Garamond', serif;
          font-size: 32px;
          color: var(--gold-light);
          line-height: 1.1;
          margin-bottom: 4px;
        }

        .metric-tile span {
          font-size: 12px;
          color: var(--text-muted);
        }

        /* VISUAL COLLAGE */
        .about-visual-wrap {
          position: relative;
          display: grid;
          grid-template-columns: 1fr 0.72fr;
          gap: 18px;
          align-items: center;
          animation: scaleIn 0.85s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .about-img-main {
          border-radius: 26px;
          overflow: hidden;
          border: 1px solid rgba(212, 175, 55, 0.32);
          aspect-ratio: 3 / 4;
          box-shadow: 0 26px 60px rgba(0, 0, 0, 0.65);
        }

        .about-img-side-col {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .about-img-small {
          border-radius: 22px;
          overflow: hidden;
          border: 1px solid rgba(212, 175, 55, 0.24);
          aspect-ratio: 1 / 1;
          box-shadow: 0 20px 45px rgba(0, 0, 0, 0.55);
        }

        .about-img-main img,
        .about-img-small img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.7s ease;
        }

        .about-img-main:hover img,
        .about-img-small:hover img {
          transform: scale(1.06);
        }

        .about-stamp {
          padding: 18px;
          border-radius: 20px;
          background: linear-gradient(145deg, rgba(212, 175, 55, 0.16), rgba(18, 18, 22, 0.95));
          border: 1px solid rgba(212, 175, 55, 0.35);
          text-align: center;
        }

        .about-stamp strong {
          display: block;
          font-family: 'Cormorant Garamond', serif;
          font-size: 26px;
          color: var(--gold-light);
        }

        .about-stamp span {
          font-size: 11.5px;
          letter-spacing: 1.4px;
          text-transform: uppercase;
          color: var(--text-muted);
        }

        /* SECTION COMMON */
        .about-section {
          margin-bottom: 96px;
        }

        .about-sec-head {
          text-align: center;
          max-width: 680px;
          margin: 0 auto 46px;
        }

        .about-sec-head h2 {
          font-size: clamp(32px, 4vw, 48px);
          color: var(--text-main);
          line-height: 1.1;
          margin-bottom: 12px;
        }

        .about-sec-head p {
          font-size: 15px;
          color: var(--text-muted);
          line-height: 1.75;
        }

        /* METALS INTERACTIVE PANEL */
        .metals-shell {
          background: linear-gradient(155deg, #16161d 0%, #0d0d12 100%);
          border: 1px solid rgba(212, 175, 55, 0.25);
          border-radius: 28px;
          padding: 36px;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
        }

        .metal-tabs {
          display: flex;
          justify-content: center;
          gap: 12px;
          flex-wrap: wrap;
          margin-bottom: 34px;
        }

        .metal-tab {
          padding: 11px 22px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: rgba(255, 255, 255, 0.03);
          color: var(--text-muted);
          font-size: 13.5px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .metal-tab:hover {
          border-color: rgba(212, 175, 55, 0.5);
          color: var(--gold-light);
        }

        .metal-tab.active {
          background: linear-gradient(135deg, #d4af37, #f3e5ab);
          color: #09090b;
          border-color: transparent;
          box-shadow: 0 8px 22px rgba(212, 175, 55, 0.32);
        }

        .metal-detail {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 32px;
          align-items: center;
          animation: metalFade 0.4s ease forwards;
        }

        .metal-detail h3 {
          font-size: 36px;
          color: var(--gold-light);
          margin-bottom: 14px;
        }

        .metal-detail p {
          font-size: 15px;
          color: var(--text-muted);
          line-height: 1.85;
        }

        .metal-specs {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .metal-spec-row {
          padding: 16px 20px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(212, 175, 55, 0.16);
        }

        .metal-spec-row span {
          display: block;
          font-size: 11px;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          color: var(--gold-primary);
          margin-bottom: 4px;
        }

        .metal-spec-row strong {
          font-size: 14.5px;
          color: var(--text-main);
        }

        /* CRAFT PROCESS */
        .craft-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 22px;
        }

        .craft-card {
          position: relative;
          padding: 30px 24px;
          border-radius: 22px;
          background: linear-gradient(165deg, #16161d, #0f0f14);
          border: 1px solid rgba(255, 255, 255, 0.08);
          transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .craft-card:hover {
          transform: translateY(-7px);
          border-color: rgba(212, 175, 55, 0.45);
          box-shadow: 0 18px 40px rgba(0, 0, 0, 0.55);
        }

        .craft-num {
          font-family: 'Cormorant Garamond', serif;
          font-size: 42px;
          font-weight: 700;
          line-height: 1;
          color: rgba(212, 175, 55, 0.32);
          margin-bottom: 18px;
          transition: color 0.3s ease;
        }

        .craft-card:hover .craft-num {
          color: var(--gold-light);
        }

        .craft-card h3 {
          font-size: 24px;
          color: var(--text-main);
          margin-bottom: 10px;
        }

        .craft-card p {
          font-size: 13.5px;
          color: var(--text-muted);
          line-height: 1.7;
        }

        /* TIMELINE */
        .timeline-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
          position: relative;
        }

        .timeline-item {
          position: relative;
          padding: 28px 24px;
          border-radius: 20px;
          background: rgba(20, 20, 26, 0.72);
          border: 1px solid rgba(212, 175, 55, 0.16);
          transition: all 0.35s ease;
        }

        .timeline-item:hover {
          border-color: var(--gold-primary);
          background: rgba(212, 175, 55, 0.06);
          transform: translateY(-5px);
        }

        .timeline-year {
          display: inline-block;
          padding: 5px 14px;
          border-radius: 999px;
          background: rgba(212, 175, 55, 0.14);
          border: 1px solid rgba(212, 175, 55, 0.38);
          color: var(--gold-light);
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 1px;
          margin-bottom: 16px;
        }

        .timeline-item h3 {
          font-size: 22px;
          color: var(--text-main);
          margin-bottom: 8px;
        }

        .timeline-item p {
          font-size: 13.5px;
          color: var(--text-muted);
          line-height: 1.7;
        }

        /* BOTTOM CTA */
        .about-cta {
          border-radius: 28px;
          padding: 52px 44px;
          background:
            radial-gradient(circle at left top, rgba(212, 175, 55, 0.18), transparent 52%),
            linear-gradient(135deg, #16161c 0%, #0d0d11 100%);
          border: 1px solid rgba(212, 175, 55, 0.3);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 28px;
          flex-wrap: wrap;
        }

        .about-cta h2 {
          font-size: clamp(28px, 3.6vw, 42px);
          color: var(--text-main);
          margin-bottom: 8px;
        }

        .about-cta p {
          color: var(--text-muted);
          font-size: 15px;
          max-width: 540px;
        }

        .about-cta-btns {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
        }

        .btn-about-gold {
          padding: 14px 28px;
          border-radius: 999px;
          background: linear-gradient(135deg, #d4af37, #f3e5ab);
          color: #09090b;
          text-decoration: none;
          font-size: 13.5px;
          font-weight: 700;
          letter-spacing: 0.7px;
          text-transform: uppercase;
          transition: all 0.3s ease;
        }

        .btn-about-gold:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 26px rgba(212, 175, 55, 0.38);
        }

        .btn-about-outline {
          padding: 14px 26px;
          border-radius: 999px;
          border: 1px solid rgba(212, 175, 55, 0.45);
          color: var(--gold-light);
          text-decoration: none;
          font-size: 13.5px;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .btn-about-outline:hover {
          background: rgba(212, 175, 55, 0.12);
        }

        @media (max-width: 1024px) {
          .about-hero,
          .metal-detail {
            grid-template-columns: 1fr;
          }
          .craft-grid,
          .timeline-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 640px) {
          .about-visual-wrap,
          .about-metrics,
          .craft-grid,
          .timeline-grid {
            grid-template-columns: 1fr;
          }
          .metals-shell,
          .about-cta {
            padding: 28px 20px;
          }
        }
      `}</style>

      <div className="about-page">
        {/* 1. BRAND STORY */}
        <section className="about-hero">
          <div>
            <span className="about-kicker">
              <span>✦</span> AURELIA Merosi va Falsafasi
            </span>
            <h1 className="about-title">
              Har Bir Detalda <span className="gold-gradient-text">Abadiy San’at</span>
            </h1>
            <p className="about-lead">
              2008-yildan beri AURELIA zargarlik uyi sharqona nafosat va
              yevropacha minimalizmni uyg‘unlashtirgan holda avloddan-avlodga
              meros bo‘lib qoladigan noyob taqinchoqlarni yaratib kelmoqda.
              Biz uchun zargarlik — bu shunchaki bezak emas, balki hayotdagi eng
              qadrli xotiralarni oltin va olmosga muhrlash san’atidir.
            </p>

            <blockquote className="about-quote">
              <p>
                “Haqiqiy hashamat shovqin qilmaydi — u sof nur va mukammal shakl
                orqali o‘zini namoyon etadi.”
              </p>
              <span>— AURELIA Bosh Zargarlik Ustaxonasi</span>
            </blockquote>

            <div className="about-metrics">
              <div className="metric-tile">
                <strong>18+</strong>
                <span>Yillik Tajriba</span>
              </div>
              <div className="metric-tile">
                <strong>24</strong>
                <span>Mohir Zargarlar</span>
              </div>
              <div className="metric-tile">
                <strong>100%</strong>
                <span>Rasmiy Proba</span>
              </div>
            </div>
          </div>

          <div className="about-visual-wrap">
            <div className="about-img-main">
              <img
                src="https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?auto=format&fit=crop&w=900&q=80"
                alt="Aurelia Zargarlik Ustaxonasi"
              />
            </div>
            <div className="about-img-side-col">
              <div className="about-img-small">
                <img
                  src="https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?auto=format&fit=crop&w=700&q=80"
                  alt="Sof Oltin va Olmos"
                />
              </div>
              <div className="about-stamp">
                <strong>EST. 2008</strong>
                <span>Tashkent • Milan</span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. INTERACTIVE METALS & PURITY GUIDE */}
        <section className="about-section">
          <div className="about-sec-head">
            <span className="about-kicker">Material Standartlari</span>
            <h2>Oltin Probalari va Toshlar Sifati</h2>
            <p>
              AURELIA taqinchoqlarida qo‘llaniladigan qimmatbaho metallar va
              olmoslar haqida batafsil ma’lumot olish uchun quyidagi turlardan
              birini tanlang.
            </p>
          </div>

          <div className="metals-shell">
            <div className="metal-tabs">
              {METALS_GUIDE.map((metal) => (
                <button
                  key={metal.id}
                  type="button"
                  className={`metal-tab ${
                    selectedMetal === metal.id ? "active" : ""
                  }`}
                  onClick={() => setSelectedMetal(metal.id)}
                >
                  {metal.label}
                </button>
              ))}
            </div>

            <div className="metal-detail" key={currentMetal.id}>
              <div>
                <h3>{currentMetal.label}</h3>
                <p>{currentMetal.desc}</p>
              </div>

              <div className="metal-specs">
                <div className="metal-spec-row">
                  <span>Tarkib / Aniqlik</span>
                  <strong>{currentMetal.purity}</strong>
                </div>
                <div className="metal-spec-row">
                  <span>Tashqi Ko‘rinish</span>
                  <strong>{currentMetal.color}</strong>
                </div>
                <div className="metal-spec-row">
                  <span>Tavsiya Etiladi</span>
                  <strong>{currentMetal.bestFor}</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. CRAFTSMANSHIP STEPS */}
        <section className="about-section">
          <div className="about-sec-head">
            <span className="about-kicker">Yaratilish Jarayoni</span>
            <h2>Eskizdan Tayyor Durdonagacha</h2>
            <p>
              Har bir zargarlik buyumi mijoz qo‘liga yetib borguniga qadar to‘rt
              bosqichli qat’iy sifat va mahorat nazoratidan o‘tadi.
            </p>
          </div>

          <div className="craft-grid">
            {CRAFT_STEPS.map((step) => (
              <article className="craft-card" key={step.num}>
                <div className="craft-num">{step.num}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 4. HERITAGE TIMELINE */}
        <section className="about-section">
          <div className="about-sec-head">
            <span className="about-kicker">Brend Tarixi</span>
            <h2>Rivojlanish Bosqichlarimiz</h2>
          </div>

          <div className="timeline-grid">
            {MILESTONES.map((item) => (
              <div className="timeline-item" key={item.year}>
                <span className="timeline-year">{item.year}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. CTA */}
        <section className="about-cta">
          <div>
            <span className="about-kicker" style={{ marginBottom: "6px" }}>
              Showroom Tashrifi
            </span>
            <h2>Ustaxonamizga Tashrif Buyuring</h2>
            <p>
              Kolleksiyalarimizni jonli ko‘rish va bosh zargarimiz bilan
              maslahatlashish uchun qulay vaqtni band qiling.
            </p>
          </div>
          <div className="about-cta-btns">
            <Link to="/catalog" className="btn-about-gold">
              Katalogni Ochish
            </Link>
            <Link to="/contact" className="btn-about-outline">
              Bog‘lanish →
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}