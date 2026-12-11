import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import Reveal from "../components/Reveal";
import SectionTitle from "../components/SectionTitle";
import FeatureCard from "../components/FeatureCard";
import ProductCard from "../components/ProductCard";
import InstallationSteps from "../components/InstallationSteps";
import ProjectCard from "../components/ProjectCard";
import VideoCard from "../components/VideoCard";
import { features } from "../data/features";
import { products } from "../data/products";
import { projects } from "../data/projects";
import { videos } from "../data/videos";
import { company } from "../data/company";

const waNumber = String(company.contact?.whatsapp || "08111755002")
  .replace(/\D/g, "")
  .replace(/^0/, "62");

export default function Home() {
  return (
    <>
      <Hero />

      {/* Keunggulan */}
      <section className="section">
        <div className="container">
          <Reveal>
            <SectionTitle
              label="Keunggulan"
              title="Mengapa Memilih DEPANEL?"
              desc="Panel beton ringan dengan keunggulan yang telah teruji secara laboratorium."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="feature-grid">
              {features.slice(0, 6).map((f) => (
                <FeatureCard key={f.id} feature={f} />
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="section-cta">
              <Link
                to="/keunggulan"
                className="btn-depanel btn-depanel-outline"
              >
                Lihat Semua Keunggulan
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Produk */}
      <section className="section section-alt">
        <div className="container">
          <Reveal>
            <SectionTitle
              label="Produk"
              title="Pilihan Panel DEPANEL"
              desc="Tersedia untuk kebutuhan dinding maupun dak lantai dalam berbagai ketebalan."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="product-grid">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* About */}
      <section className="section">
        <div className="container">
          <div className="about-grid">
            <Reveal>
              <div className="about-visual">
                <img
                  src="/images/about-depanel.jpg"
                  alt="Panel beton ringan DEPANEL"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                <div className="about-badge">
                  <strong>10+</strong>
                  <span>Tahun Pengalaman</span>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="about-content">
                <span className="section-label">Tentang DEPANEL</span>
                <h2 className="section-title" style={{ textAlign: "left" }}>
                  Solusi Beton Ringan untuk Konstruksi Modern
                </h2>
                <p className="about-desc">{company.description}</p>
                <ul className="about-list">
                  <li>
                    <i className="bi bi-check-circle-fill"></i> Tersertifikasi
                    Puskim & Sucofindo
                  </li>
                  <li>
                    <i className="bi bi-check-circle-fill"></i> Material
                    berkualitas tinggi
                  </li>
                  <li>
                    <i className="bi bi-check-circle-fill"></i> Pemasangan cepat
                    & praktis
                  </li>
                  <li>
                    <i className="bi bi-check-circle-fill"></i> Harga kompetitif
                  </li>
                </ul>
                <Link to="/profil" className="btn-depanel btn-depanel-primary">
                  Selengkapnya
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Instalasi */}
      <section className="section section-alt">
        <div className="container">
          <Reveal>
            <SectionTitle
              label="Instalasi"
              title="Proses Pemasangan Cepat & Mudah"
              desc="4 orang dapat memasang hingga 40 m² dinding atau dak lantai dalam satu hari."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <InstallationSteps />
          </Reveal>
          <Reveal delay={0.15}>
            <div className="section-cta">
              <Link to="/instalasi" className="btn-depanel btn-depanel-outline">
                Panduan Instalasi Lengkap
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Project */}
      <section className="section">
        <div className="container">
          <Reveal>
            <SectionTitle
              label="Project"
              title="Dipercaya untuk Berbagai Proyek"
              desc="DEPANEL telah digunakan dalam berbagai proyek konstruksi di seluruh Indonesia."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="project-grid">
              {projects.slice(0, 6).map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="section-cta">
              <Link to="/project" className="btn-depanel btn-depanel-outline">
                Lihat Semua Project
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Video */}
      <section className="section section-alt">
        <div className="container">
          <Reveal>
            <SectionTitle
              label="Video"
              title="Lihat DEPANEL dalam Aksi"
              desc="Saksikan video company profile, pemasangan, dan pengujian produk."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="video-grid">
              {videos.slice(0, 4).map((v) => (
                <VideoCard key={v.id} video={v} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <Reveal>
            <div className="cta-content">
              <h2 className="cta-title">
                Siap Menggunakan DEPANEL untuk Proyek Anda?
              </h2>
              <p className="cta-desc">
                Konsultasikan kebutuhan konstruksi Anda dengan tim ahli kami.
                Dapatkan rekomendasi produk dan estimasi harga terbaik.
              </p>
              <div className="cta-buttons">
                <a
                  href={`https://wa.me/${waNumber}?text=${encodeURIComponent("Halo DEPANEL, saya ingin konsultasi.")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-depanel btn-depanel-white"
                >
                  Konsultasi Sekarang
                </a>
                <Link
                  to="/kontak"
                  className="btn-depanel btn-depanel-outline"
                  style={{ borderColor: "#fff", color: "#fff" }}
                >
                  Hubungi Kami
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
