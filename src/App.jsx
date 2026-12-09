import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LoginModal from "./components/LoginModal";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import Collections from "./pages/Collections";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Admin from "./pages/Admin";

const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: "Aurelia Royal Brilliance Uzuk",
    price: 1450,
    category: "Uzuklar",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80",
    description: "750 probali oq oltin va 1.2 karatli sof olmos bilan bezatilgan eksklyuziv nikoh uzugi."
  },
  {
    id: 2,
    name: "Imperial Gold Marjon",
    price: 2100,
    category: "Marjonlar",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
    description: "Italiya ustalari tomonidan qo'l mehnati bilan ishlangan 585 probali nafis oltin marjon."
  },
  {
    id: 3,
    name: "Celestial Diamond Sirg'alar",
    price: 980,
    category: "Sirg'alar",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
    description: "Kechki bazmlar uchun mo'ljallangan yorqin nur taratuvchi olmos ko'zli sirg'alar."
  },
  {
    id: 4,
    name: "Sovereign Chronograph Oltin Soat",
    price: 3400,
    category: "Soatlar",
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=800&q=80",
    description: "Sapfir oynali va 18K pushti oltin korpusli shveytsarcha mexanizmga ega hashamatli soat."
  },
  {
    id: 5,
    name: "Empress Emerald Bilaguzuk",
    price: 1790,
    category: "Bilaguzuklar",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80",
    description: "Tabiiy zumrad toshlari va sariq oltin uyg'unligidagi zamonaviy bilaguzuk."
  },
  {
    id: 6,
    name: "Veloura Solitaire Kulon",
    price: 850,
    category: "Marjonlar",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80",
    description: "Kundalik va tantanali uslubga mos keluvchi nozik zanjirli oltin kulon."
  }
];

export default function App() {
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem("aurelia_jewelry_products");
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [isAdmin, setIsAdmin] = useState(() => {
    return localStorage.getItem("aurelia_admin_auth") === "true";
  });

  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("aurelia_jewelry_products", JSON.stringify(products));
  }, [products]);

  const handleLoginSuccess = () => {
    setIsAdmin(true);
    localStorage.setItem("aurelia_admin_auth", "true");
    setIsLoginModalOpen(false);
  };

  const handleLogout = () => {
    setIsAdmin(false);
    localStorage.removeItem("aurelia_admin_auth");
  };

  // CRUD Funksiyalari
  const addProduct = (newProduct) => {
    const item = {
      ...newProduct,
      id: Date.now(),
      price: Number(newProduct.price)
    };
    setProducts((prev) => [item, ...prev]);
  };

  const updateProduct = (updatedProduct) => {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === updatedProduct.id
          ? { ...updatedProduct, price: Number(updatedProduct.price) }
          : item
      )
    );
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <Router>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');

        :root {
          --bg-primary: #09090b;
          --bg-secondary: #121216;
          --bg-card: #18181d;
          --gold-primary: #d4af37;
          --gold-light: #f3e5ab;
          --gold-dark: #aa8220;
          --text-main: #f8fafc;
          --text-muted: #94a3b8;
          --border-gold: rgba(212, 175, 55, 0.22);
          --glass-bg: rgba(18, 18, 22, 0.78);
        }

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          background-color: var(--bg-primary);
          color: var(--text-main);
          font-family: 'Plus Jakarta Sans', sans-serif;
          overflow-x: hidden;
          line-height: 1.6;
        }

        h1, h2, h3, .serif-font {
          font-family: 'Cormorant Garamond', serif;
        }

        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: var(--bg-primary);
        }
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, var(--gold-dark), var(--gold-primary));
          border-radius: 4px;
        }

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(28px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.92);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes shimmerGold {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }

        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }

        .animate-fade-up {
          animation: fadeUp 0.75s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .gold-gradient-text {
          background: linear-gradient(90deg, #d4af37, #fff3c4, #d4af37);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmerGold 5s linear infinite;
        }

        .app-shell {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }

        .main-content {
          flex: 1;
          padding-top: 80px;
        }
      `}</style>

      <div className="app-shell">
        <Navbar
          isAdmin={isAdmin}
          onOpenLogin={() => setIsLoginModalOpen(true)}
          onLogout={handleLogout}
        />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home products={products} />} />
            <Route path="/catalog" element={<Catalog products={products} />} />
            <Route path="/collections" element={<Collections products={products} />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route
              path="/admin"
              element={
                isAdmin ? (
                  <Admin
                    products={products}
                    onAdd={addProduct}
                    onUpdate={updateProduct}
                    onDelete={deleteProduct}
                    onLogout={handleLogout}
                  />
                ) : (
                  <Navigate to="/" replace />
                )
              }
            />
          </Routes>
        </main>

        <Footer />

        <LoginModal
          isOpen={isLoginModalOpen}
          onClose={() => setIsLoginModalOpen(false)}
          onSuccess={handleLoginSuccess}
        />
      </div>
    </Router>
  );
}