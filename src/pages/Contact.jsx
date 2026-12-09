import React, { useState } from "react";

const SERVICE_TYPES = [
  "Shaxsiy Dizayn Buyurtmasi",
  "Nikoh Uzugi Tanlash",
  "VIP Showroom Tashrifi",
  "Taqinchoq Ta'mirlash & Servis"
];

const FAQ_ITEMS = [
  {
    q: "Individual dizayn bo'yicha buyurtma qancha vaqtda tayyor bo'ladi?",
    a: "Murakkablik darajasiga qarab 3D eskiz tasdiqlanganidan so'ng o'rtacha 10–18 ish kuni ichida qo'l mehnati bilan tayyorlab topshiriladi."
  },
  {
    q: "Barcha olmos va oltin buyumlar rasmiy sertifikatga egami?",
    a: "Ha. Har bir mahsulot Davlat probalash palatasi muhri, firma pasporti va 0.30 karatdan yuqori olmoslar uchun xalqaro GIA sertifikati bilan taqdim etiladi."
  },
  {
    q: "Uzuk o'lchami to'g'ri kelmasa almashtirish yoki moslashtirish mumkinmi?",
    a: "Albatta. AURELIA mijozlari uchun xarid qilinganidan keyin birinchi o'lcham moslashtirish va yillik professional tozalash xizmati mutlaqo bepul."
  },
  {
    q: "Toshkent va viloyatlarga xavfsiz yetkazib berish bormi?",
    a: "Toshkent shahri bo'ylab maxsus VIP kuryer orqali 2 soat ichida bepul va sug'urtalangan holda yetkazib beramiz. Viloyatlarga esa maxsus xavfsiz pochta xizmati mavjud."
  }
];

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    service: SERVICE_TYPES[0],
    date: "",
    message: ""
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.phone.trim()) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setFormData({
        fullName: "",
        phone: "",
        service: SERVICE_TYPES[0],
        date: "",
        message: ""
      });
    }, 650);
  };

  const handleCopyAddress = () => {
    const address = "Toshkent sh., Amir Temur shoh ko'chasi, 108-uy, AURELIA Flagman Butigi";
    if (navigator.clipboard) {
      navigator.clipboard.writeText(address);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2600);
  };

  return (
    <>
      <style>{`
        @keyframes pulseBeacon {
          0% {
            transform: scale(0.95);
            box-shadow: 0 0 0 0 rgba(212, 175, 55, 0.65);
          }
          70% {
            transform: scale(1);
            box-shadow: 0 0 0 18px rgba(212, 175, 55, 0);
          }
          100% {
            transform: scale(0.95);
            box-shadow: 0 0 0 0 rgba(212, 175, 55, 0);
          }
        }

        @keyframes checkPop {
          0% { transform: scale(0.6); opacity: 0; }
          70% { transform: scale(1.08); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }

        .contact-page {
          max-width: 1280px;
          margin: 0 auto;
          padding: 46px 28px 40px;
        }

        /* HERO */
        .contact-hero {
          text-align: center;
          max-width: 740px;
          margin: 0 auto 56px;
          animation: fadeUp 0.7s ease forwards;
        }

        .contact-kicker {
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

        .contact-title {
          font-size: clamp(38px, 5vw, 60px);
          line-height: 1.06;
          color: var(--text-main);
          margin-bottom: 14px;
        }

        .contact-subtitle {
          font-size: 15.5px;
          color: var(--text-muted);
          line-height: 1.75;
        }

        /* MAIN GRID */
        .contact-grid {
          display: grid;
          grid-template-columns: 0.92fr 1.08fr;
          gap: 32px;
          margin-bottom: 84px;
          align-items: start;
        }

        /* LEFT INFO COLUMN */
        .info-stack {
          display: flex;
          flex-direction: column;
          gap: 18px;
          animation: fadeUp 0.85s ease forwards;
        }

        .info-card {
          padding: 24px 26px;
          border-radius: 22px;
          background: linear-gradient(155deg, #16161d 0%, #0e0e13 100%);
          border: 1px solid rgba(212, 175, 55, 0.2);
          display: flex;
          align-items: flex-start;
          gap: 18px;
          transition: all 0.35s ease;
        }

        .info-card:hover {
          border-color: rgba(212, 175, 55, 0.5);
          transform: translateY(-4px);
          box-shadow: 0 18px 36px rgba(0, 0, 0, 0.5);
        }

        .info-icon-box {
          width: 48px;
          height: 48px;
          border-radius: 14px;
          border: 1px solid rgba(212, 175, 55, 0.35);
          background: rgba(212, 175, 55, 0.1);
          color: var(--gold-light);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          flex-shrink: 0;
        }

        .info-body span {
          display: block;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: var(--gold-primary);
          margin-bottom: 4px;
        }

        .info-body h3 {
          font-size: 22px;
          color: var(--text-main);
          margin-bottom: 4px;
        }

        .info-body p {
          font-size: 13.5px;
          color: var(--text-muted);
          line-height: 1.6;
        }

        /* SHOWROOM LOCATION VISUAL CARD */
        .showroom-card {
          position: relative;
          border-radius: 24px;
          overflow: hidden;
          border: 1px solid rgba(212, 175, 55, 0.3);
          background:
            radial-gradient(circle at 70% 35%, rgba(212, 175, 55, 0.16), transparent 55%),
            linear-gradient(155deg, #15151b 0%, #0b0b0f 100%);
          padding: 28px;
        }

        .showroom-grid-bg {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(212, 175, 55, 0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(212, 175, 55, 0.06) 1px, transparent 1px);
          background-size: 32px 32px;
          pointer-events: none;
        }

        .showroom-inner {
          position: relative;
          z-index: 2;
        }

        .beacon-row {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 14px;
        }

        .beacon-dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: var(--gold-primary);
          animation: pulseBeacon 2.2s infinite;
        }

        .beacon-status {
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: var(--gold-light);
        }

        .showroom-card h3 {
          font-size: 26px;
          color: var(--text-main);
          margin-bottom: 8px;
        }

        .showroom-card p {
          font-size: 13.5px;
          color: var(--text-muted);
          margin-bottom: 20px;
          line-height: 1.65;
        }

        .copy-addr-btn {
          padding: 10px 18px;
          border-radius: 999px;
          border: 1px solid rgba(212, 175, 55, 0.45);
          background: rgba(212, 175, 55, 0.1);
          color: var(--gold-light);
          font-size: 12.5px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .copy-addr-btn:hover {
          background: var(--gold-primary);
          color: #09090b;
        }

        /* RIGHT FORM COLUMN */
        .form-card {
          position: relative;
          padding: 40px 36px;
          border-radius: 28px;
          background: linear-gradient(160deg, #17171f 0%, #0d0d12 100%);
          border: 1px solid rgba(212, 175, 55, 0.3);
          box-shadow: 0 28px 65px rgba(0, 0, 0, 0.6);
          animation: fadeUp 0.95s ease forwards;
          overflow: hidden;
        }

        .form-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 15%;
          right: 15%;
          height: 2px;
          background: linear-gradient(90deg, transparent, var(--gold-primary), transparent);
        }

        .form-head {
          margin-bottom: 28px;
        }

        .form-head h2 {
          font-size: 34px;
          color: var(--text-main);
          margin-bottom: 6px;
        }

        .form-head p {
          font-size: 14px;
          color: var(--text-muted);
        }

        .vip-form {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .form-row-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .field-group {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .field-label {
          font-size: 11.5px;
          font-weight: 600;
          letter-spacing: 1.4px;
          text-transform: uppercase;
          color: var(--gold-light);
        }

        .field-input,
        .field-textarea {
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

        .field-textarea {
          min-height: 115px;
          resize: vertical;
        }

        .field-input:focus,
        .field-textarea:focus {
          border-color: var(--gold-primary);
          background: rgba(212, 175, 55, 0.06);
          box-shadow: 0 0 0 4px rgba(212, 175, 55, 0.1);
        }

        .service-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
        }

        .service-chip {
          padding: 9px 14px;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.11);
          background: rgba(255, 255, 255, 0.03);
          color: var(--text-muted);
          font-size: 12.5px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .service-chip:hover {
          border-color: rgba(212, 175, 55, 0.5);
          color: var(--gold-light);
        }

        .service-chip.active {
          background: rgba(212, 175, 55, 0.18);
          border-color: var(--gold-primary);
          color: var(--gold-light);
          font-weight: 600;
        }

        .submit-vip-btn {
          margin-top: 6px;
          width: 100%;
          padding: 15px 24px;
          border: none;
          border-radius: 14px;
          background: linear-gradient(135deg, #c9a227, #f5e6b3, #d4af37);
          background-size: 200% auto;
          color: #09090b;
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 0.9px;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.35s ease;
          box-shadow: 0 10px 28px rgba(212, 175, 55, 0.28);
        }

        .submit-vip-btn:hover:not(:disabled) {
          background-position: right center;
          transform: translateY(-2px);
          box-shadow: 0 14px 34px rgba(212, 175, 55, 0.44);
        }

        .submit-vip-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        /* SUCCESS STATE */
        .success-panel {
          text-align: center;
          padding: 48px 18px;
          animation: checkPop 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .success-circle {
          width: 68px;
          height: 68px;
          margin: 0 auto 20px;
          border-radius: 50%;
          background: rgba(34, 197, 94, 0.14);
          border: 1.5px solid rgba(74, 222, 128, 0.55);
          color: #86efac;
          font-size: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 28px rgba(34, 197, 94, 0.2);
        }

        .success-panel h3 {
          font-size: 32px;
          color: var(--text-main);
          margin-bottom: 10px;
        }

        .success-panel p {
          color: var(--text-muted);
          font-size: 14.5px;
          max-width: 400px;
          margin: 0 auto 26px;
          line-height: 1.7;
        }

        .new-msg-btn {
          padding: 11px 24px;
          border-radius: 999px;
          border: 1px solid rgba(212, 175, 55, 0.5);
          background: rgba(212, 175, 55, 0.1);
          color: var(--gold-light);
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .new-msg-btn:hover {
          background: var(--gold-primary);
          color: #09090b;
        }

        /* FAQ SECTION */
        .faq-section {
          max-width: 900px;
          margin: 0 auto;
        }

        .faq-head {
          text-align: center;
          margin-bottom: 36px;
        }

        .faq-head h2 {
          font-size: clamp(30px, 4vw, 44px);
          color: var(--text-main);
          margin-bottom: 8px;
        }

        .faq-list {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .faq-item {
          border-radius: 18px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(20, 20, 26, 0.78);
          overflow: hidden;
          transition: border-color 0.3s ease;
        }

        .faq-item.open {
          border-color: rgba(212, 175, 55, 0.45);
          background: linear-gradient(155deg, rgba(212, 175, 55, 0.07), rgba(16, 16, 22, 0.92));
        }

        .faq-trigger {
          width: 100%;
          padding: 20px 24px;
          background: transparent;
          border: none;
          color: var(--text-main);
          text-align: left;
          font-family: inherit;
          font-size: 15.5px;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          cursor: pointer;
        }

        .faq-plus {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          border: 1px solid rgba(212, 175, 55, 0.35);
          color: var(--gold-light);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: transform 0.3s ease, background 0.3s ease;
        }

        .faq-item.open .faq-plus {
          transform: rotate(45deg);
          background: var(--gold-primary);
          color: #09090b;
        }

        .faq-answer {
          padding: 0 24px 20px;
          font-size: 14px;
          color: var(--text-muted);
          line-height: 1.75;
          animation: fadeUp 0.3s ease forwards;
        }

        @media (max-width: 960px) {
          .contact-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 600px) {
          .form-card {
            padding: 28px 20px;
          }
          .form-row-2 {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="contact-page">
        <header className="contact-hero">
          <span className="contact-kicker">
            <span>✦</span> VIP Konsyerj Xizmati <span>✦</span>
          </span>
          <h1 className="contact-title">
            Biz Bilan <span className="gold-gradient-text">Bog‘laning</span>
          </h1>
          <p className="contact-subtitle">
            Shaxsiy dizayn buyurtmasi, yopiq taqdimot yoki taqinchoq tanlash
            bo‘yicha maslahat kerakmi? AURELIA mutaxassislari sizga har kuni
            xizmat ko‘rsatishga tayyor.
          </p>
        </header>

        <section className="contact-grid">
          {/* LEFT INFO CARDS */}
          <div className="info-stack">
            <div className="info-card">
              <div className="info-icon-box">✆</div>
              <div className="info-body">
                <span>Telefon Raqam</span>
                <h3>+998 (71) 200-77-77</h3>
                <p>VIP buyurtmalar va tezkor maslahat uchun to‘g‘ridan-to‘g‘ri liniya.</p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon-box">✉</div>
              <div className="info-body">
                <span>Elektron Pochta</span>
                <h3>concierge@aurelia.uz</h3>
                <p>Hamkorlik va shaxsiy eskiz yuborish uchun rasmiy manzil.</p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon-box">◷</div>
              <div className="info-body">
                <span>Ish Vaqti</span>
                <h3>10:00 – 21:00</h3>
                <p>Dushanbadan yakshanbagacha dam olish kunlarisiz faoliyat yuritamiz.</p>
              </div>
            </div>

            <div className="showroom-card">
              <div className="showroom-grid-bg" />
              <div className="showroom-inner">
                <div className="beacon-row">
                  <span className="beacon-dot" />
                  <span className="beacon-status">Flagman Butik Ochiq</span>
                </div>
                <h3>Toshkent Markaziy Showroom</h3>
                <p>
                  Toshkent sh., Amir Temur shoh ko‘chasi, 108-uy. Qulay VIP
                  avtoturargoh va yopiq taqdimot xonasi mavjud.
                </p>
                <button
                  type="button"
                  className="copy-addr-btn"
                  onClick={handleCopyAddress}
                >
                  {copied ? "✓ Manzil nusxalandi!" : "◈ Manzilni nusxalash"}
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT INTERACTIVE FORM */}
          <div className="form-card">
            {submitted ? (
              <div className="success-panel">
                <div className="success-circle">✓</div>
                <h3>Murojaatingiz Qabul Qilindi</h3>
                <p>
                  Rahmat! AURELIA shaxsiy konsyerji 15 daqiqa ichida siz bilan
                  bog‘lanib, barcha tafsilotlarni aniqlashtiradi.
                </p>
                <button
                  type="button"
                  className="new-msg-btn"
                  onClick={() => setSubmitted(false)}
                >
                  Yangi murojaat yuborish
                </button>
              </div>
            ) : (
              <>
                <div className="form-head">
                  <h2>VIP Uchrashuv & Buyurtma</h2>
                  <p>
                    Ma’lumotlaringizni qoldiring — siz uchun qulay vaqtda
                    shaxsiy maslahat tashkil qilamiz.
                  </p>
                </div>

                <form className="vip-form" onSubmit={handleSubmit}>
                  <div className="form-row-2">
                    <div className="field-group">
                      <label className="field-label" htmlFor="fullName">
                        Ismingiz *
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        className="field-input"
                        placeholder="Masalan: Said Akbar"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="field-group">
                      <label className="field-label" htmlFor="phone">
                        Telefon Raqam *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        className="field-input"
                        placeholder="+998 90 123 45 67"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="field-group">
                    <span className="field-label">Xizmat Turi</span>
                    <div className="service-chips">
                      {SERVICE_TYPES.map((type) => (
                        <button
                          key={type}
                          type="button"
                          className={`service-chip ${
                            formData.service === type ? "active" : ""
                          }`}
                          onClick={() =>
                            setFormData((prev) => ({ ...prev, service: type }))
                          }
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="field-group">
                    <label className="field-label" htmlFor="date">
                      Qulay Sana (ixtiyoriy)
                    </label>
                    <input
                      id="date"
                      name="date"
                      type="date"
                      className="field-input"
                      value={formData.date}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="field-group">
                    <label className="field-label" htmlFor="message">
                      Izoh yoki Istaklaringiz
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      className="field-textarea"
                      placeholder="Qaysi taqinchoq yoki dizayn sizni qiziqtirayotganini yozing..."
                      value={formData.message}
                      onChange={handleChange}
                    />
                  </div>

                  <button
                    type="submit"
                    className="submit-vip-btn"
                    disabled={submitting}
                  >
                    {submitting ? "Yuborilmoqda..." : "So‘rovni Yuborish ✦"}
                  </button>
                </form>
              </>
            )}
          </div>
        </section>

        {/* FAQ ACCORDION */}
        <section className="faq-section">
          <div className="faq-head">
            <span className="contact-kicker">Ko‘p So‘raladigan Savollar</span>
            <h2>Mijozlar Uchun Muhim Ma’lumotlar</h2>
          </div>

          <div className="faq-list">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className={`faq-item ${isOpen ? "open" : ""}`}
                >
                  <button
                    type="button"
                    className="faq-trigger"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <span className="faq-plus">+</span>
                  </button>
                  {isOpen && <div className="faq-answer">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}