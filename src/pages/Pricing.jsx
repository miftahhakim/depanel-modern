import { useState } from "react";
import { Link } from "react-router-dom";
import SectionTitle from "../components/SectionTitle";
import { pricingData, priceListDate } from "../data/pricing";
import { company } from "../data/company";

const waNumber = String(company.contact?.whatsapp || "08111755002")
  .replace(/\D/g, "")
  .replace(/^0/, "62");

const rupiah = (num) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(num);

const tabs = [
  { id: "dinding", label: "Dinding" },
  { id: "lantai", label: "Dak Lantai" },
  { id: "skinless", label: "Tanpa Kulit" },
  { id: "pendukung", label: "Pendukung" },
  { id: "terpasang", label: "Harga Terpasang" },
];

export default function Pricing() {
  const [active, setActive] = useState("dinding");

  return (
    <>
      {/* Breadcrumb */}
      <div className="breadcrumb-bar">
        <div className="container">
          <nav className="breadcrumb-custom" aria-label="breadcrumb">
            <Link to="/">Beranda</Link> / <span>Daftar Harga</span>
          </nav>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <SectionTitle
            label="Daftar Harga"
            title="Price List DEPANEL"
            desc={`Harga resmi berlaku sejak ${priceListDate}. Pilih kategori untuk melihat rincian.`}
          />

          {/* Tabs kategori */}
          <div className="price-tabs">
            {tabs.map((t) => (
              <button
                key={t.id}
                className={`price-tab ${active === t.id ? "active" : ""}`}
                onClick={() => setActive(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Tabel Dinding / Dak Lantai / Tanpa Kulit */}
          {(active === "dinding" ||
            active === "lantai" ||
            active === "skinless") && (
            <div className="spec-table-wrap">
              <table className="spec-table">
                <thead>
                  <tr>
                    <th>Kode</th>
                    <th>Tebal (mm)</th>
                    <th>Lebar (mm)</th>
                    <th>Panjang (mm)</th>
                    <th>Berat</th>
                    <th>Luas (m²)</th>
                    <th>Harga / Lembar</th>
                  </tr>
                </thead>
                <tbody>
                  {pricingData[active].map((row) => (
                    <tr key={row.kode}>
                      <td>{row.kode}</td>
                      <td>{row.tebal}</td>
                      <td>{row.lebar}</td>
                      <td>{row.panjang}</td>
                      <td>{row.berat}</td>
                      <td>{row.luas}</td>
                      <td className="price">{rupiah(row.harga)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {active === "lantai" && (
            <p className="table-note">Tulangan wire mesh d6 (150x200).</p>
          )}
          {active === "skinless" && (
            <p className="table-note">Tulangan wire mesh d4 (150x150).</p>
          )}

          {/* Tabel Pendukung */}
          {active === "pendukung" && (
            <div className="spec-table-wrap">
              <table className="spec-table">
                <thead>
                  <tr>
                    <th>No</th>
                    <th>Jenis Produk</th>
                    <th>Harga</th>
                    <th>Keterangan</th>
                  </tr>
                </thead>
                <tbody>
                  {pricingData.pendukung.map((row) => (
                    <tr key={row.no}>
                      <td>{row.no}</td>
                      <td>{row.nama}</td>
                      <td className="price">{row.harga}</td>
                      <td>{row.satuan}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Tabel Harga Terpasang */}
          {active === "terpasang" && (
            <>
              <div className="spec-table-wrap">
                <table className="spec-table">
                  <thead>
                    <tr>
                      <th>No</th>
                      <th>Produk</th>
                      <th>Harga Terpasang</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pricingData.hargaTerpasang.map((row) => (
                      <tr key={row.no}>
                        <td>{row.no}</td>
                        <td>{row.produk}</td>
                        <td className="price">{row.harga}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="table-note">
                Estimasi harga terpasang untuk wilayah JABODETABEK (min. 100
                m²).
              </p>
            </>
          )}

          {/* Catatan resmi */}
          <div className="price-notes">
            <h3>Catatan Penting</h3>
            <ul>
              {pricingData.catatan.map((note) => (
                <li key={note}>
                  <i className="bi bi-info-circle"></i> {note}
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className="section-cta">
            <a
              href={`https://wa.me/${waNumber}?text=Halo DEPANEL, saya ingin meminta penawaran resmi sesuai price list ${priceListDate}.`}
              target="_blank"
              rel="noreferrer"
              className="btn-depanel btn-depanel-primary"
            >
              <i className="bi bi-whatsapp"></i> Minta Penawaran Resmi
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
