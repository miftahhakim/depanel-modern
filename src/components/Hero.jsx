import { Link } from "react-router-dom";
import { company } from "../data/company";

const waNumber = String(company.contact?.whatsapp || "08132010895")
  .replace(/\D/g, "")
  .replace(/^0/, "62");

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content">
            <span className="section-label">Precast Beton Ringan</span>
            <h1 className="hero-title">
              Panel Beton Ringan untuk Konstruksi yang Lebih <span>Cepat</span>
            </h1>
            <p className="hero-desc">
              DEPANEL adalah panel beton ringan untuk dinding dan dak lantai,
              pengganti dinding dan dak konvensional. Cepat dipasang, kuat
              secara struktural, dan hemat biaya.
            </p>
            <div className="hero-cta">
              <Link to="/produk" className="btn-depanel btn-depanel-primary">
                Lihat Produk
              </Link>
              <a
                href={`https://wa.me/${waNumber}`}
                target="_blank"
                rel="noreferrer"
                className="btn-depanel btn-depanel-outline"
              >
                Hubungi Kami
              </a>
            </div>
            <div className="hero-stats">
              <div>
                <strong>700</strong>
                <span>kg/m³ berat jenis</span>
              </div>
              <div>
                <strong>40 m²</strong>
                <span>terpasang / hari</span>
              </div>
              <div>
                <strong>1.043°C</strong>
                <span>tahan api</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <img
              src="/images/hero-depanel.jpg"
              alt="Pemasangan panel beton ringan DEPANEL"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
            <div className="hero-badge-card">
              <i className="bi bi-patch-check-fill"></i>
              <div>
                <strong>Teruji Laboratorium</strong>
                <span>Sucofindo & Puskim Bandung</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
