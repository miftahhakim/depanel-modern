import { Link } from "react-router-dom";
import { company } from "../data/company";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div>
            <div className="footer-brand">
              <span className="footer-logo-chip">
                <img
                  src="/images/logo depanel.jpg"
                  alt="DEPANEL - PT Mandiri Panel Nusantara"
                />
              </span>
            </div>
            <p className="footer-desc">
              Precast beton ringan untuk dinding dan dak lantai.{" "}
              {company.tagline}.
            </p>
            <div className="footer-social">
              {company.socialMedia.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.name}
                >
                  <i className={`bi ${s.icon}`}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Navigasi */}
          <div>
            <h5 className="footer-title">Navigasi</h5>
            <Link className="footer-link" to="/profil">
              Tentang Kami
            </Link>
            <Link className="footer-link" to="/produk">
              Produk
            </Link>
            <Link className="footer-link" to="/keunggulan">
              Keunggulan
            </Link>
            <Link className="footer-link" to="/instalasi">
              Instalasi
            </Link>
            <Link className="footer-link" to="/project">
              Project
            </Link>
            <Link className="footer-link" to="/galeri">
              Galeri
            </Link>
            <Link className="footer-link" to="/kontak">
              Kontak
            </Link>
          </div>

          {/* Produk */}
          <div>
            <h5 className="footer-title">Produk</h5>
            <Link className="footer-link" to="/produk/depanel-dinding-50">
              Dinding 50
            </Link>
            <Link className="footer-link" to="/produk/depanel-dinding-75">
              Dinding 75
            </Link>
            <Link className="footer-link" to="/produk/depanel-dinding-100">
              Dinding 100
            </Link>
            <Link className="footer-link" to="/produk/depanel-lantai-75">
              Dak Lantai 75
            </Link>
            <Link className="footer-link" to="/produk/depanel-lantai-100">
              Dak Lantai 100
            </Link>
          </div>

          {/* Kontak */}
          <div>
            <h5 className="footer-title">Kontak</h5>
            <p className="footer-contact">
              <i className="bi bi-geo-alt"></i> {company.contact.address}
            </p>
            <p className="footer-contact">
              <i className="bi bi-whatsapp"></i> {company.contact.whatsapp}
            </p>
            <p className="footer-contact">
              <i className="bi bi-envelope"></i> {company.contact.email}
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {year} {company.fullName}. Hak cipta dilindungi.
          </span>
          <span>DEPANEL — Precast Beton Ringan</span>
        </div>
      </div>
    </footer>
  );
}
