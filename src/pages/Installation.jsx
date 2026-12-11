import { Link } from "react-router-dom";
import SectionTitle from "../components/SectionTitle";
import InstallationSteps from "../components/InstallationSteps";
import { installationHighlights } from "../data/installation";
import { otherProducts } from "../data/products";
import { company } from "../data/company";

const waNumber = String(company.contact?.whatsapp || "08111755002")
  .replace(/\D/g, "")
  .replace(/^0/, "62");

// 3 bahan pendukung resmi dari price list (Mortar, Anchor, Staples)
const supportMaterials = otherProducts.slice(-3);

export default function Installation() {
  return (
    <>
      {/* Breadcrumb */}
      <div className="breadcrumb-bar">
        <div className="container">
          <nav className="breadcrumb-custom" aria-label="breadcrumb">
            <Link to="/">Beranda</Link> / <span>Instalasi</span>
          </nav>
        </div>
      </div>

      {/* Intro + stepper 4 langkah */}
      <section className="section">
        <div className="container">
          <SectionTitle
            label="Instalasi"
            title="Pemasangan Cepat & Praktis"
            desc="DEPANEL adalah bahan siap pakai. Satu group (4 orang) dapat memasang hingga 40 m² dinding atau dak lantai dalam satu hari."
          />
          <InstallationSteps />
        </div>
      </section>

      {/* Kemudahan instalasi */}
      <section className="section section-alt">
        <div className="container">
          <SectionTitle label="Kemudahan" title="Kenapa Pemasangannya Mudah?" />
          <div className="install-highlights">
            {installationHighlights.map((h, i) => (
              <div key={i} className="install-highlight">
                <i className={`bi ${h.icon}`}></i>
                <span>{h.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bahan pendukung */}
      <section className="section">
        <div className="container">
          <SectionTitle
            label="Pendukung"
            title="Bahan Pendukung Pemasangan"
            desc="Selain panel, pemasangan membutuhkan bahan pendukung berikut (tersedia sesuai price list resmi)."
          />
          <div className="profile-contact">
            {supportMaterials.map((m) => (
              <div key={m.nama} className="contact-card">
                <i className="bi bi-box-seam"></i>
                <div>
                  <h3>{m.nama}</h3>
                  <p>{m.satuan}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="table-note">
            Panel dapat dipotong menggunakan gergaji listrik sesuai ukuran yang
            dibutuhkan.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="section section-alt">
        <div className="container">
          <div className="install-cta">
            <h3>Butuh Tim Pemasangan?</h3>
            <p>
              Konsultasikan proyek Anda — kami bantu rekomendasi produk,
              estimasi kebutuhan, hingga harga terpasang.
            </p>
            <a
              href={`https://wa.me/${waNumber}?text=Halo DEPANEL, saya ingin konsultasi soal pemasangan.`}
              target="_blank"
              rel="noreferrer"
              className="btn-depanel btn-depanel-primary"
            >
              <i className="bi bi-whatsapp"></i> Konsultasi Instalasi
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
