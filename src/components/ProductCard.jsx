import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <Link to={`/produk/${product.id}`} className="product-card">
      <div className="product-card-media">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      </div>
      <div className="product-card-body">
        <span className="product-card-tag">
          {product.category === "dinding" ? "Dinding" : "Dak Lantai"}
        </span>
        <h3 className="product-card-title">{product.name}</h3>
        <p className="product-card-desc">{product.shortDesc}</p>
        <span className="product-card-link">
          Lihat Detail <i className="bi bi-arrow-right"></i>
        </span>
      </div>
    </Link>
  );
}
