import { Link } from "react-router-dom";
import SectionTitle from "../components/SectionTitle";
import FeatureCard from "../components/FeatureCard";
import { company } from "../data/company";

// Slogan resmi dari website existing
const slogans = ["Cepat", "Kuat", "Hemat", "Rapih", "Praktis"];

// Fakta kunci (angka resmi dari halaman keunggulan/sertifikasi)
const facts = [
  {
    id: "berat",
    icon: "bi-feather",
    title: "±700 kg/m³",
    shortDesc: "Berat jenis panel — lebih ringan daripada air.",
  },
  {
    id: "cepat",
    icon: "bi-lightning-charge",
    title: "40 m² / hari",
    shortDesc: "Kecepatan pemasangan oleh 1 group (4 orang).",
  },
  {
    id: "api",
    icon: "bi-fire",
    title: "1.043°C",
    shortDesc: "Tahan api; suhu sisi luar hanya 80°C.",
  },
  {
    id: "uji",
    icon: "bi-patch-check",
    title: "PUSKIM PU & Sucofindo",
    shortDesc: "Lembaga penguji kekuatan DEPANEL.",
  },
];

export default function Profile() {
  return (
    <>
      {/* Breadcrumb */}
      <div className="breadcrumb-bar">
        <div className="container">
          <nav className="breadcrumb-custom" aria-label="breadcrumb">
            <Link to="/">Beranda</Link> / <span>Profil</span>
          </nav>
        </div>
      </div>

      {/* Tentang perusahaan */}
      <section className="section">
        <div className="container">
          <div className="about-grid">
            <div className="about-visual">
              <img
                src="/images/about-depanel.jpg"
                alt="Profil DEPANEL - PT Mandiri Panel Nusantara"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              <div className="about-badge">
                <strong>MPN</strong>
                <span>Mandiri Panel Nusantara</span>
              </div>
            </div>
            <div className="about-content">
              <span className="section-label">Profil Perusahaan</span>
              <h2 className="section-title" style={{ textAlign: "left" }}>
                {company.fullName}
              </h2>
              <p className="about-desc">{company.description}</p>
              <p className="about-desc">{company.about}</p>
              <div className="slogan-row">
                {slogans.map((s) => (
                  <span key={s} className="slogan-chip">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fakta kunci */}
      <section className="section section-alt">
        <div className="container">
          <SectionTitle
            label="Fakta Kunci"
            title="DEPANEL dalam Angka"
            desc="Angka-angka utama yang membuktikan performa panel beton ringan DEPANEL."
          />
          <div className="feature-grid feature-grid-four">
            {facts.map((f) => (
              <FeatureCard key={f.id} feature={f} />
            ))}
          </div>
        </div>
      </section>

      {/* Kontak kantor & pabrik */}
      <section className="section">
        <div className="container">
          <SectionTitle
            label="Kontak"
            title="Kantor & Pabrik"
            desc="Kunjungi atau hubungi kami untuk konsultasi dan pemesanan."
          />
          <div className="profile-contact">
            <div className="contact-card">
              <i className="bi bi-geo-alt-fill"></i>
              <div>
                <h3>Alamat</h3>
                <p>{company.contact?.address}</p>
              </div>
            </div>
            <div className="contact-card">
              <i className="bi bi-whatsapp"></i>
              <div>
                <h3>WhatsApp</h3>
                <p>{company.contact?.whatsapp}</p>
              </div>
            </div>
            <div className="contact-card">
              <i className="bi bi-envelope-fill"></i>
              <div>
                <h3>Email</h3>
                <p>{company.contact?.email}</p>
              </div>
            </div>
          </div>
          <div className="section-cta">
            <Link to="/kontak" className="btn-depanel btn-depanel-primary">
              Hubungi Kami
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
