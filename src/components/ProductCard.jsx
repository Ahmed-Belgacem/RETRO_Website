import { Link } from "react-router-dom";
import { BADGE_CLASSES, formatPrice } from "../data/products";
import Stars from "./Stars";

export default function ProductCard({
  product,
  colClass = "col-lg-3 col-md-6 col-sm-12",
}) {
  const badgeClass = product.badge
    ? BADGE_CLASSES[product.badge.variant] || "badges"
    : "";

  return (
    <div className={colClass}>
      <Link
        to={`/product/${product.id}`}
        className="bscard"
        aria-label={`View ${product.name}`}
      >
        <div className="simg">
          <img
            src={product.images[0]}
            alt={product.shortName}
            loading="lazy"
          />
          {product.badge && (
            <span className={badgeClass}>{product.badge.label}</span>
          )}
        </div>
        <div className="card-content">
          <p>{product.type}</p>
          <h4>{product.shortName}</h4>
          <div className="review">
            <Stars rating={product.rating} />
            <p className="stock">({product.reviews})</p>
          </div>
          <h3>{formatPrice(product.price)}</h3>
        </div>
        <span className="arrow-btn" aria-hidden="true">
          <i className="fa-solid fa-arrow-right" />
        </span>
      </Link>
    </div>
  );
}
