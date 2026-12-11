import { useState } from "react";
import { Link } from "react-router-dom";
import SectionTitle from "../components/SectionTitle";
import { company } from "../data/company";

const waNumber = String(company.contact?.whatsapp || "08111755002")
  .replace(/\D/g, "")
  .replace(/^0/, "62");

export default function Contact() {
  const [form, setForm] = useState({
    nama: "",
    email: "",
    whatsapp: "",
    pesan: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Saat dikirim, pesan otomatis terbuka di WhatsApp
  const handleSubmit = (e) => {
    e.preventDefault();
    const text =
      `Halo DEPANEL, saya ingin bertanya.%0A%0A` +
      `Nama: ${form.nama}%0A` +
      `Email: ${form.email}%0A` +
      `No. WhatsApp: ${form.whatsapp}%0A%0A` +
      `Kebutuhan / Pesan:%0A${form.pesan}`;
    window.open(`https://wa.me/${waNumber}?text=${text}`, "_blank");
  };

  return (
    <>
      {/* Breadcrumb */}
      <div className="breadcrumb-bar">
        <div className="container">
          <nav className="breadcrumb-custom" aria-label="breadcrumb">
            <Link to="/">Beranda</Link> / <span>Kontak</span>
          </nav>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <SectionTitle
            label="Kontak"
            title="Hubungi Kami"
            desc="Konsultasikan kebutuhan dinding atau dak lantai proyek Anda. Tim kami siap membantu."
          />

          <div className="contact-grid">
            {/* Kolom info kontak */}
            <div className="contact-info">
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
                  <a
                    href={`https://wa.me/${waNumber}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Chat sekarang <i className="bi bi-arrow-right"></i>
                  </a>
                </div>
              </div>

              <div className="contact-card">
                <i className="bi bi-envelope-fill"></i>
                <div>
                  <h3>Email</h3>
                  <p>{company.contact?.email}</p>
                  <a href={`mailto:${company.contact?.email}`}>
                    Kirim email <i className="bi bi-arrow-right"></i>
                  </a>
                </div>
              </div>

              {/* Tombol sosmed */}
              <div className="contact-social">
                {(company.socialMedia || []).map((s, i) => (
                  <a
                    key={i}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.name || s.platform}
                  >
                    <i className={`bi ${s.icon}`}></i>
                  </a>
                ))}
              </div>
            </div>

            {/* Kolom form */}
            <form className="contact-form" onSubmit={handleSubmit}>
              <h3 className="contact-form-title">Kirim Pesan</h3>

              <div className="form-group">
                <label htmlFor="nama">Nama Lengkap</label>
                <input
                  id="nama"
                  name="nama"
                  type="text"
                  placeholder="Nama Anda"
                  value={form.nama}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="email@contoh.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="whatsapp">No. WhatsApp</label>
                  <input
                    id="whatsapp"
                    name="whatsapp"
                    type="tel"
                    placeholder="08xxxxxxxxxx"
                    value={form.whatsapp}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="pesan">Kebutuhan / Pesan</label>
                <textarea
                  id="pesan"
                  name="pesan"
                  rows="5"
                  placeholder="Contoh: Butuh estimasi dinding DEPANEL 75 untuk rumah 2 lantai..."
                  value={form.pesan}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn-depanel btn-depanel-primary btn-block"
              >
                <i className="bi bi-whatsapp"></i> Kirim Pesan via WhatsApp
              </button>
            </form>
          </div>

          {/* Peta lokasi */}
          <div className="contact-map">
            <iframe
              title="Lokasi PT Mandiri Panel Nusantara"
              src={`https://www.google.com/maps?q=${encodeURIComponent(
                company.contact?.address || "Cileungsi, Bogor",
              )}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>
    </>
  );
}
