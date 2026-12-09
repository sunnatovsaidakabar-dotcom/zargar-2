import React, { useState, useMemo, useEffect, useRef } from "react";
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
  },
  {
    label: "Bilaguzuk",
    url: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80"
  }
];

const ORDER_STATUSES = [
  { id: "new", label: "Yangi", color: "#fbbf24", bg: "rgba(251, 191, 36, 0.14)" },
  { id: "processing", label: "Tayyorlanmoqda", color: "#38bdf8", bg: "rgba(56, 189, 248, 0.14)" },
  { id: "delivered", label: "Yetkazildi", color: "#4ade80", bg: "rgba(74, 222, 128, 0.14)" },
  { id: "cancelled", label: "Bekor qilindi", color: "#f87171", bg: "rgba(248, 113, 113, 0.14)" }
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
  onLogout,
  orders: propOrders,
  onUpdateOrderStatus,
  onDeleteOrder
}) {
  // Navigation & UI states
  const [activeTab, setActiveTab] = useState("dashboard"); // dashboard | products | orders | analytics
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [viewMode, setViewMode] = useState("table"); // table | grid

  // Filter & Sort
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCat, setFilterCat] = useState("Barchasi");
  const [sortBy, setSortBy] = useState("newest");

  // Slide-over Product Editor Drawer
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState("");
  const fileInputRef = useRef(null);

  // Modals & Toasts
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [toast, setToast] = useState(null);

  // Local Orders Fallback (App.jsx yangilanmaguncha ham mustaqil ishlayveradi)
  const [localOrders, setLocalOrders] = useState(() => {
    try {
      const saved = localStorage.getItem("aurelia_jewelry_orders");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (!propOrders) {
      localStorage.setItem("aurelia_jewelry_orders", JSON.stringify(localOrders));
    }
  }, [localOrders, propOrders]);

  const orders = propOrders || localOrders;

  const handleOrderStatus = (orderNumber, newStatus) => {
    if (onUpdateOrderStatus) {
      onUpdateOrderStatus(orderNumber, newStatus);
    } else {
      setLocalOrders((prev) =>
        prev.map((o) =>
          o.orderNumber === orderNumber ? { ...o, status: newStatus } : o
        )
      );
    }
    showToast(`#${orderNumber} buyurtma holati yangilandi`, "info");
  };

  const handleRemoveOrder = (orderNumber) => {
    if (onDeleteOrder) {
      onDeleteOrder(orderNumber);
    } else {
      setLocalOrders((prev) => prev.filter((o) => o.orderNumber !== orderNumber));
    }
    showToast(`#${orderNumber} buyurtma o‘chirildi`, "danger");
  };

  const showToast = (message, type = "success") => {
    setToast({ message, type, key: Date.now() });
    setTimeout(() => {
      setToast((prev) => (prev && prev.message === message ? null : prev));
    }, 3200);
  };

  useEffect(() => {
    const onEsc = (e) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        setDeleteTarget(null);
      }
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, []);

  // ANALYTICS & METRICS
  const analytics = useMemo(() => {
    const count = products.length;
    const catalogValue = products.reduce((s, p) => s + (Number(p.price) || 0), 0);
    const avgPrice = count > 0 ? Math.round(catalogValue / count) : 0;
    const maxProduct =
      count > 0
        ? products.reduce((a, b) => (Number(a.price) > Number(b.price) ? a : b))
        : null;

    const orderCount = orders.length;
    const newOrdersCount = orders.filter((o) => (o.status || "new") === "new").length;
    const revenue = orders
      .filter((o) => o.status !== "cancelled")
      .reduce((s, o) => s + (Number(o.total) || 0), 0);

    // Category breakdown
    const catMap = {};
    CATEGORIES.forEach((c) => {
      catMap[c] = { name: c, count: 0, value: 0 };
    });
    products.forEach((p) => {
      const cat = p.category || "Boshqa";
      if (!catMap[cat]) catMap[cat] = { name: cat, count: 0, value: 0 };
      catMap[cat].count += 1;
      catMap[cat].value += Number(p.price) || 0;
    });

    const categoriesBreakdown = Object.values(catMap).sort(
      (a, b) => b.value - a.value
    );
    const maxCatValue = Math.max(
      ...categoriesBreakdown.map((c) => c.value),
      1
    );

    return {
      count,
      catalogValue,
      avgPrice,
      maxProduct,
      orderCount,
      newOrdersCount,
      revenue,
      categoriesBreakdown,
      maxCatValue
    };
  }, [products, orders]);

  // FILTERED PRODUCTS
  const filteredProducts = useMemo(() => {
    let list = products.filter((item) => {
      const catOk = filterCat === "Barchasi" || item.category === filterCat;
      const q = searchTerm.trim().toLowerCase();
      const textOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        (item.description && item.description.toLowerCase().includes(q)) ||
        (item.category && item.category.toLowerCase().includes(q));
      return catOk && textOk;
    });

    if (sortBy === "price-desc") {
      list = [...list].sort((a, b) => Number(b.price) - Number(a.price));
    } else if (sortBy === "price-asc") {
      list = [...list].sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortBy === "name-asc") {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [products, searchTerm, filterCat, sortBy]);

  // EDITOR HANDLERS
  const openCreateDrawer = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormError("");
    setDrawerOpen(true);
  };

  const openEditDrawer = (item) => {
    setEditingId(item.id);
    setForm({
      name: item.name || "",
      price: String(item.price || ""),
      category: item.category || "Uzuklar",
      image: item.image || "",
      description: item.description || ""
    });
    setFormError("");
    setDrawerOpen(true);
  };

  const handleDuplicate = (item) => {
    onAdd({
      name: `${item.name} (Nusxa)`,
      price: Number(item.price),
      category: item.category || "Uzuklar",
      image: item.image,
      description: item.description
    });
    showToast(`"${item.name}" nusxalandi`, "success");
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (formError) setFormError("");
  };

  const handleFileUpload = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setFormError("Faqat rasm faylini tanlang (JPG, PNG, WEBP).");
      return;
    }
    if (file.size > 1.5 * 1024 * 1024) {
      setFormError("Rasm hajmi 1.5 MB dan oshmasligi kerak.");
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      setForm((prev) => ({ ...prev, image: reader.result }));
      setFormError("");
      showToast("Rasm muvaffaqiyatli yuklandi", "info");
    };
    reader.readAsDataURL(file);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return setFormError("Mahsulot nomini kiriting.");
    if (!form.price || Number(form.price) <= 0)
      return setFormError("Narxni 0 dan katta son bilan kiriting.");
    if (!form.image.trim())
      return setFormError("Rasm havolasini kiriting yoki fayl yuklang.");
    if (!form.description.trim())
      return setFormError("Mahsulot haqida izoh yozing.");

    const payload = {
      name: form.name.trim(),
      price: Number(form.price),
      category: form.category,
      image: form.image.trim(),
      description: form.description.trim()
    };

    if (editingId !== null) {
      onUpdate({ ...payload, id: editingId });
      showToast("Mahsulot muvaffaqiyatli yangilandi!", "success");
    } else {
      onAdd(payload);
      showToast("Yangi mahsulot katalogga qo‘shildi!", "success");
    }

    setDrawerOpen(false);
    setEditingId(null);
    setForm(EMPTY_FORM);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    onDelete(deleteTarget.id);
    showToast(`"${deleteTarget.name}" katalogdan o‘chirildi`, "danger");
    setDeleteTarget(null);
  };

  // EXPORT JSON BACKUP
  const handleExportJSON = () => {
    const dataStr = JSON.stringify(
      {
        brand: "AURELIA JEWELRY",
        exportedAt: new Date().toISOString(),
        products,
        orders
      },
      null,
      2
    );
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `aurelia-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Zaxira fayli (.json) yuklab olindi!", "success");
  };

  const previewImg =
    form.image.trim() ||
    "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80";

  const navTabs = [
    { id: "dashboard", icon: "◈", label: "Dashboard" },
    { id: "products", icon: "✦", label: "Mahsulotlar", badge: analytics.count },
    {
      id: "orders",
      icon: "❖",
      label: "Buyurtmalar",
      badge: analytics.newOrdersCount > 0 ? analytics.newOrdersCount : null,
      alert: analytics.newOrdersCount > 0
    },
    { id: "analytics", icon: "◎", label: "Tahlil & Zaxira" }
  ];

  // Storage usage estimation (approx 5MB localStorage limit)
  const storageKB = useMemo(() => {
    try {
      const pSize = (localStorage.getItem("aurelia_jewelry_products") || "").length;
      const oSize = (localStorage.getItem("aurelia_jewelry_orders") || "").length;
      return Math.max(1, Math.round((pSize + oSize) / 1024));
    } catch {
      return 1;
    }
  }, [products, orders]);

  return (
    <>
      <style>{`
        @keyframes proPanelFade {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes proDrawerSlide {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }

        @keyframes proToastIn {
          from { opacity: 0; transform: translateY(20px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        @keyframes barGrow {
          from { width: 0%; }
        }

        .pro-admin-shell {
          display: grid;
          grid-template-columns: 272px 1fr;
          min-height: calc(100vh - 80px);
          background:
            radial-gradient(circle at 12% 10%, rgba(212, 175, 55, 0.07), transparent 40%),
            radial-gradient(circle at 90% 80%, rgba(212, 175, 55, 0.05), transparent 40%),
            #07070a;
          border-top: 1px solid rgba(212, 175, 55, 0.14);
        }

        /* LEFT EXECUTIVE SIDEBAR */
        .pro-sidebar {
          position: sticky;
          top: 80px;
          height: calc(100vh - 80px);
          padding: 26px 18px;
          background: linear-gradient(180deg, #0f0f15 0%, #09090d 100%);
          border-right: 1px solid rgba(212, 175, 55, 0.16);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          z-index: 40;
        }

        .sidebar-profile {
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 14px;
          border-radius: 18px;
          background: linear-gradient(145deg, rgba(212, 175, 55, 0.12), rgba(255, 255, 255, 0.02));
          border: 1px solid rgba(212, 175, 55, 0.25);
          margin-bottom: 26px;
        }

        .profile-ring {
          width: 44px;
          height: 44px;
          border-radius: 14px;
          background: linear-gradient(135deg, #d4af37, #f5e6b3);
          color: #09090b;
          font-family: 'Cormorant Garamond', serif;
          font-size: 22px;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          box-shadow: 0 6px 18px rgba(212, 175, 55, 0.3);
        }

        .profile-meta strong {
          display: block;
          font-size: 14.5px;
          color: var(--text-main);
        }

        .profile-meta span {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 11px;
          color: var(--gold-light);
          letter-spacing: 0.6px;
        }

        .status-dot-green {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #4ade80;
          box-shadow: 0 0 8px #4ade80;
        }

        .sidebar-section-label {
          font-size: 10.5px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: #64748b;
          padding: 0 12px 10px;
        }

        .sidebar-nav {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .side-btn {
          position: relative;
          width: 100%;
          padding: 13px 14px;
          border-radius: 14px;
          border: 1px solid transparent;
          background: transparent;
          color: var(--text-muted);
          font-family: inherit;
          font-size: 13.5px;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: space-between;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .side-btn-left {
          display: flex;
          align-items: center;
          gap: 11px;
        }

        .side-icon {
          font-size: 15px;
          color: var(--gold-primary);
          opacity: 0.7;
          transition: opacity 0.25s ease;
        }

        .side-btn:hover {
          background: rgba(255, 255, 255, 0.04);
          color: var(--text-main);
        }

        .side-btn.active {
          background: linear-gradient(90deg, rgba(212, 175, 55, 0.18), rgba(212, 175, 55, 0.03));
          border-color: rgba(212, 175, 55, 0.35);
          color: var(--gold-light);
          box-shadow: inset 3px 0 0 var(--gold-primary);
        }

        .side-btn.active .side-icon {
          opacity: 1;
        }

        .side-badge {
          padding: 2px 9px;
          border-radius: 999px;
          font-size: 11px;
          font-weight: 700;
          background: rgba(255, 255, 255, 0.08);
          color: var(--text-main);
        }

        .side-badge.alert {
          background: rgba(251, 191, 36, 0.2);
          color: #fcd34d;
          border: 1px solid rgba(251, 191, 36, 0.45);
        }

        .sidebar-footer {
          display: flex;
          flex-direction: column;
          gap: 10px;
          padding-top: 18px;
          border-top: 1px solid rgba(255, 255, 255, 0.07);
        }

        .side-site-link {
          padding: 11px 14px;
          border-radius: 12px;
          border: 1px solid rgba(212, 175, 55, 0.3);
          background: rgba(212, 175, 55, 0.07);
          color: var(--gold-light);
          text-decoration: none;
          font-size: 13px;
          font-weight: 600;
          text-align: center;
          transition: all 0.25s ease;
        }

        .side-site-link:hover {
          background: var(--gold-primary);
          color: #09090b;
        }

        .side-logout-btn {
          padding: 11px 14px;
          border-radius: 12px;
          border: 1px solid rgba(239, 68, 68, 0.32);
          background: rgba(239, 68, 68, 0.08);
          color: #fca5a5;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .side-logout-btn:hover {
          background: #ef4444;
          color: #ffffff;
        }

        /* MAIN WORKSPACE */
        .pro-workspace {
          padding: 28px 34px 64px;
          min-width: 0;
        }

        /* COMMAND BAR */
        .pro-commandbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
          margin-bottom: 28px;
          padding-bottom: 20px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.07);
        }

        .cmd-left {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .mobile-menu-toggle {
          display: none;
          width: 40px;
          height: 40px;
          border-radius: 12px;
          border: 1px solid rgba(212, 175, 55, 0.35);
          background: rgba(212, 175, 55, 0.08);
          color: var(--gold-light);
          font-size: 18px;
          cursor: pointer;
        }

        .cmd-kicker {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: var(--gold-primary);
        }

        .cmd-title {
          font-size: clamp(26px, 3vw, 36px);
          line-height: 1.1;
          color: var(--text-main);
        }

        .cmd-actions {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .btn-pro-primary {
          padding: 12px 22px;
          border-radius: 13px;
          border: none;
          background: linear-gradient(135deg, #c9a227, #f5e6b3, #d4af37);
          background-size: 200% auto;
          color: #09090b;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.6px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: all 0.3s ease;
          box-shadow: 0 8px 24px rgba(212, 175, 55, 0.28);
        }

        .btn-pro-primary:hover {
          background-position: right center;
          transform: translateY(-2px);
          box-shadow: 0 12px 30px rgba(212, 175, 55, 0.42);
        }

        .btn-pro-ghost {
          padding: 11px 18px;
          border-radius: 13px;
          border: 1px solid rgba(255, 255, 255, 0.13);
          background: rgba(255, 255, 255, 0.03);
          color: var(--text-main);
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .btn-pro-ghost:hover {
          border-color: var(--gold-primary);
          color: var(--gold-light);
        }

        .tab-view {
          animation: proPanelFade 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        /* KPI CARDS */
        .pro-kpi-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
          margin-bottom: 26px;
        }

        .pro-kpi-card {
          position: relative;
          padding: 22px 22px 20px;
          border-radius: 22px;
          background: linear-gradient(155deg, #15151d 0%, #0d0d12 100%);
          border: 1px solid rgba(255, 255, 255, 0.08);
          overflow: hidden;
          transition: all 0.35s ease;
        }

        .pro-kpi-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.55), transparent);
          opacity: 0;
          transition: opacity 0.35s ease;
        }

        .pro-kpi-card:hover {
          border-color: rgba(212, 175, 55, 0.4);
          transform: translateY(-4px);
          box-shadow: 0 18px 36px rgba(0, 0, 0, 0.5);
        }

        .pro-kpi-card:hover::before {
          opacity: 1;
        }

        .kpi-row-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 14px;
        }

        .kpi-label {
          font-size: 11.5px;
          font-weight: 600;
          letter-spacing: 1px;
          text-transform: uppercase;
          color: var(--text-muted);
        }

        .kpi-chip {
          width: 34px;
          height: 34px;
          border-radius: 11px;
          background: rgba(212, 175, 55, 0.12);
          border: 1px solid rgba(212, 175, 55, 0.28);
          color: var(--gold-light);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 15px;
        }

        .kpi-num {
          font-family: 'Cormorant Garamond', serif;
          font-size: 36px;
          font-weight: 700;
          color: var(--gold-light);
          line-height: 1.05;
          margin-bottom: 6px;
        }

        .kpi-foot {
          font-size: 12px;
          color: #64748b;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .kpi-trend-up {
          color: #4ade80;
          font-weight: 700;
        }

        /* DASHBOARD 2-COLUMN ANALYTICS */
        .dash-split {
          display: grid;
          grid-template-columns: 1.25fr 0.75fr;
          gap: 22px;
          margin-bottom: 24px;
        }

        .glass-panel {
          padding: 26px;
          border-radius: 24px;
          background: linear-gradient(160deg, #14141c 0%, #0d0d12 100%);
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: 0 20px 45px rgba(0, 0, 0, 0.45);
        }

        .panel-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 22px;
        }

        .panel-head h3 {
          font-size: 24px;
          color: var(--text-main);
        }

        .panel-head span {
          font-size: 12px;
          color: var(--gold-primary);
          font-weight: 600;
        }

        /* CATEGORY DISTRIBUTION CHART */
        .cat-bars {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .cat-bar-item {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .cat-bar-meta {
          display: flex;
          justify-content: space-between;
          font-size: 13px;
        }

        .cat-bar-meta strong {
          color: var(--text-main);
          font-weight: 600;
        }

        .cat-bar-meta span {
          color: var(--gold-light);
          font-weight: 600;
        }

        .cat-bar-track {
          width: 100%;
          height: 9px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.06);
          overflow: hidden;
        }

        .cat-bar-fill {
          height: 100%;
          border-radius: 999px;
          background: linear-gradient(90deg, #9a741b, #d4af37, #f5e6b3);
          animation: barGrow 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        /* FLAGSHIP SPOTLIGHT */
        .flagship-box {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .flagship-media {
          position: relative;
          border-radius: 18px;
          overflow: hidden;
          aspect-ratio: 16 / 10;
          border: 1px solid rgba(212, 175, 55, 0.28);
        }

        .flagship-media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .flagship-tag {
          position: absolute;
          top: 12px;
          left: 12px;
          padding: 5px 12px;
          border-radius: 999px;
          background: rgba(9, 9, 11, 0.82);
          border: 1px solid rgba(212, 175, 55, 0.45);
          color: var(--gold-light);
          font-size: 11px;
          font-weight: 700;
        }

        .flagship-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 25px;
          color: var(--text-main);
          line-height: 1.15;
        }

        .flagship-price {
          font-size: 22px;
          font-weight: 700;
          color: var(--gold-light);
        }

        .flagship-desc {
          font-size: 13px;
          color: var(--text-muted);
          line-height: 1.6;
        }

        /* PRODUCTS TOOLBAR */
        .prod-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          flex-wrap: wrap;
          margin-bottom: 22px;
          padding: 18px 20px;
          border-radius: 20px;
          background: rgba(20, 20, 28, 0.85);
          border: 1px solid rgba(212, 175, 55, 0.2);
        }

        .toolbar-filters {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
          flex: 1;
        }

        .pro-input {
          padding: 11px 14px;
          border-radius: 11px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: rgba(255, 255, 255, 0.04);
          color: var(--text-main);
          font-size: 13.5px;
          font-family: inherit;
          outline: none;
          transition: all 0.25s ease;
        }

        .pro-input:focus {
          border-color: var(--gold-primary);
          background: rgba(212, 175, 55, 0.06);
        }

        .pro-select {
          padding: 11px 14px;
          border-radius: 11px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: #12121a;
          color: var(--text-main);
          font-size: 13.5px;
          font-family: inherit;
          outline: none;
          cursor: pointer;
        }

        .view-switcher {
          display: inline-flex;
          padding: 4px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.09);
        }

        .view-btn {
          padding: 7px 14px;
          border-radius: 9px;
          border: none;
          background: transparent;
          color: var(--text-muted);
          font-size: 12.5px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .view-btn.active {
          background: linear-gradient(135deg, #d4af37, #f3e5ab);
          color: #09090b;
        }

        /* TABLE VIEW */
        .pro-table-wrap {
          border-radius: 22px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: linear-gradient(180deg, #14141c, #0e0e14);
          overflow-x: auto;
        }

        .pro-table {
          width: 100%;
          border-collapse: collapse;
          min-width: 780px;
        }

        .pro-table th {
          text-align: left;
          padding: 16px 20px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1.6px;
          text-transform: uppercase;
          color: var(--gold-primary);
          border-bottom: 1px solid rgba(212, 175, 55, 0.18);
          background: rgba(212, 175, 55, 0.04);
        }

        .pro-table td {
          padding: 14px 20px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          vertical-align: middle;
        }

        .pro-table tbody tr {
          transition: background 0.25s ease;
        }

        .pro-table tbody tr:hover {
          background: rgba(212, 175, 55, 0.045);
        }

        .tbl-product {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .tbl-thumb {
          width: 58px;
          height: 58px;
          border-radius: 13px;
          object-fit: cover;
          border: 1px solid rgba(212, 175, 55, 0.28);
          flex-shrink: 0;
        }

        .tbl-name {
          font-family: 'Cormorant Garamond', serif;
          font-size: 20px;
          font-weight: 600;
          color: var(--text-main);
          line-height: 1.2;
          margin-bottom: 3px;
        }

        .tbl-desc {
          font-size: 12.5px;
          color: var(--text-muted);
          max-width: 340px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .cat-pill-sm {
          display: inline-block;
          padding: 5px 12px;
          border-radius: 999px;
          background: rgba(212, 175, 55, 0.12);
          border: 1px solid rgba(212, 175, 55, 0.3);
          color: var(--gold-light);
          font-size: 11.5px;
          font-weight: 600;
        }

        .tbl-price {
          font-size: 17px;
          font-weight: 700;
          color: var(--gold-light);
        }

        .row-btn-group {
          display: flex;
          gap: 7px;
          justify-content: flex-end;
        }

        .icon-act-btn {
          padding: 8px 12px;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: rgba(255, 255, 255, 0.04);
          color: var(--text-main);
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.22s ease;
        }

        .icon-act-btn.edit {
          border-color: rgba(56, 189, 248, 0.38);
          color: #7dd3fc;
          background: rgba(56, 189, 248, 0.08);
        }

        .icon-act-btn.edit:hover {
          background: #0ea5e9;
          color: #ffffff;
        }

        .icon-act-btn.dup:hover {
          border-color: var(--gold-primary);
          color: var(--gold-light);
        }

        .icon-act-btn.del {
          border-color: rgba(239, 68, 68, 0.38);
          color: #fca5a5;
          background: rgba(239, 68, 68, 0.08);
        }

        .icon-act-btn.del:hover {
          background: #ef4444;
          color: #ffffff;
        }

        /* GRID VIEW */
        .pro-grid-cards {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
        }

        .admin-p-card {
          border-radius: 22px;
          overflow: hidden;
          background: linear-gradient(180deg, #16161f, #0e0e14);
          border: 1px solid rgba(255, 255, 255, 0.08);
          display: flex;
          flex-direction: column;
          transition: all 0.35s ease;
        }

        .admin-p-card:hover {
          border-color: rgba(212, 175, 55, 0.45);
          transform: translateY(-6px);
          box-shadow: 0 22px 44px rgba(0, 0, 0, 0.55);
        }

        .admin-p-img {
          position: relative;
          aspect-ratio: 4 / 3;
          background: #09090d;
          overflow: hidden;
        }

        .admin-p-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .admin-p-cat {
          position: absolute;
          top: 12px;
          left: 12px;
          padding: 4px 11px;
          border-radius: 999px;
          background: rgba(9, 9, 11, 0.8);
          border: 1px solid rgba(212, 175, 55, 0.38);
          color: var(--gold-light);
          font-size: 11px;
          font-weight: 600;
        }

        .admin-p-body {
          padding: 18px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .admin-p-body h4 {
          font-family: 'Cormorant Garamond', serif;
          font-size: 22px;
          color: var(--text-main);
          margin-bottom: 6px;
        }

        .admin-p-body p {
          font-size: 13px;
          color: var(--text-muted);
          line-height: 1.55;
          margin-bottom: 16px;
          flex: 1;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .admin-p-foot {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 14px;
          border-top: 1px solid rgba(255, 255, 255, 0.07);
        }

        /* ORDERS CRM */
        .orders-stack {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .order-card {
          padding: 22px 24px;
          border-radius: 22px;
          background: linear-gradient(155deg, #15151e, #0e0e14);
          border: 1px solid rgba(212, 175, 55, 0.2);
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .order-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          flex-wrap: wrap;
          padding-bottom: 14px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.07);
        }

        .order-id {
          font-family: 'Cormorant Garamond', serif;
          font-size: 24px;
          font-weight: 700;
          color: var(--gold-light);
        }

        .order-date {
          font-size: 12px;
          color: var(--text-muted);
          margin-left: 10px;
        }

        .order-meta-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 14px;
          font-size: 13px;
        }

        .order-meta-box span {
          display: block;
          font-size: 10.5px;
          letter-spacing: 1.4px;
          text-transform: uppercase;
          color: #64748b;
          margin-bottom: 3px;
        }

        .order-meta-box strong {
          color: var(--text-main);
        }

        .order-items-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .order-item-chip {
          padding: 6px 12px;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          font-size: 12.5px;
          color: var(--text-main);
        }

        .order-item-chip b {
          color: var(--gold-light);
        }

        .order-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
        }

        .status-pills {
          display: flex;
          gap: 7px;
          flex-wrap: wrap;
        }

        .status-pill-btn {
          padding: 6px 12px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.03);
          color: var(--text-muted);
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        /* SLIDE-OVER PRODUCT EDITOR DRAWER */
        .editor-backdrop {
          position: fixed;
          inset: 0;
          z-index: 2300;
          background: rgba(4, 4, 8, 0.78);
          backdrop-filter: blur(12px);
          display: flex;
          justify-content: flex-end;
        }

        .editor-drawer {
          width: 100%;
          max-width: 600px;
          height: 100vh;
          background: linear-gradient(180deg, #14141d 0%, #0b0b10 100%);
          border-left: 1px solid rgba(212, 175, 55, 0.34);
          box-shadow: -25px 0 70px rgba(0, 0, 0, 0.82);
          display: flex;
          flex-direction: column;
          animation: proDrawerSlide 0.36s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .editor-head {
          padding: 22px 26px;
          border-bottom: 1px solid rgba(212, 175, 55, 0.18);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .editor-head h2 {
          font-size: 28px;
          color: var(--text-main);
        }

        .editor-close {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.14);
          background: rgba(255, 255, 255, 0.04);
          color: var(--text-muted);
          cursor: pointer;
          font-size: 16px;
          transition: all 0.25s ease;
        }

        .editor-close:hover {
          border-color: var(--gold-primary);
          color: var(--gold-light);
          transform: rotate(90deg);
        }

        .editor-body {
          flex: 1;
          overflow-y: auto;
          padding: 24px 26px;
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .mini-live-preview {
          display: grid;
          grid-template-columns: 105px 1fr;
          gap: 16px;
          padding: 14px;
          border-radius: 18px;
          background: rgba(212, 175, 55, 0.06);
          border: 1px solid rgba(212, 175, 55, 0.28);
          align-items: center;
        }

        .mini-live-preview img {
          width: 105px;
          height: 92px;
          border-radius: 12px;
          object-fit: cover;
          border: 1px solid rgba(212, 175, 55, 0.3);
        }

        .ed-grid-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }

        .ed-field {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .ed-label {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1.4px;
          text-transform: uppercase;
          color: var(--gold-light);
        }

        .ed-textarea {
          min-height: 92px;
          resize: vertical;
        }

        .quick-preset-row {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          align-items: center;
        }

        .preset-chip {
          padding: 5px 10px;
          border-radius: 8px;
          border: 1px solid rgba(212, 175, 55, 0.26);
          background: rgba(212, 175, 55, 0.08);
          color: var(--gold-light);
          font-size: 11px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .preset-chip:hover {
          background: var(--gold-primary);
          color: #09090b;
        }

        .upload-lbl {
          padding: 5px 11px;
          border-radius: 8px;
          border: 1px dashed rgba(212, 175, 55, 0.55);
          color: var(--text-main);
          font-size: 11.5px;
          font-weight: 600;
          cursor: pointer;
        }

        .ed-error {
          padding: 11px 14px;
          border-radius: 12px;
          background: rgba(239, 68, 68, 0.12);
          border: 1px solid rgba(239, 68, 68, 0.42);
          color: #fca5a5;
          font-size: 13px;
        }

        .editor-foot {
          padding: 18px 26px 22px;
          border-top: 1px solid rgba(212, 175, 55, 0.18);
          display: flex;
          gap: 12px;
          background: rgba(11, 11, 16, 0.96);
        }

        /* DELETE MODAL & TOAST */
        .del-backdrop {
          position: fixed;
          inset: 0;
          z-index: 2600;
          background: rgba(4, 4, 8, 0.82);
          backdrop-filter: blur(12px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .del-dialog {
          width: 100%;
          max-width: 410px;
          padding: 30px 26px;
          border-radius: 24px;
          background: linear-gradient(160deg, #181822, #0d0d13);
          border: 1px solid rgba(239, 68, 68, 0.45);
          text-align: center;
          box-shadow: 0 28px 70px rgba(0, 0, 0, 0.85);
          animation: scaleIn 0.28s ease forwards;
        }

        .del-dialog h3 {
          font-size: 28px;
          margin: 12px 0 8px;
        }

        .del-dialog p {
          font-size: 13.5px;
          color: var(--text-muted);
          margin-bottom: 22px;
        }

        .pro-toast {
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
          box-shadow: 0 18px 42px rgba(0, 0, 0, 0.65);
          animation: proToastIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .pro-toast.success {
          background: rgba(14, 28, 21, 0.95);
          border: 1px solid rgba(74, 222, 128, 0.5);
          color: #86efac;
        }
        .pro-toast.info {
          background: rgba(14, 24, 38, 0.95);
          border: 1px solid rgba(56, 189, 248, 0.5);
          color: #7dd3fc;
        }
        .pro-toast.danger {
          background: rgba(34, 15, 18, 0.95);
          border: 1px solid rgba(248, 113, 113, 0.5);
          color: #fca5a5;
        }

        .empty-state-box {
          text-align: center;
          padding: 58px 20px;
          border-radius: 22px;
          border: 1px dashed rgba(212, 175, 55, 0.28);
          color: var(--text-muted);
        }

        @media (max-width: 1180px) {
          .pro-kpi-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .dash-split {
            grid-template-columns: 1fr;
          }
          .pro-grid-cards {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 960px) {
          .pro-admin-shell {
            grid-template-columns: 1fr;
          }
          .pro-sidebar {
            position: fixed;
            top: 70px;
            left: 0;
            width: 270px;
            height: calc(100vh - 70px);
            transform: translateX(-105%);
            transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
            box-shadow: 20px 0 60px rgba(0, 0, 0, 0.8);
          }
          .pro-sidebar.mobile-open {
            transform: translateX(0);
          }
          .mobile-menu-toggle {
            display: inline-flex;
            align-items: center;
            justify-content: center;
          }
          .pro-workspace {
            padding: 22px 18px 50px;
          }
        }

        @media (max-width: 640px) {
          .pro-kpi-grid,
          .pro-grid-cards,
          .order-meta-grid,
          .ed-grid-2 {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="pro-admin-shell">
        {/* LEFT EXECUTIVE SIDEBAR */}
        <aside className={`pro-sidebar ${mobileNavOpen ? "mobile-open" : ""}`}>
          <div>
            <div className="sidebar-profile">
              <div className="profile-ring">S</div>
              <div className="profile-meta">
                <strong>Said (Admin)</strong>
                <span>
                  <i className="status-dot-green" /> Executive Access
                </span>
              </div>
            </div>

            <div className="sidebar-section-label">Boshqaruv</div>
            <nav className="sidebar-nav">
              {navTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={`side-btn ${activeTab === tab.id ? "active" : ""}`}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setMobileNavOpen(false);
                  }}
                >
                  <span className="side-btn-left">
                    <span className="side-icon">{tab.icon}</span>
                    <span>{tab.label}</span>
                  </span>
                  {tab.badge !== undefined && tab.badge !== null && (
                    <span className={`side-badge ${tab.alert ? "alert" : ""}`}>
                      {tab.badge}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>

          <div className="sidebar-footer">
            <Link to="/catalog" className="side-site-link">
              ✦ Do‘konni Ko‘rish
            </Link>
            <button
              type="button"
              onClick={onLogout}
              className="side-logout-btn"
            >
              ⏻ Tizimdan Chiqish
            </button>
          </div>
        </aside>

        {/* MAIN WORKSPACE */}
        <section className="pro-workspace">
          {/* TOP COMMAND BAR */}
          <header className="pro-commandbar">
            <div className="cmd-left">
              <button
                type="button"
                className="mobile-menu-toggle"
                onClick={() => setMobileNavOpen((prev) => !prev)}
                aria-label="Admin menyu"
              >
                ☰
              </button>
              <div>
                <div className="cmd-kicker">AURELIA Executive OS</div>
                <h1 className="cmd-title">
                  {activeTab === "dashboard" && "Umumiy Ko‘rinish"}
                  {activeTab === "products" && "Mahsulotlar Katalogi"}
                  {activeTab === "orders" && "Mijozlar Buyurtmalari"}
                  {activeTab === "analytics" && "Tahlil va Ma’lumotlar"}
                </h1>
              </div>
            </div>

            <div className="cmd-actions">
              <button
                type="button"
                className="btn-pro-ghost"
                onClick={handleExportJSON}
              >
                ↓ Zaxira (.JSON)
              </button>
              <button
                type="button"
                className="btn-pro-primary"
                onClick={openCreateDrawer}
              >
                <span>+</span> Yangi Taqinchoq
              </button>
            </div>
          </header>

          {/* ================= TAB 1: DASHBOARD ================= */}
          {activeTab === "dashboard" && (
            <div className="tab-view">
              <div className="pro-kpi-grid">
                <div className="pro-kpi-card">
                  <div className="kpi-row-head">
                    <span className="kpi-label">Jami Mahsulotlar</span>
                    <span className="kpi-chip">◈</span>
                  </div>
                  <div className="kpi-num">{analytics.count} ta</div>
                  <div className="kpi-foot">
                    <span className="kpi-trend-up">● Faol</span> LocalStorage sinxron
                  </div>
                </div>

                <div className="pro-kpi-card">
                  <div className="kpi-row-head">
                    <span className="kpi-label">Katalog Qiymati</span>
                    <span className="kpi-chip">✦</span>
                  </div>
                  <div className="kpi-num">
                    ${analytics.catalogValue.toLocaleString()}
                  </div>
                  <div className="kpi-foot">O‘rtacha: ${analytics.avgPrice.toLocaleString()}</div>
                </div>

                <div className="pro-kpi-card">
                  <div className="kpi-row-head">
                    <span className="kpi-label">Savdo Daromadi</span>
                    <span className="kpi-chip">♛</span>
                  </div>
                  <div className="kpi-num">
                    ${analytics.revenue.toLocaleString()}
                  </div>
                  <div className="kpi-foot">
                    Jami {analytics.orderCount} ta buyurtmadan
                  </div>
                </div>

                <div className="pro-kpi-card">
                  <div className="kpi-row-head">
                    <span className="kpi-label">Yangi Buyurtmalar</span>
                    <span className="kpi-chip">❖</span>
                  </div>
                  <div className="kpi-num">{analytics.newOrdersCount} ta</div>
                  <div className="kpi-foot">Tasdiqlash kutilmoqda</div>
                </div>
              </div>

              <div className="dash-split">
                {/* CATEGORY DISTRIBUTION BAR CHART */}
                <div className="glass-panel">
                  <div className="panel-head">
                    <h3>Kategoriyalar Bo‘yicha Ulush</h3>
                    <span>Qiymat & Soni</span>
                  </div>

                  <div className="cat-bars">
                    {analytics.categoriesBreakdown.map((cat) => {
                      const pct = Math.round(
                        (cat.value / analytics.maxCatValue) * 100
                      );
                      return (
                        <div className="cat-bar-item" key={cat.name}>
                          <div className="cat-bar-meta">
                            <strong>
                              {cat.name} ({cat.count} ta)
                            </strong>
                            <span>${cat.value.toLocaleString()}</span>
                          </div>
                          <div className="cat-bar-track">
                            <div
                              className="cat-bar-fill"
                              style={{ width: `${Math.max(pct, cat.count > 0 ? 8 : 0)}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* FLAGSHIP HIGHEST VALUE PIECE */}
                <div className="glass-panel">
                  <div className="panel-head">
                    <h3>Flagman Taqinchoq</h3>
                    <span>Eng Qimmat</span>
                  </div>

                  {analytics.maxProduct ? (
                    <div className="flagship-box">
                      <div className="flagship-media">
                        <img
                          src={analytics.maxProduct.image}
                          alt={analytics.maxProduct.name}
                        />
                        <span className="flagship-tag">
                          {analytics.maxProduct.category}
                        </span>
                      </div>
                      <h4 className="flagship-title">
                        {analytics.maxProduct.name}
                      </h4>
                      <div className="flagship-price">
                        ${Number(analytics.maxProduct.price).toLocaleString()}
                      </div>
                      <p className="flagship-desc">
                        {analytics.maxProduct.description}
                      </p>
                      <button
                        type="button"
                        className="btn-pro-ghost"
                        onClick={() => openEditDrawer(analytics.maxProduct)}
                      >
                        ✎ Tahrirlash
                      </button>
                    </div>
                  ) : (
                    <div className="empty-state-box">Hozircha mahsulot yo‘q</div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ================= TAB 2: PRODUCTS CRUD ================= */}
          {activeTab === "products" && (
            <div className="tab-view">
              <div className="prod-toolbar">
                <div className="toolbar-filters">
                  <input
                    type="text"
                    className="pro-input"
                    style={{ minWidth: "230px", flex: 1 }}
                    placeholder="Nomi, kategoriya yoki izoh bo‘yicha qidirish..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />

                  <select
                    className="pro-select"
                    value={filterCat}
                    onChange={(e) => setFilterCat(e.target.value)}
                  >
                    <option value="Barchasi">Barcha kategoriyalar</option>
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>

                  <select
                    className="pro-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="newest">Saralash: Yangilari</option>
                    <option value="price-desc">Narx: Qimmatdan</option>
                    <option value="price-asc">Narx: Arzondan</option>
                    <option value="name-asc">Alifbo (A-Z)</option>
                  </select>
                </div>

                <div className="view-switcher">
                  <button
                    type="button"
                    className={`view-btn ${viewMode === "table" ? "active" : ""}`}
                    onClick={() => setViewMode("table")}
                  >
                    ☰ Jadval
                  </button>
                  <button
                    type="button"
                    className={`view-btn ${viewMode === "grid" ? "active" : ""}`}
                    onClick={() => setViewMode("grid")}
                  >
                    ⊞ Karta
                  </button>
                </div>
              </div>

              {filteredProducts.length === 0 ? (
                <div className="empty-state-box">
                  <p style={{ marginBottom: "16px" }}>
                    Hech qanday mahsulot topilmadi.
                  </p>
                  <button
                    type="button"
                    className="btn-pro-primary"
                    onClick={openCreateDrawer}
                  >
                    + Birinchi mahsulotni qo‘shish
                  </button>
                </div>
              ) : viewMode === "table" ? (
                <div className="pro-table-wrap">
                  <table className="pro-table">
                    <thead>
                      <tr>
                        <th>Mahsulot</th>
                        <th>Kategoriya</th>
                        <th>Narxi</th>
                        <th style={{ textAlign: "right" }}>Amallar</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.map((item) => (
                        <tr key={item.id}>
                          <td>
                            <div className="tbl-product">
                              <img
                                src={item.image}
                                alt={item.name}
                                className="tbl-thumb"
                                onError={(e) => {
                                  e.target.src =
                                    "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80";
                                }}
                              />
                              <div>
                                <div className="tbl-name">{item.name}</div>
                                <div className="tbl-desc">{item.description}</div>
                              </div>
                            </div>
                          </td>
                          <td>
                            <span className="cat-pill-sm">
                              {item.category || "Zargarlik"}
                            </span>
                          </td>
                          <td>
                            <span className="tbl-price">
                              ${Number(item.price).toLocaleString()}
                            </span>
                          </td>
                          <td>
                            <div className="row-btn-group">
                              <button
                                type="button"
                                className="icon-act-btn dup"
                                onClick={() => handleDuplicate(item)}
                                title="Nusxalash"
                              >
                                ⧉
                              </button>
                              <button
                                type="button"
                                className="icon-act-btn edit"
                                onClick={() => openEditDrawer(item)}
                              >
                                ✎ Tahrir
                              </button>
                              <button
                                type="button"
                                className="icon-act-btn del"
                                onClick={() => setDeleteTarget(item)}
                              >
                                🗑
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="pro-grid-cards">
                  {filteredProducts.map((item) => (
                    <article className="admin-p-card" key={item.id}>
                      <div className="admin-p-img">
                        <img
                          src={item.image}
                          alt={item.name}
                          onError={(e) => {
                            e.target.src =
                              "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80";
                          }}
                        />
                        <span className="admin-p-cat">
                          {item.category || "Zargarlik"}
                        </span>
                      </div>
                      <div className="admin-p-body">
                        <h4>{item.name}</h4>
                        <p>{item.description}</p>
                        <div className="admin-p-foot">
                          <span className="tbl-price">
                            ${Number(item.price).toLocaleString()}
                          </span>
                          <div className="row-btn-group">
                            <button
                              type="button"
                              className="icon-act-btn edit"
                              onClick={() => openEditDrawer(item)}
                            >
                              ✎
                            </button>
                            <button
                              type="button"
                              className="icon-act-btn del"
                              onClick={() => setDeleteTarget(item)}
                            >
                              🗑
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ================= TAB 3: ORDERS CRM ================= */}
          {activeTab === "orders" && (
            <div className="tab-view">
              {orders.length === 0 ? (
                <div className="empty-state-box">
                  <h3 style={{ color: "var(--text-main)", fontSize: "28px", marginBottom: "8px" }}>
                    Hozircha Buyurtmalar Yo‘q
                  </h3>
                  <p>
                    Mijozlar savatcha orqali buyurtma rasmiylashtirganida barcha
                    buyurtmalar avtomatik shu bo‘limga tushadi.
                  </p>
                </div>
              ) : (
                <div className="orders-stack">
                  {orders.map((order) => {
                    const currentStatus = order.status || "new";
                    return (
                      <div className="order-card" key={order.orderNumber}>
                        <div className="order-top">
                          <div>
                            <span className="order-id">#{order.orderNumber}</span>
                            <span className="order-date">{order.date}</span>
                          </div>
                          <div className="tbl-price">
                            ${Number(order.total).toLocaleString()}
                          </div>
                        </div>

                        <div className="order-meta-grid">
                          <div className="order-meta-box">
                            <span>Mijoz</span>
                            <strong>{order.customer?.fullName}</strong>
                          </div>
                          <div className="order-meta-box">
                            <span>Telefon</span>
                            <strong>{order.customer?.phone}</strong>
                          </div>
                          <div className="order-meta-box">
                            <span>Manzil</span>
                            <strong>{order.customer?.address}</strong>
                          </div>
                        </div>

                        <div className="order-items-chips">
                          {(order.items || []).map((it, i) => (
                            <span className="order-item-chip" key={i}>
                              {it.name} × <b>{it.qty}</b>
                            </span>
                          ))}
                        </div>

                        <div className="order-bottom">
                          <div className="status-pills">
                            {ORDER_STATUSES.map((st) => {
                              const active = currentStatus === st.id;
                              return (
                                <button
                                  key={st.id}
                                  type="button"
                                  className="status-pill-btn"
                                  style={
                                    active
                                      ? {
                                          background: st.bg,
                                          borderColor: st.color,
                                          color: st.color
                                        }
                                      : undefined
                                  }
                                  onClick={() =>
                                    handleOrderStatus(order.orderNumber, st.id)
                                  }
                                >
                                  {st.label}
                                </button>
                              );
                            })}
                          </div>

                          <button
                            type="button"
                            className="icon-act-btn del"
                            onClick={() => handleRemoveOrder(order.orderNumber)}
                          >
                            🗑 O‘chirish
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ================= TAB 4: ANALYTICS & SYSTEM ================= */}
          {activeTab === "analytics" && (
            <div className="tab-view">
              <div className="dash-split">
                <div className="glass-panel">
                  <div className="panel-head">
                    <h3>LocalStorage Xotira Holati</h3>
                    <span>{storageKB} KB / 5,120 KB</span>
                  </div>
                  <p
                    style={{
                      fontSize: "13.5px",
                      color: "var(--text-muted)",
                      marginBottom: "18px",
                      lineHeight: "1.7"
                    }}
                  >
                    Barcha mahsulotlar va buyurtmalar brauzeringiz xotirasida
                    xavfsiz saqlanadi. Ma’lumotlarni yo‘qotmaslik uchun muntazam
                    ravishda JSON zaxira nusxasini yuklab olishingiz mumkin.
                  </p>
                  <div className="cat-bar-track" style={{ height: "12px", marginBottom: "22px" }}>
                    <div
                      className="cat-bar-fill"
                      style={{
                        width: `${Math.min(100, Math.max(4, (storageKB / 5120) * 100))}%`
                      }}
                    />
                  </div>
                  <button
                    type="button"
                    className="btn-pro-primary"
                    onClick={handleExportJSON}
                  >
                    ↓ To‘liq Bazani Eksport Qilish (.JSON)
                  </button>
                </div>

                <div className="glass-panel">
                  <div className="panel-head">
                    <h3>Tizim Ma’lumotlari</h3>
                    <span>v2.0 Pro</span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "13.5px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", color: "var(--text-muted)" }}>
                      <span>Brend nomi:</span>
                      <strong style={{ color: "var(--gold-light)" }}>AURELIA JEWELRY</strong>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", color: "var(--text-muted)" }}>
                      <span>Faol administrator:</span>
                      <strong style={{ color: "var(--text-main)" }}>said</strong>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", color: "var(--text-muted)" }}>
                      <span>Kategoriyalar soni:</span>
                      <strong style={{ color: "var(--text-main)" }}>{CATEGORIES.length} ta</strong>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", color: "var(--text-muted)" }}>
                      <span>Saqlash dvigateli:</span>
                      <strong style={{ color: "#4ade80" }}>LocalStorage Live Sync</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>

      {/* SLIDE-OVER PRODUCT EDITOR DRAWER */}
      {drawerOpen && (
        <div className="editor-backdrop" onClick={() => setDrawerOpen(false)}>
          <aside className="editor-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="editor-head">
              <h2>
                {editingId !== null
                  ? "Taqinchoqni Tahrirlash"
                  : "Yangi Taqinchoq Qo‘shish"}
              </h2>
              <button
                type="button"
                className="editor-close"
                onClick={() => setDrawerOpen(false)}
              >
                ✕
              </button>
            </div>

            <form
              id="pro-product-form"
              className="editor-body"
              onSubmit={handleFormSubmit}
            >
              {/* LIVE MINI PREVIEW */}
              <div className="mini-live-preview">
                <img
                  src={previewImg}
                  alt="Jonli ko'rinish"
                  onError={(e) => {
                    e.target.src =
                      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80";
                  }}
                />
                <div style={{ minWidth: 0 }}>
                  <span
                    style={{
                      fontSize: "10.5px",
                      textTransform: "uppercase",
                      letterSpacing: "1.6px",
                      color: "var(--gold-primary)",
                      fontWeight: 700
                    }}
                  >
                    ● Jonli Ko‘rinish • {form.category}
                  </span>
                  <div
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "22px",
                      color: "var(--text-main)",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis"
                    }}
                  >
                    {form.name.trim() || "Taqinchoq nomi"}
                  </div>
                  <div
                    style={{
                      fontSize: "17px",
                      fontWeight: 700,
                      color: "var(--gold-light)"
                    }}
                  >
                    ${form.price ? Number(form.price).toLocaleString() : "0"}
                  </div>
                </div>
              </div>

              <div className="ed-field">
                <label className="ed-label" htmlFor="ed-name">
                  Mahsulot Nomi *
                </label>
                <input
                  id="ed-name"
                  name="name"
                  type="text"
                  className="pro-input"
                  placeholder="Masalan: Aurelia Royal Solitaire Uzuk"
                  value={form.name}
                  onChange={handleInputChange}
                  autoFocus
                />
              </div>

              <div className="ed-grid-2">
                <div className="ed-field">
                  <label className="ed-label" htmlFor="ed-price">
                    Narxi (USD $) *
                  </label>
                  <input
                    id="ed-price"
                    name="price"
                    type="number"
                    min="1"
                    step="any"
                    className="pro-input"
                    placeholder="1450"
                    value={form.price}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="ed-field">
                  <label className="ed-label" htmlFor="ed-cat">
                    Kategoriya
                  </label>
                  <select
                    id="ed-cat"
                    name="category"
                    className="pro-select"
                    value={form.category}
                    onChange={handleInputChange}
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="ed-field">
                <label className="ed-label" htmlFor="ed-img">
                  Mahsulot Rasmi (URL yoki Fayl) *
                </label>
                <input
                  id="ed-img"
                  name="image"
                  type="text"
                  className="pro-input"
                  placeholder="https://images.unsplash.com/..."
                  value={form.image}
                  onChange={handleInputChange}
                />

                <div className="quick-preset-row" style={{ marginTop: "6px" }}>
                  {QUICK_IMAGES.map((q) => (
                    <button
                      key={q.label}
                      type="button"
                      className="preset-chip"
                      onClick={() =>
                        setForm((prev) => ({ ...prev, image: q.url }))
                      }
                    >
                      + {q.label}
                    </button>
                  ))}
                  <label className="upload-lbl">
                    ↑ Fayl yuklash
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      style={{ display: "none" }}
                      onChange={handleFileUpload}
                    />
                  </label>
                </div>
              </div>

              <div className="ed-field">
                <label className="ed-label" htmlFor="ed-desc">
                  Mahsulot Izohi *
                </label>
                <textarea
                  id="ed-desc"
                  name="description"
                  className="pro-input ed-textarea"
                  placeholder="Oltin probasi, tosh karati va dizayn haqida batafsil izoh..."
                  value={form.description}
                  onChange={handleInputChange}
                />
              </div>

              {formError && <div className="ed-error">⚠ {formError}</div>}
            </form>

            <div className="editor-foot">
              <button
                type="button"
                className="btn-pro-ghost"
                style={{ flex: 0.5 }}
                onClick={() => setDrawerOpen(false)}
              >
                Bekor qilish
              </button>
              <button
                type="submit"
                form="pro-product-form"
                className="btn-pro-primary"
                style={{ flex: 1, justifyContent: "center" }}
              >
                {editingId !== null
                  ? "✓ O‘zgarishlarni Saqlash"
                  : "✦ Katalogga Qo‘shish"}
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {deleteTarget && (
        <div className="del-backdrop" onClick={() => setDeleteTarget(null)}>
          <div className="del-dialog" onClick={(e) => e.stopPropagation()}>
            <div style={{ fontSize: "30px" }}>🗑</div>
            <h3>Mahsulotni O‘chirish</h3>
            <p>
              Haqiqatan ham{" "}
              <strong style={{ color: "var(--gold-light)" }}>
                {deleteTarget.name}
              </strong>{" "}
              mahsulotini butunlay o‘chirmoqchimisiz?
            </p>
            <div style={{ display: "flex", gap: "10px" }}>
              <button
                type="button"
                className="btn-pro-ghost"
                style={{ flex: 1 }}
                onClick={() => setDeleteTarget(null)}
              >
                Bekor qilish
              </button>
              <button
                type="button"
                style={{
                  flex: 1,
                  padding: "11px",
                  borderRadius: "12px",
                  border: "none",
                  background: "#ef4444",
                  color: "#fff",
                  fontWeight: 700,
                  cursor: "pointer"
                }}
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
        <div key={toast.key} className={`pro-toast ${toast.type}`}>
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