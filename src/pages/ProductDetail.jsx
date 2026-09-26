import { Link, useParams } from "react-router-dom";
import { products } from "../data/products";
import { features } from "../data/features";
import { company } from "../data/company";
import FeatureCard from "../components/FeatureCard";

const waNumber = String(company.contact?.whatsapp || "08132010895")
  .replace(/\D/g, "")
  .replace(/^0/, "62");

// Format angka jadi Rupiah
const rupiah = (num) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(num);

export default function ProductDetail() {
  const { slug } = useParams();
  const product = products.find((p) => p.id === slug);

  // Kalau produk tidak ditemukan
  if (!product) {
    return (
      <main className="section">
        <div className="container text-center">
          <h1 className="section-title">Produk Tidak Ditemukan</h1>
          <p className="section-desc mx-auto">
            Produk yang Anda cari tidak tersedia atau tautan salah.
          </p>
          <Link to="/produk" className="btn-depanel btn-depanel-primary">
            Kembali ke Produk
          </Link>
        </div>
      </main>
    );
  }

  const categoryLabel =
    product.category === "dinding" ? "Dinding" : "Dak Lantai";

  return (
    <>
      {/* Breadcrumb */}
      <div className="breadcrumb-bar">
        <div className="container">
          <nav className="breadcrumb-custom" aria-label="breadcrumb">
            <Link to="/">Beranda</Link> / <Link to="/produk">Produk</Link> /{" "}
            <span>{product.name}</span>
          </nav>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {/* Grid: media + info */}
          <div className="detail-grid">
            <div className="detail-media">
              <img
                src={product.image}
                alt={product.name}
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </div>

            <div className="detail-info">
              <span className="product-card-tag">{categoryLabel}</span>
              <h1>{product.name}</h1>
              <p className="detail-desc">{product.description}</p>

              <div className="detail-specs">
                <div className="spec-box">
                  <strong>Ketebalan</strong>
                  <span>{product.thickness} mm</span>
                </div>
                <div className="spec-box">
                  <strong>Berat</strong>
                  <span>{product.weight}</span>
                </div>
                <div className="spec-box">
                  <strong>Lebar</strong>
                  <span>600 mm</span>
                </div>
              </div>

              <div className="detail-cta">
                <a
                  href={`https://wa.me/${waNumber}?text=Halo, saya tertarik dengan ${product.name}.`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-depanel btn-depanel-primary"
                >
                  Konsultasi Produk
                </a>
                <Link to="/harga" className="btn-depanel btn-depanel-outline">
                  Lihat Daftar Harga
                </Link>
              </div>
            </div>
          </div>

          {/* Aplikasi */}
          <div className="detail-block">
            <h2 className="detail-block-title">Aplikasi</h2>
            <ul className="application-list">
              {product.applications.map((app) => (
                <li key={app}>
                  <i className="bi bi-check2-circle"></i> {app}
                </li>
              ))}
            </ul>
          </div>

          {/* Tabel ukuran & harga */}
          <div className="detail-block">
            <h2 className="detail-block-title">Ukuran & Harga</h2>
            <div className="spec-table-wrap">
              <table className="spec-table">
                <thead>
                  <tr>
                    <th>Kode</th>
                    <th>Tebal (mm)</th>
                    <th>Lebar (mm)</th>
                    <th>Panjang (mm)</th>
                    <th>Luas (m²)</th>
                    <th>Harga / Lembar</th>
                  </tr>
                </thead>
                <tbody>
                  {product.sizes.map((s) => (
                    <tr key={s.code}>
                      <td>{s.code}</td>
                      <td>{s.thickness ?? product.thickness}</td>
                      <td>{s.width}</td>
                      <td>{s.length}</td>
                      <td>{s.area}</td>
                      <td className="price">{rupiah(s.price)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="table-note">
              Estimasi harga terpasang:{" "}
              <strong>{product.installedPrice}</strong> (wilayah JABODETABEK,
              min. 100 m²)
            </p>
          </div>

          {/* Keunggulan */}
          <div className="detail-block">
            <h2 className="detail-block-title">Keunggulan</h2>
            <div className="feature-grid feature-grid-two">
              {features.slice(0, 4).map((f) => (
                <FeatureCard key={f.id} feature={f} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
