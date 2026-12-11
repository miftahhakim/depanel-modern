import { useState } from "react";
import { Link } from "react-router-dom";
import SectionTitle from "../components/SectionTitle";
import ProductCard from "../components/ProductCard";
import {
  products,
  productCategories,
  skinlessPanels,
  otherProducts,
} from "../data/products";

export default function Products() {
  const [active, setActive] = useState("semua");

  const filtered =
    active === "semua"
      ? products
      : products.filter((p) => p.category === active);

  return (
    <>
      {/* Breadcrumb */}
      <div className="breadcrumb-bar">
        <div className="container">
          <nav className="breadcrumb-custom" aria-label="breadcrumb">
            <Link to="/">Beranda</Link> / <span>Produk</span>
          </nav>
        </div>
      </div>

      {/* Katalog utama + filter */}
      <section className="section">
        <div className="container">
          <SectionTitle
            label="Produk"
            title="Katalog Produk DEPANEL"
            desc="Panel beton ringan untuk dinding dan dak lantai, tersedia dalam berbagai ketebalan."
          />

          <div className="price-tabs">
            {productCategories.map((c) => (
              <button
                key={c.id}
                className={`price-tab ${active === c.id ? "active" : ""}`}
                onClick={() => setActive(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="product-grid">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Varian Tanpa Kulit */}
      <section className="section section-alt">
        <div className="container">
          <SectionTitle
            label="Varian Lain"
            title="DEPANEL Tanpa Kulit (Skinless)"
            desc="Panel dengan tulangan wire mesh d4 (150x150), untuk aplikasi yang membutuhkan permukaan tanpa lapisan kulit."
          />
          <div className="skinless-grid">
            {skinlessPanels.map((s) => (
              <div key={s.kode} className="skinless-card">
                <h3 className="skinless-name">{s.nama}</h3>
                <p className="skinless-spec">
                  Tebal {s.tebal} mm | Lebar {s.lebar} mm | Panjang {s.panjang}{" "}
                  mm
                </p>
                <p className="skinless-spec">Berat {s.berat}</p>
                <p className="skinless-price">{s.harga} / lembar</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Produk pendukung */}
      <section className="section">
        <div className="container">
          <SectionTitle
            label="Pendukung"
            title="Produk Pendukung"
            desc="Aksesori dan bahan pendukung pemasangan DEPANEL sesuai price list resmi."
          />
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
                {otherProducts.map((item, i) => (
                  <tr key={item.nama}>
                    <td>{i + 1}</td>
                    <td>{item.nama}</td>
                    <td className="price">{item.harga}</td>
                    <td>{item.satuan}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
