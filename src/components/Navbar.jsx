import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { company } from "../data/company";

// Struktur navigasi mengikuti website existing
const navLinks = [
  { to: "/", label: "Beranda" },
  { to: "/profil", label: "Profil" },
  { to: "/produk", label: "Produk" },
  { to: "/keunggulan", label: "Keunggulan" },
  { to: "/instalasi", label: "Instalasi" },
  { to: "/sertifikasi", label: "Sertifikasi" },
  { to: "/project", label: "Project" },
  { to: "/galeri", label: "Galeri" },
  { to: "/harga", label: "Harga" },
  { to: "/kontak", label: "Kontak" },
];

// Konversi nomor ke format wa.me (0811... -> 62811...)
const waNumber = String(company.contact?.whatsapp || "08132010895")
  .replace(/\D/g, "")
  .replace(/^0/, "62");

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // Efek saat halaman di-scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Tutup menu mobile setiap pindah halaman
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header className={`navbar-depanel ${scrolled ? "is-scrolled" : ""}`}>
        <div className="container">
          <div className="navbar-inner">
            {/* Logo */}
            <Link
              to="/"
              className="navbar-brand-custom"
              aria-label="DEPANEL - Beranda"
            >
              <img
                src="/images/logo depanel.jpg"
                alt="DEPANEL - PT Mandiri Panel Nusantara"
                className="navbar-logo"
              />
            </Link>

            {/* Menu desktop */}
            <nav className="navbar-menu" aria-label="Navigasi utama">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === "/"}
                  className={({ isActive }) =>
                    isActive ? "nav-link-custom active" : "nav-link-custom"
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            {/* CTA + tombol mobile */}
            <div className="navbar-actions">
              <a
                href={`https://wa.me/${waNumber}`}
                target="_blank"
                rel="noreferrer"
                className="btn-depanel btn-depanel-primary btn-nav-cta"
              >
                Hubungi Kami
              </a>
              <button
                className={`navbar-toggle ${open ? "open" : ""}`}
                onClick={() => setOpen(!open)}
                aria-label="Buka menu navigasi"
              >
                <span></span>
                <span></span>
                <span></span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Overlay gelap saat menu mobile terbuka */}
      <div
        className={`mobile-overlay ${open ? "open" : ""}`}
        onClick={() => setOpen(false)}
      ></div>

      {/* Drawer menu mobile */}
      <aside className={`mobile-menu ${open ? "open" : ""}`}>
        <div className="mobile-menu-header">
          <img
            src="/images/logo depanel.jpg"
            alt="DEPANEL"
            className="mobile-logo"
          />
          <button
            className="mobile-close"
            onClick={() => setOpen(false)}
            aria-label="Tutup menu"
          >
            <i className="bi bi-x-lg"></i>
          </button>
        </div>

        <nav className="mobile-nav" aria-label="Navigasi mobile">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                isActive ? "mobile-link active" : "mobile-link"
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <a
          href={`https://wa.me/${waNumber}`}
          target="_blank"
          rel="noreferrer"
          className="btn-depanel btn-depanel-primary mobile-cta"
        >
          Hubungi Kami
        </a>
      </aside>
    </>
  );
}
