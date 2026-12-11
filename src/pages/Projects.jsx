import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import SectionTitle from "../components/SectionTitle";
import ProjectCard from "../components/ProjectCard";
import { projects, projectCategories } from "../data/projects";
import { company } from "../data/company";

const waNumber = String(company.contact?.whatsapp || "08111755002")
  .replace(/\D/g, "")
  .replace(/^0/, "62");

// Konversi URL YouTube ke embed
function toEmbedUrl(url) {
  if (!url) return null;
  const m = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([\w-]{11})/,
  );
  return m ? `https://www.youtube.com/embed/${m[1]}` : null;
}

export default function Projects() {
  const [active, setActive] = useState("semua");
  const [selected, setSelected] = useState(null); // project yang dibuka
  const [bigPhoto, setBigPhoto] = useState(null); // foto yang di-zoom

  const filtered =
    active === "semua"
      ? projects
      : projects.filter((p) => p.category === active);

  // Tutup modal dengan tombol Esc
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setBigPhoto(null);
        setSelected(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const embedUrl = selected ? toEmbedUrl(selected.videoUrl) : null;

  return (
    <>
      {/* Breadcrumb */}
      <div className="breadcrumb-bar">
        <div className="container">
          <nav className="breadcrumb-custom" aria-label="breadcrumb">
            <Link to="/">Beranda</Link> / <span>Project</span>
          </nav>
        </div>
      </div>

      {/* Grid project + filter */}
      <section className="section">
        <div className="container">
          <SectionTitle
            label="Portfolio"
            title="Dipercaya untuk Berbagai Proyek"
            desc="DEPANEL telah digunakan dalam berbagai proyek konstruksi di seluruh Indonesia, mulai dari perumahan hingga infrastruktur."
          />

          <div className="price-tabs">
            {projectCategories.map((c) => (
              <button
                key={c.id}
                className={`price-tab ${active === c.id ? "active" : ""}`}
                onClick={() => setActive(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="project-grid">
            {filtered.map((p) => (
              <ProjectCard
                key={p.id}
                project={p}
                onClick={() => setSelected(p)}
              />
            ))}
          </div>

          {filtered.length === 0 && (
            <p
              className="table-note"
              style={{ textAlign: "center", marginTop: 32 }}
            >
              Belum ada project untuk kategori ini.
            </p>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="section section-alt">
        <div className="container">
          <div className="install-cta">
            <h3>Ingin Proyek Anda Selanjutnya Pakai DEPANEL?</h3>
            <p>
              Konsultasikan kebutuhan material konstruksi Anda dengan tim kami.
              Kami bantu rekomendasi produk, estimasi kebutuhan, hingga harga
              terpasang.
            </p>
            <a
              href={`https://wa.me/${waNumber}?text=Halo DEPANEL, saya ingin konsultasi untuk proyek saya.`}
              target="_blank"
              rel="noreferrer"
              className="btn-depanel btn-depanel-primary"
            >
              <i className="bi bi-whatsapp"></i> Konsultasi Proyek
            </a>
          </div>
        </div>
      </section>

      {/* ===== LIGHTBOX GALERI ===== */}
      {selected && (
        <div
          className="gallery-modal"
          onClick={() => {
            setSelected(null);
            setBigPhoto(null);
          }}
        >
          <div
            className="gallery-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="gallery-modal-close"
              onClick={() => {
                setSelected(null);
                setBigPhoto(null);
              }}
              aria-label="Tutup galeri"
            >
              <i className="bi bi-x-lg"></i>
            </button>

            <div className="gallery-modal-head">
              <span className="project-card-category">
                {selected.categoryLabel}
              </span>
              <h3>{selected.title}</h3>
              <div
                className="project-card-meta"
                style={{ color: "var(--color-grey-500)" }}
              >
                {selected.location &&
                  selected.location !== "DATA PERLU DIKONFIRMASI" && (
                    <span style={{ color: "var(--color-grey-500)" }}>
                      <i className="bi bi-geo-alt"></i> {selected.location}
                    </span>
                  )}
                {selected.year &&
                  selected.year !== "DATA PERLU DIKONFIRMASI" && (
                    <span style={{ color: "var(--color-grey-500)" }}>
                      <i className="bi bi-calendar3"></i> {selected.year}
                    </span>
                  )}
              </div>
            </div>

            {/* Video (kalau ada) */}
            {embedUrl && (
              <div className="gallery-modal-video">
                <iframe
                  src={embedUrl}
                  title={selected.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            )}

            {/* Grid foto */}
            <div className="gallery-photo-grid">
              {(selected.photos || []).map((src, i) => (
                <div
                  key={i}
                  className="gallery-photo-thumb"
                  onClick={() => setBigPhoto(src)}
                >
                  <img
                    src={src}
                    alt={`${selected.title} - foto ${i + 1}`}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </div>
              ))}
            </div>

            {!selected.photos?.length && (
              <p className="table-note" style={{ textAlign: "center" }}>
                Dokumentasi foto segera tersedia.
              </p>
            )}
          </div>
        </div>
      )}

      {/* ===== ZOOM FOTO ===== */}
      {bigPhoto && (
        <div className="photo-zoom" onClick={() => setBigPhoto(null)}>
          <img src={bigPhoto} alt="Foto proyek DEPANEL" />
          <button className="photo-zoom-close" aria-label="Tutup foto">
            <i className="bi bi-x-lg"></i>
          </button>
        </div>
      )}
    </>
  );
}
