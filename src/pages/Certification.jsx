import { Link } from "react-router-dom";
import SectionTitle from "../components/SectionTitle";
import {
  certifications,
  testingInstitutions,
  fireResistanceTests,
} from "../data/certifications";
import { company } from "../data/company";

const waNumber = String(company.contact?.whatsapp || "08111755002")
  .replace(/\D/g, "")
  .replace(/^0/, "62");

export default function Certification() {
  return (
    <>
      {/* Breadcrumb */}
      <div className="breadcrumb-bar">
        <div className="container">
          <nav className="breadcrumb-custom" aria-label="breadcrumb">
            <Link to="/">Beranda</Link> / <span>Sertifikasi</span>
          </nav>
        </div>
      </div>

      {/* Lembaga penguji */}
      <section className="section">
        <div className="container">
          <SectionTitle
            label="Lembaga Penguji"
            title="Diuji oleh Lembaga Terpercaya"
            desc="Kekuatan dan performa DEPANEL telah melalui pengujian di laboratorium resmi."
          />
          <div className="profile-contact">
            {testingInstitutions.map((inst) => (
              <div key={inst.name} className="contact-card">
                <i className="bi bi-building-check"></i>
                <div>
                  <h3>{inst.name}</h3>
                  <p>{inst.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9 jenis pengujian */}
      <section className="section section-alt">
        <div className="container">
          <SectionTitle
            label="Jenis Pengujian"
            title="9 Pengujian yang Telah Dilakukan"
            desc="Seluruh pengujian di bawah merupakan data resmi dari website dan price list DEPANEL."
          />
          <div className="cert-grid">
            {certifications.map((c, i) => (
              <div key={c.id} className="cert-card">
                <div className="cert-head">
                  <span className="cert-num">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="cert-icon">
                    <i className={`bi ${c.icon}`}></i>
                  </div>
                </div>
                <h3 className="cert-title">{c.title}</h3>
                <p className="cert-subtitle">{c.subtitle}</p>
                <span className="cert-inst">
                  <i className="bi bi-patch-check"></i> {c.institution}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detail hasil uji ketahanan api */}
      <section className="section">
        <div className="container">
          <SectionTitle
            label="Bukti Uji"
            title="Hasil Uji Ketahanan Api"
            desc="Dua laporan pengujian resmi menegaskan performa DEPANEL terhadap api. Angka di bawah dikutip langsung dari dokumen."
          />
          <div className="fire-test-grid">
            {fireResistanceTests.map((t) => (
              <div key={t.id} className="fire-test-card">
                <div className="fire-test-head">
                  <div className="fire-test-icon">
                    <i className="bi bi-fire"></i>
                  </div>
                  <div>
                    <h3>{t.institution}</h3>
                    <span className="fire-test-method">{t.method}</span>
                  </div>
                </div>

                <div className="fire-test-result">
                  <span className="fire-test-result-label">Hasil</span>
                  <strong>{t.result}</strong>
                  <p>{t.summary}</p>
                </div>

                <dl className="fire-test-details">
                  {t.details.map((d) => (
                    <div key={d.label} className="fire-test-row">
                      <dt>{d.label}</dt>
                      <dd>{d.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="fire-test-meta">
                  <span>
                    <i className="bi bi-file-earmark-text"></i> No.{" "}
                    {t.reportNumber}
                  </span>
                  <span>
                    <i className="bi bi-calendar3"></i> {t.testDate}
                  </span>
                  <span>
                    <i className="bi bi-rulers"></i> Tebal {t.sampleThickness}{" "}
                    mm
                  </span>
                </div>

                <a
                  href={t.documentPath}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-depanel btn-depanel-outline fire-test-doc"
                >
                  <i className="bi bi-download"></i> Unduh Dokumen
                </a>
              </div>
            ))}
          </div>
          <p
            className="table-note"
            style={{ textAlign: "center", marginTop: 20 }}
          >
            Letakkan file PDF sertifikat di <code>public/documents/</code>{" "}
            dengan nama sesuai <code>documentPath</code> agar tombol unduh
            aktif.
          </p>
        </div>
      </section>

      {/* Dokumen sertifikat */}
      <section className="section section-alt">
        <div className="container">
          <div className="cert-docs">
            <div className="cert-docs-icon">
              <i className="bi bi-file-earmark-pdf"></i>
            </div>
            <h3>Dokumen Sertifikat & Hasil Uji Lainnya</h3>
            <p>
              Dokumen lengkap sertifikat dan hasil pengujian lainnya tersedia
              atas permintaan. Hubungi kami untuk mendapatkan salinan resmi.
            </p>
            <a
              href={`https://wa.me/${waNumber}?text=Halo DEPANEL, saya ingin meminta dokumen sertifikat dan hasil uji.`}
              target="_blank"
              rel="noreferrer"
              className="btn-depanel btn-depanel-primary"
            >
              <i className="bi bi-whatsapp"></i> Minta Dokumen
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container">
          <div className="install-cta">
            <h3>Punya Pertanyaan tentang Hasil Uji?</h3>
            <p>
              Tim kami siap menjelaskan detail metodologi dan hasil pengujian
              DEPANEL sesuai kebutuhan proyek Anda.
            </p>
            <a
              href={`https://wa.me/${waNumber}?text=Halo DEPANEL, saya ingin bertanya tentang hasil uji produk.`}
              target="_blank"
              rel="noreferrer"
              className="btn-depanel btn-depanel-primary"
            >
              <i className="bi bi-whatsapp"></i> Konsultasi Sekarang
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
