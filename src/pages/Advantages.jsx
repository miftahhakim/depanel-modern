import { Link } from "react-router-dom";
import SectionTitle from "../components/SectionTitle";
import { features } from "../data/features";
import { company } from "../data/company";

const waNumber = String(company.contact?.whatsapp || "08111755002")
  .replace(/\D/g, "")
  .replace(/^0/, "62");

export default function Advantages() {
  return (
    <>
      {/* Breadcrumb */}
      <div className="breadcrumb-bar">
        <div className="container">
          <nav className="breadcrumb-custom" aria-label="breadcrumb">
            <Link to="/">Beranda</Link> / <span>Keunggulan</span>
          </nav>
        </div>
      </div>

      {/* 9 Keunggulan lengkap */}
      <section className="section">
        <div className="container">
          <SectionTitle
            label="Keunggulan"
            title="9 Keunggulan DEPANEL"
            desc="Seluruh keunggulan di bawah telah melalui pengujian di laboratorium Sucofindo dan Puskim Bandung."
          />
          <div className="adv-grid">
            {features.map((f, i) => (
              <div key={f.id} className="adv-card">
                <div className="adv-head">
                  <span className="adv-num">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="adv-icon">
                    <i className={`bi ${f.icon}`}></i>
                  </div>
                  <h3>{f.title}</h3>
                </div>
                <p className="adv-desc">{f.description}</p>
                {f.detail && <p className="adv-detail">{f.detail}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tabel perbandingan */}
      <section className="section section-alt">
        <div className="container">
          <SectionTitle
            label="Perbandingan"
            title="DEPANEL vs Material Konvensional"
            desc="Perbandingan berdasarkan klaim resmi dan hasil uji laboratorium DEPANEL."
          />
          <div className="spec-table-wrap">
            <table className="spec-table">
              <thead>
                <tr>
                  <th>Parameter</th>
                  <th>DEPANEL</th>
                  <th>Bata Merah</th>
                  <th>Bata Ringan</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Berat dinding per m² (tebal 75 mm)</td>
                  <td className="price">± 54 kg</td>
                  <td>± 250 kg</td>
                  <td>—</td>
                </tr>
                <tr>
                  <td>Kuat lentur teruji laboratorium</td>
                  <td className="price">Ada</td>
                  <td>Tidak</td>
                  <td>Tidak</td>
                </tr>
                <tr>
                  <td>Pemasangan tanpa plester aci</td>
                  <td className="price">Ya</td>
                  <td>Tidak</td>
                  <td>Tidak</td>
                </tr>
                <tr>
                  <td>Kecepatan pasang 40 m²/hari (4 orang)</td>
                  <td className="price">Ya</td>
                  <td>—</td>
                  <td>—</td>
                </tr>
                <tr>
                  <td>Tahan api teruji (1.043°C sisi dalam)</td>
                  <td className="price">Ya</td>
                  <td>—</td>
                  <td>—</td>
                </tr>
                <tr>
                  <td>Kedap air teruji</td>
                  <td className="price">Ya</td>
                  <td>—</td>
                  <td>—</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="table-note">
            Sumber: halaman Keunggulan depanel.co.id serta hasil uji Sucofindo &
            Puskim Bandung. Tanda "—" berarti tidak diklaim pada sumber resmi.
          </p>
          <div className="section-cta">
            <a
              href={`https://wa.me/${waNumber}?text=Halo DEPANEL, saya ingin konsultasi tentang keunggulan produk.`}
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
