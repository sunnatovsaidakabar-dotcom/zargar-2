import React, { useState, useMemo, useRef } from "react";
import { Link } from "react-router-dom";

const CATEGORIES = [
  "Uzuklar",
  "Marjonlar",
  "Sirg'alar",
  "Bilaguzuklar",
  "Soatlar",
  "To'plamlar"
];

const QUICK_IMAGES = [
  {
    label: "Olmos Uzuk",
    url: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80"
  },
  {
    label: "Oltin Marjon",
    url: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80"
  },
  {
    label: "Sirg'alar",
    url: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80"
  },
  {
    label: "Oltin Soat",
    url: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=800&q=80"
  }
];

const EMPTY_FORM = {
  name: "",
  price: "",
  category: "Uzuklar",
  image: "",
  description: ""
};

export default function Admin({
  products = [],
  onAdd,
  onUpdate,
  onDelete,
  onLogout
}) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCat, setFilterCat] = useState("Barchasi");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [toast, setToast] = useState(null);
  const [formError, setFormError] = useState("");

  const formSectionRef = useRef(null);
  const fileInputRef = useRef(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type, key: Date.now() });
    setTimeout(() => {
      setToast((prev) => (prev && prev.message === message ? null : prev));
    }, 3200);
  };

  // STATISTIKA HISOBLASH
  const stats = useMemo(() => {
    const count = products.length;
    const totalValue = products.reduce(
      (sum, item) => sum + (Number(item.price) || 0),
      0
    );
    const avgPrice = count > 0 ? Math.round(totalValue / count) : 0;
    const maxPrice =
      count > 0 ? Math.max(...products.map((p) => Number(p.price) || 0)) : 0;
    return { count, totalValue, avgPrice, maxPrice };
  }, [products]);

  // FILTRLANGAN RO'YXAT
  const filteredList = useMemo(() => {
    return products.filter((item) => {
      const catMatch =
        filterCat === "Barchasi" || item.category === filterCat;
      const q = searchTerm.trim().toLowerCase();
      const textMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        (item.description && item.description.toLowerCase().includes(q));
      return catMatch && textMatch;
    });
  }, [products, searchTerm, filterCat]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (formError) setFormError("");
  };

  // KOMPYUTERDAN RASM YUKLASH (Base64 -> localStorage)
  const handleFileUpload = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setFormError("Iltimos, faqat rasm faylini tanlang (JPG, PNG, WEBP).");
      return;
    }

    if (file.size > 1.5 * 1024 * 1024) {
      setFormError(
        "Rasm hajmi 1.5 MB dan oshmasligi kerak (localStorage cheklovi)."
      );
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setForm((prev) => ({ ...prev, image: reader.result }));
      setFormError("");
      showToast("Rasm muvaffaqiyatli yuklandi!", "info");
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim()) {
      setFormError("Mahsulot nomini kiriting.");
      return;
    }
    if (!form.price || Number(form.price) <= 0) {
      setFormError("Mahsulot narxini to'g'ri kiriting.");
      return;
    }
    if (!form.image.trim()) {
      setFormError("Mahsulot rasmi havolasini kiriting yoki fayl yuklang.");
      return;
    }
    if (!form.description.trim()) {
      setFormError("Mahsulot haqida qisqacha izoh yozing.");
      return;
    }

    if (editingId !== null) {
      onUpdate({
        id: editingId,
        name: form.name.trim(),
        price: Number(form.price),
        category: form.category,
        image: form.image.trim(),
        description: form.description.trim()
      });
      showToast("Mahsulot ma'lumotlari yangilandi!", "success");
      setEditingId(null);
    } else {
      onAdd({
        name: form.name.trim(),
        price: Number(form.price),
        category: form.category,
        image: form.image.trim(),
        description: form.description.trim()
      });
      showToast("Yangi taqinchoq katalogga qo'shildi!", "success");
    }

    setForm(EMPTY_FORM);
    setFormError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleEditStart = (item) => {
    setEditingId(item.id);
    setForm({
      name: item.name || "",
      price: String(item.price || ""),
      category: item.category || "Uzuklar",
      image: item.image || "",
      description: item.description || ""
    });
    setFormError("");
    if (formSectionRef.current) {
      formSectionRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
    showToast(`"${item.name}" tahrirlanmoqda`, "info");
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    onDelete(deleteTarget.id);
    if (editingId === deleteTarget.id) {
      handleCancelEdit();
    }
    showToast(`"${deleteTarget.name}" o'chirildi`, "danger");
    setDeleteTarget(null);
  };

  const previewImage =
    form.image.trim() ||
    "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80";

  return (
    <>
      <style>{`
        @keyframes toastSlideIn {
          from {
            opacity: 0;
            transform: translateX(40px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }

        @keyframes pulseGlow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(212, 175, 55, 0.25); }
          50% { box-shadow: 0 0 26px 2px rgba(212, 175, 55, 0.2); }
        }

        .admin-page {
          max-width: 1320px;
          margin: 0 auto;
          padding: 36px 28px 60px;
        }

        /* TOP HEADER BAR */
        .admin-topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
          padding: 28px 32px;
          border-radius: 26px;
          background:
            radial-gradient(circle at top right, rgba(212, 175, 55, 0.16), transparent 55%),
            linear-gradient(155deg, #16161e 0%, #0d0d12 100%);
          border: 1px solid rgba(212, 175, 55, 0.3);
          margin-bottom: 28px;
          box-shadow: 0 22px 50px rgba(0, 0, 0, 0.55);
          animation: fadeUp 0.6s ease forwards;
        }

        .admin-identity {
          display: flex;
          align-items: center;
          gap: 18px;
        }

        .admin-avatar {
          width: 56px;
          height: 56px;
          border-radius: 18px;
          background: linear-gradient(135deg, #d4af37, #f5e6b3);
          color: #09090b;
          font-family: 'Cormorant Garamond', serif;
          font-size: 26px;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 10px 24px rgba(212, 175, 55, 0.32);
          flex-shrink: 0;
        }

        .admin-role-tag {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: var(--gold-primary);
          margin-bottom: 4px;
        }

        .live-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #4ade80;
          box-shadow: 0 0 10px #4ade80;
        }

        .admin-heading {
          font-size: clamp(26px, 3vw, 36px);
          line-height: 1.1;
          color: var(--text-main);
        }

        .admin-top-actions {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .admin-view-site {
          padding: 11px 20px;
          border-radius: 12px;
          border: 1px solid rgba(212, 175, 55, 0.4);
          background: rgba(212, 175, 55, 0.08);
          color: var(--gold-light);
          text-decoration: none;
          font-size: 13px;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .admin-view-site:hover {
          background: var(--gold-primary);
          color: #09090b;
        }

        .admin-logout-btn {
          padding: 11px 20px;
          border-radius: 12px;
          border: 1px solid rgba(239, 68, 68, 0.4);
          background: rgba(239, 68, 68, 0.1);
          color: #fca5a5;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .admin-logout-btn:hover {
          background: #ef4444;
          color: #ffffff;
        }

        /* KPI STATS GRID */
        .kpi-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
          margin-bottom: 34px;
          animation: fadeUp 0.75s ease forwards;
        }

        .kpi-card {
          position: relative;
          padding: 22px 24px;
          border-radius: 20px;
          background: linear-gradient(155deg, #16161d, #0f0f14);
          border: 1px solid rgba(255, 255, 255, 0.08);
          overflow: hidden;
          transition: all 0.35s ease;
        }

        .kpi-card:hover {
          border-color: rgba(212, 175, 55, 0.45);
          transform: translateY(-4px);
          box-shadow: 0 18px 36px rgba(0, 0, 0, 0.5);
        }

        .kpi-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 12px;
        }

        .kpi-label {
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 1px;
          text-transform: uppercase;
          color: var(--text-muted);
        }

        .kpi-icon {
          width: 34px;
          height: 34px;
          border-radius: 10px;
          background: rgba(212, 175, 55, 0.12);
          border: 1px solid rgba(212, 175, 55, 0.28);
          color: var(--gold-light);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 15px;
        }

        .kpi-value {
          font-family: 'Cormorant Garamond', serif;
          font-size: 34px;
          font-weight: 700;
          color: var(--gold-light);
          line-height: 1.1;
          margin-bottom: 4px;
        }

        .kpi-sub {
          font-size: 12px;
          color: #64748b;
        }

        /* STUDIO WORKSPACE: FORM + LIVE PREVIEW */
        .studio-grid {
          display: grid;
          grid-template-columns: 1.35fr 0.65fr;
          gap: 26px;
          margin-bottom: 44px;
          align-items: start;
          scroll-margin-top: 96px;
        }

        .studio-form-card {
          position: relative;
          padding: 32px;
          border-radius: 26px;
          background: linear-gradient(160deg, #17171f 0%, #0e0e13 100%);
          border: 1px solid rgba(212, 175, 55, 0.28);
          box-shadow: 0 24px 55px rgba(0, 0, 0, 0.55);
          transition: border-color 0.35s ease;
        }

        .studio-form-card.editing-mode {
          border-color: rgba(56, 189, 248, 0.6);
          box-shadow: 0 24px 55px rgba(0, 0, 0, 0.55), 0 0 30px rgba(56, 189, 248, 0.12);
        }

        .studio-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          margin-bottom: 24px;
          padding-bottom: 18px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }

        .studio-head h2 {
          font-size: 28px;
          color: var(--text-main);
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .mode-pill {
          padding: 5px 12px;
          border-radius: 999px;
          font-size: 11px;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .mode-pill.add {
          background: rgba(212, 175, 55, 0.16);
          color: var(--gold-light);
          border: 1px solid rgba(212, 175, 55, 0.4);
        }

        .mode-pill.edit {
          background: rgba(56, 189, 248, 0.16);
          color: #7dd3fc;
          border: 1px solid rgba(56, 189, 248, 0.45);
        }

        .cancel-edit-btn {
          padding: 7px 14px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.18);
          background: rgba(255, 255, 255, 0.04);
          color: var(--text-muted);
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .cancel-edit-btn:hover {
          border-color: #ef4444;
          color: #fca5a5;
        }

        .admin-form {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .admin-row-2 {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 16px;
        }

        .admin-row-2-eq {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .a-field {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .a-label {
          font-size: 11.5px;
          font-weight: 600;
          letter-spacing: 1.3px;
          text-transform: uppercase;
          color: var(--gold-light);
        }

        .a-input,
        .a-select,
        .a-textarea {
          width: 100%;
          padding: 13px 15px;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: rgba(255, 255, 255, 0.04);
          color: var(--text-main);
          font-size: 14px;
          font-family: inherit;
          outline: none;
          transition: all 0.3s ease;
        }

        .a-select {
          background: #14141b;
          cursor: pointer;
        }

        .a-textarea {
          min-height: 98px;
          resize: vertical;
        }

        .a-input:focus,
        .a-select:focus,
        .a-textarea:focus {
          border-color: var(--gold-primary);
          background: rgba(212, 175, 55, 0.06);
          box-shadow: 0 0 0 4px rgba(212, 175, 55, 0.1);
        }

        .image-tools-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          flex-wrap: wrap;
          margin-top: 4px;
        }

        .quick-img-chips {
          display: flex;
          gap: 6px;
          flex-wrap: wrap;
        }

        .quick-img-btn {
          padding: 5px 10px;
          border-radius: 8px;
          border: 1px solid rgba(212, 175, 55, 0.25);
          background: rgba(212, 175, 55, 0.07);
          color: var(--gold-light);
          font-size: 11.5px;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .quick-img-btn:hover {
          background: var(--gold-primary);
          color: #09090b;
        }

        .upload-file-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 13px;
          border-radius: 8px;
          border: 1px dashed rgba(212, 175, 55, 0.5);
          background: rgba(255, 255, 255, 0.03);
          color: var(--text-main);
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .upload-file-btn:hover {
          border-color: var(--gold-primary);
          color: var(--gold-light);
          background: rgba(212, 175, 55, 0.1);
        }

        .form-error-box {
          padding: 11px 15px;
          border-radius: 12px;
          background: rgba(239, 68, 68, 0.12);
          border: 1px solid rgba(239, 68, 68, 0.4);
          color: #fca5a5;
          font-size: 13px;
        }

        .admin-submit-row {
          display: flex;
          gap: 12px;
          margin-top: 4px;
        }

        .btn-save-product {
          flex: 1;
          padding: 14px 24px;
          border: none;
          border-radius: 14px;
          background: linear-gradient(135deg, #c9a227, #f5e6b3, #d4af37);
          background-size: 200% auto;
          color: #09090b;
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 0.7px;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.35s ease;
          box-shadow: 0 10px 28px rgba(212, 175, 55, 0.28);
        }

        .btn-save-product.update {
          background: linear-gradient(135deg, #0284c7, #7dd3fc, #38bdf8);
          box-shadow: 0 10px 28px rgba(56, 189, 248, 0.28);
        }

        .btn-save-product:hover {
          background-position: right center;
          transform: translateY(-2px);
        }

        /* LIVE PREVIEW CARD */
        .preview-panel {
          padding: 24px;
          border-radius: 26px;
          background: linear-gradient(160deg, #15151c 0%, #0d0d11 100%);
          border: 1px solid rgba(212, 175, 55, 0.24);
          animation: pulseGlow 5s ease-in-out infinite;
        }

        .preview-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
        }

        .preview-header span {
          font-size: 11.5px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: var(--gold-primary);
        }

        .preview-live-chip {
          padding: 3px 10px;
          border-radius: 999px;
          background: rgba(74, 222, 128, 0.14);
          border: 1px solid rgba(74, 222, 128, 0.35);
          color: #86efac;
          font-size: 10.5px;
          font-weight: 700;
        }

        .live-card {
          border-radius: 20px;
          overflow: hidden;
          background: #101015;
          border: 1px solid rgba(212, 175, 55, 0.3);
          box-shadow: 0 18px 36px rgba(0, 0, 0, 0.55);
        }

        .live-card-media {
          position: relative;
          aspect-ratio: 4 / 3;
          background: #09090c;
          overflow: hidden;
        }

        .live-card-media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .live-card-cat {
          position: absolute;
          top: 12px;
          left: 12px;
          padding: 4px 11px;
          border-radius: 999px;
          background: rgba(9, 9, 11, 0.8);
          border: 1px solid rgba(212, 175, 55, 0.35);
          color: var(--gold-light);
          font-size: 11px;
          font-weight: 600;
        }

        .live-card-body {
          padding: 18px;
        }

        .live-card-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 23px;
          color: var(--text-main);
          margin-bottom: 6px;
          line-height: 1.2;
        }

        .live-card-desc {
          font-size: 13px;
          color: var(--text-muted);
          line-height: 1.6;
          margin-bottom: 16px;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
          min-height: 42px;
        }

        .live-card-foot {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 12px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
        }

        .live-card-price {
          font-size: 20px;
          font-weight: 700;
          color: var(--gold-light);
        }

        .live-card-tag {
          font-size: 11.5px;
          color: var(--gold-primary);
          font-weight: 600;
        }

        /* INVENTORY SECTION */
        .inventory-card {
          border-radius: 26px;
          background: linear-gradient(160deg, #16161e 0%, #0d0d12 100%);
          border: 1px solid rgba(212, 175, 55, 0.24);
          padding: 28px;
          box-shadow: 0 24px 55px rgba(0, 0, 0, 0.55);
        }

        .inv-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
          flex-wrap: wrap;
          margin-bottom: 24px;
        }

        .inv-header h2 {
          font-size: 30px;
          color: var(--text-main);
        }

        .inv-filters {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .inv-search {
          width: 260px;
          padding: 10px 14px;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: rgba(255, 255, 255, 0.04);
          color: var(--text-main);
          font-size: 13.5px;
          font-family: inherit;
          outline: none;
        }

        .inv-search:focus {
          border-color: var(--gold-primary);
        }

        .inv-select {
          padding: 10px 14px;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: #131319;
          color: var(--text-main);
          font-size: 13.5px;
          font-family: inherit;
          outline: none;
          cursor: pointer;
        }

        /* PRODUCT MANAGEMENT LIST */
        .inv-list {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .inv-row {
          display: grid;
          grid-template-columns: 78px 1.6fr 0.7fr 0.8fr 180px;
          gap: 18px;
          align-items: center;
          padding: 14px 18px;
          border-radius: 18px;
          background: rgba(255, 255, 255, 0.025);
          border: 1px solid rgba(255, 255, 255, 0.07);
          transition: all 0.3s ease;
        }

        .inv-row:hover {
          border-color: rgba(212, 175, 55, 0.4);
          background: rgba(212, 175, 55, 0.05);
          transform: translateX(4px);
        }

        .inv-row.active-edit {
          border-color: rgba(56, 189, 248, 0.65);
          background: rgba(56, 189, 248, 0.08);
        }

        .inv-thumb {
          width: 72px;
          height: 72px;
          border-radius: 14px;
          object-fit: cover;
          border: 1px solid rgba(212, 175, 55, 0.28);
          background: #0a0a0d;
        }

        .inv-info h3 {
          font-size: 21px;
          color: var(--text-main);
          line-height: 1.2;
          margin-bottom: 4px;
        }

        .inv-info p {
          font-size: 13px;
          color: var(--text-muted);
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .inv-cat-tag {
          display: inline-block;
          padding: 5px 12px;
          border-radius: 999px;
          background: rgba(212, 175, 55, 0.12);
          border: 1px solid rgba(212, 175, 55, 0.3);
          color: var(--gold-light);
          font-size: 12px;
          font-weight: 600;
          text-align: center;
        }

        .inv-price {
          font-size: 19px;
          font-weight: 700;
          color: var(--gold-light);
        }

        .inv-actions {
          display: flex;
          justify-content: flex-end;
          gap: 8px;
        }

        .btn-row-edit {
          padding: 9px 14px;
          border-radius: 10px;
          border: 1px solid rgba(56, 189, 248, 0.4);
          background: rgba(56, 189, 248, 0.1);
          color: #7dd3fc;
          font-size: 12.5px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .btn-row-edit:hover {
          background: #0ea5e9;
          color: #ffffff;
        }

        .btn-row-del {
          padding: 9px 14px;
          border-radius: 10px;
          border: 1px solid rgba(239, 68, 68, 0.4);
          background: rgba(239, 68, 68, 0.1);
          color: #fca5a5;
          font-size: 12.5px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .btn-row-del:hover {
          background: #ef4444;
          color: #ffffff;
        }

        .inv-empty {
          text-align: center;
          padding: 52px 20px;
          color: var(--text-muted);
          border-radius: 18px;
          border: 1px dashed rgba(212, 175, 55, 0.25);
        }

        /* DELETE CONFIRM MODAL */
        .del-backdrop {
          position: fixed;
          inset: 0;
          z-index: 2500;
          background: rgba(5, 5, 8, 0.8);
          backdrop-filter: blur(12px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .del-modal {
          width: 100%;
          max-width: 420px;
          padding: 32px 28px;
          border-radius: 24px;
          background: linear-gradient(160deg, #191922, #0e0e13);
          border: 1px solid rgba(239, 68, 68, 0.45);
          text-align: center;
          box-shadow: 0 28px 70px rgba(0, 0, 0, 0.8);
          animation: scaleIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .del-icon {
          width: 56px;
          height: 56px;
          margin: 0 auto 16px;
          border-radius: 50%;
          background: rgba(239, 68, 68, 0.14);
          border: 1px solid rgba(239, 68, 68, 0.45);
          color: #fca5a5;
          font-size: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .del-modal h3 {
          font-size: 28px;
          color: var(--text-main);
          margin-bottom: 8px;
        }

        .del-modal p {
          font-size: 14px;
          color: var(--text-muted);
          margin-bottom: 24px;
          line-height: 1.65;
        }

        .del-modal p strong {
          color: var(--gold-light);
        }

        .del-btn-group {
          display: flex;
          gap: 12px;
        }

        .del-cancel {
          flex: 1;
          padding: 12px;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          background: rgba(255, 255, 255, 0.05);
          color: var(--text-main);
          font-weight: 600;
          cursor: pointer;
        }

        .del-confirm {
          flex: 1;
          padding: 12px;
          border-radius: 12px;
          border: none;
          background: #ef4444;
          color: #ffffff;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 8px 22px rgba(239, 68, 68, 0.35);
        }

        /* TOAST NOTIFICATION */
        .admin-toast {
          position: fixed;
          right: 26px;
          bottom: 26px;
          z-index: 3000;
          padding: 14px 22px;
          border-radius: 14px;
          backdrop-filter: blur(16px);
          font-size: 13.5px;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 10px;
          box-shadow: 0 18px 40px rgba(0, 0, 0, 0.65);
          animation: toastSlideIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .admin-toast.success {
          background: rgba(15, 28, 22, 0.94);
          border: 1px solid rgba(74, 222, 128, 0.5);
          color: #86efac;
        }

        .admin-toast.info {
          background: rgba(16, 24, 38, 0.94);
          border: 1px solid rgba(56, 189, 248, 0.5);
          color: #7dd3fc;
        }

        .admin-toast.danger {
          background: rgba(34, 15, 18, 0.94);
          border: 1px solid rgba(248, 113, 113, 0.5);
          color: #fca5a5;
        }

        @media (max-width: 1120px) {
          .kpi-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .studio-grid {
            grid-template-columns: 1fr;
          }
          .inv-row {
            grid-template-columns: 72px 1fr auto;
          }
          .inv-cat-tag,
          .inv-price {
            grid-column: 2;
          }
          .inv-actions {
            grid-column: 3;
            grid-row: 1 / span 3;
            flex-direction: column;
          }
        }

        @media (max-width: 640px) {
          .kpi-grid,
          .admin-row-2,
          .admin-row-2-eq {
            grid-template-columns: 1fr;
          }
          .studio-form-card,
          .inventory-card,
          .admin-topbar {
            padding: 22px 18px;
          }
          .inv-search {
            width: 100%;
          }
          .inv-row {
            grid-template-columns: 1fr;
            text-align: left;
          }
          .inv-cat-tag,
          .inv-price,
          .inv-actions {
            grid-column: auto;
            grid-row: auto;
            flex-direction: row;
            justify-content: flex-start;
          }
        }
      `}</style>

      <div className="admin-page">
        {/* 1. EXECUTIVE TOPBAR */}
        <header className="admin-topbar">
          <div className="admin-identity">
            <div className="admin-avatar">S</div>
            <div>
              <div className="admin-role-tag">
                <span className="live-dot" />
                Xush kelibsiz, Said • Bosh Administrator
              </div>
              <h1 className="admin-heading">
                AURELIA <span className="gold-gradient-text">Boshqaruv Paneli</span>
              </h1>
            </div>
          </div>

          <div className="admin-top-actions">
            <Link to="/catalog" className="admin-view-site">
              ✦ Katalogni Ko‘rish
            </Link>
            <button
              type="button"
              onClick={onLogout}
              className="admin-logout-btn"
            >
              ⏻ Chiqish
            </button>
          </div>
        </header>

        {/* 2. KPI STATISTICS */}
        <section className="kpi-grid">
          <div className="kpi-card">
            <div className="kpi-top">
              <span className="kpi-label">Jami Mahsulotlar</span>
              <span className="kpi-icon">◈</span>
            </div>
            <div className="kpi-value">{stats.count} ta</div>
            <div className="kpi-sub">LocalStorage bilan sinxron</div>
          </div>

          <div className="kpi-card">
            <div className="kpi-top">
              <span className="kpi-label">Umumiy Katalog Qiymati</span>
              <span className="kpi-icon">✦</span>
            </div>
            <div className="kpi-value">
              ${stats.totalValue.toLocaleString()}
            </div>
            <div className="kpi-sub">Barcha faol taqinchoqlar</div>
          </div>

          <div className="kpi-card">
            <div className="kpi-top">
              <span className="kpi-label">O‘rtacha Narx</span>
              <span className="kpi-icon">❖</span>
            </div>
            <div className="kpi-value">
              ${stats.avgPrice.toLocaleString()}
            </div>
            <div className="kpi-sub">Har bir buyum bo‘yicha</div>
          </div>

          <div className="kpi-card">
            <div className="kpi-top">
              <span className="kpi-label">Eng Qimmat Buyum</span>
              <span className="kpi-icon">♛</span>
            </div>
            <div className="kpi-value">
              ${stats.maxPrice.toLocaleString()}
            </div>
            <div className="kpi-sub">Flagman VIP segmenti</div>
          </div>
        </section>

        {/* 3. FORM STUDIO + LIVE CARD PREVIEW */}
        <section className="studio-grid" ref={formSectionRef}>
          <div
            className={`studio-form-card ${
              editingId !== null ? "editing-mode" : ""
            }`}
          >
            <div className="studio-head">
              <h2>
                {editingId !== null ? "Mahsulotni Tahrirlash" : "Yangi Mahsulot Qo‘shish"}
                <span
                  className={`mode-pill ${editingId !== null ? "edit" : "add"}`}
                >
                  {editingId !== null ? "Tahrirlash" : "Yangi"}
                </span>
              </h2>

              {editingId !== null && (
                <button
                  type="button"
                  className="cancel-edit-btn"
                  onClick={handleCancelEdit}
                >
                  ✕ Bekor qilish
                </button>
              )}
            </div>

            <form className="admin-form" onSubmit={handleSubmit}>
              <div className="admin-row-2">
                <div className="a-field">
                  <label className="a-label" htmlFor="p-name">
                    Mahsulot Nomi *
                  </label>
                  <input
                    id="p-name"
                    name="name"
                    type="text"
                    className="a-input"
                    placeholder="Masalan: Aurelia Imperial Diamond Uzuk"
                    value={form.name}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="a-field">
                  <label className="a-label" htmlFor="p-price">
                    Narxi (USD $) *
                  </label>
                  <input
                    id="p-price"
                    name="price"
                    type="number"
                    min="1"
                    step="any"
                    className="a-input"
                    placeholder="1450"
                    value={form.price}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="admin-row-2-eq">
                <div className="a-field">
                  <label className="a-label" htmlFor="p-category">
                    Kategoriya
                  </label>
                  <select
                    id="p-category"
                    name="category"
                    className="a-select"
                    value={form.category}
                    onChange={handleInputChange}
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="a-field">
                  <label className="a-label" htmlFor="p-image">
                    Mahsulot Rasmi (URL yoki Fayl) *
                  </label>
                  <input
                    id="p-image"
                    name="image"
                    type="text"
                    className="a-input"
                    placeholder="https://images.unsplash.com/..."
                    value={form.image}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="image-tools-row">
                <div className="quick-img-chips">
                  {QUICK_IMAGES.map((sample) => (
                    <button
                      key={sample.label}
                      type="button"
                      className="quick-img-btn"
                      onClick={() =>
                        setForm((prev) => ({ ...prev, image: sample.url }))
                      }
                    >
                      + {sample.label}
                    </button>
                  ))}
                </div>

                <label className="upload-file-btn">
                  ↑ Kompyuterdan rasm yuklash
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    style={{ display: "none" }}
                    onChange={handleFileUpload}
                  />
                </label>
              </div>

              <div className="a-field">
                <label className="a-label" htmlFor="p-desc">
                  Mahsulot Izohi *
                </label>
                <textarea
                  id="p-desc"
                  name="description"
                  className="a-textarea"
                  placeholder="Proba, karat, tosh turi va dizayn xususiyatlari haqida yozing..."
                  value={form.description}
                  onChange={handleInputChange}
                />
              </div>

              {formError && <div className="form-error-box">⚠ {formError}</div>}

              <div className="admin-submit-row">
                <button
                  type="submit"
                  className={`btn-save-product ${
                    editingId !== null ? "update" : ""
                  }`}
                >
                  {editingId !== null
                    ? "✓ O'zgarishlarni Saqlash"
                    : "✦ Katalogga Qo'shish"}
                </button>
              </div>
            </form>
          </div>

          {/* LIVE CARD PREVIEW */}
          <aside className="preview-panel">
            <div className="preview-header">
              <span>Jonli Ko‘rinish</span>
              <span className="preview-live-chip">● LIVE</span>
            </div>

            <div className="live-card">
              <div className="live-card-media">
                <img
                  src={previewImage}
                  alt="Preview"
                  onError={(e) => {
                    e.target.src =
                      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80";
                  }}
                />
                <span className="live-card-cat">{form.category}</span>
              </div>

              <div className="live-card-body">
                <h3 className="live-card-title">
                  {form.name.trim() || "Taqinchoq nomi shu yerda ko‘rinadi"}
                </h3>
                <p className="live-card-desc">
                  {form.description.trim() ||
                    "Mahsulot haqida qisqa va ta’sirchan izoh yozganingizda u mijozlarga aynan shunday ko‘rinadi."}
                </p>
                <div className="live-card-foot">
                  <span className="live-card-price">
                    ${form.price ? Number(form.price).toLocaleString() : "0"}
                  </span>
                  <span className="live-card-tag">AURELIA VIP</span>
                </div>
              </div>
            </div>
          </aside>
        </section>

        {/* 4. INVENTORY MANAGEMENT LIST */}
        <section className="inventory-card">
          <div className="inv-header">
            <div>
              <h2>Barcha Mahsulotlar ({filteredList.length})</h2>
            </div>

            <div className="inv-filters">
              <input
                type="text"
                className="inv-search"
                placeholder="Mahsulot qidirish..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />

              <select
                className="inv-select"
                value={filterCat}
                onChange={(e) => setFilterCat(e.target.value)}
              >
                <option value="Barchasi">Barcha kategoriyalar</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filteredList.length > 0 ? (
            <div className="inv-list">
              {filteredList.map((item) => (
                <div
                  key={item.id}
                  className={`inv-row ${
                    editingId === item.id ? "active-edit" : ""
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="inv-thumb"
                    onError={(e) => {
                      e.target.src =
                        "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80";
                    }}
                  />

                  <div className="inv-info">
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                  </div>

                  <div>
                    <span className="inv-cat-tag">
                      {item.category || "Zargarlik"}
                    </span>
                  </div>

                  <div className="inv-price">
                    ${Number(item.price).toLocaleString()}
                  </div>

                  <div className="inv-actions">
                    <button
                      type="button"
                      className="btn-row-edit"
                      onClick={() => handleEditStart(item)}
                    >
                      ✎ Tahrirlash
                    </button>
                    <button
                      type="button"
                      className="btn-row-del"
                      onClick={() => setDeleteTarget(item)}
                    >
                      🗑 O‘chirish
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="inv-empty">
              Hozircha mos mahsulot topilmadi. Yuqoridagi forma orqali yangi
              taqinchoq qo‘shishingiz mumkin.
            </div>
          )}
        </section>
      </div>

      {/* DELETE CONFIRMATION MODAL */}
      {deleteTarget && (
        <div className="del-backdrop" onClick={() => setDeleteTarget(null)}>
          <div className="del-modal" onClick={(e) => e.stopPropagation()}>
            <div className="del-icon">🗑</div>
            <h3>Mahsulotni O‘chirish</h3>
            <p>
              Haqiqatan ham <strong>{deleteTarget.name}</strong> mahsulotini
              katalogdan butunlay o‘chirib tashlamoqchimisiz?
            </p>
            <div className="del-btn-group">
              <button
                type="button"
                className="del-cancel"
                onClick={() => setDeleteTarget(null)}
              >
                Bekor qilish
              </button>
              <button
                type="button"
                className="del-confirm"
                onClick={confirmDelete}
              >
                Ha, o‘chirilsin
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TOAST NOTIFICATION */}
      {toast && (
        <div key={toast.key} className={`admin-toast ${toast.type}`}>
          <span>
            {toast.type === "success"
              ? "✦"
              : toast.type === "danger"
              ? "✕"
              : "◈"}
          </span>
          <span>{toast.message}</span>
        </div>
      )}
    </>
  );
}