import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import Stars from "../components/Stars";
import NotFound from "./NotFound";
import {
  CATEGORIES,
  getProductById,
  getRelatedProducts,
  formatPrice,
} from "../data/products";
import { useCart } from "../context/CartContext";

export default function Product() {
  const { id } = useParams();
  const product = getProductById(id);
  const { addItem, showToast } = useCart();

  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [wished, setWished] = useState(false);

  useEffect(() => {
    setActiveImage(0);
    setQuantity(1);
    setWished(false);
  }, [id]);

  const related = useMemo(
    () => (product ? getRelatedProducts(product, 4) : []),
    [product],
  );

  if (!product) return <NotFound />;

  const category = CATEGORIES[product.category];
  const savings =
    product.oldPrice && product.oldPrice > product.price
      ? product.oldPrice - product.price
      : 0;

  const specEntries = Object.entries(product.specs || {});
  const hasWarranty = specEntries.some(
    ([label]) => label.toLowerCase() === "warranty",
  );
  const specs = [
    { label: "Brand", value: product.brand },
    { label: "Type", value: product.type },
    ...specEntries.map(([label, value]) => ({ label, value })),
    ...(hasWarranty ? [] : [{ label: "Warranty", value: "2 Years" }]),
    { label: "Condition", value: "Brand New" },
  ];

  const changeQuantity = (next) => {
    setQuantity(Math.max(1, Math.min(99, Number(next) || 1)));
  };

  const handleAddToCart = () => {
    addItem(product, quantity);
  };

  const handleWishlist = () => {
    setWished((current) => !current);
    showToast(wished ? "Removed from wishlist" : "Added to wishlist", {
      icon: wished ? "fa-regular fa-heart" : "fa-solid fa-heart",
    });
  };

  const handleShare = async () => {
    const shareData = {
      title: product.name,
      text: product.description,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        showToast("Link copied to clipboard", { icon: "fa-solid fa-link" });
      }
    } catch {
      /* user cancelled the share sheet */
    }
  };

  return (
    <>
      <section className="itemss">
        <div className="container">
          <div className="row gx-3">
            <div className="col-lg-6">
              <div className="carousel-container">
                <div className="carousel-main">
                  <img
                    src={product.images[activeImage]}
                    alt={`${product.shortName} view ${activeImage + 1}`}
                  />
                  <button
                    type="button"
                    className="carousel-nav prev"
                    onClick={() =>
                      setActiveImage((current) =>
                        current === 0
                          ? product.images.length - 1
                          : current - 1,
                      )
                    }
                    aria-label="Previous image"
                  >
                    <i className="fa-solid fa-chevron-left" />
                  </button>
                  <button
                    type="button"
                    className="carousel-nav next"
                    onClick={() =>
                      setActiveImage((current) =>
                        (current + 1) % product.images.length,
                      )
                    }
                    aria-label="Next image"
                  >
                    <i className="fa-solid fa-chevron-right" />
                  </button>
                </div>

                <div className="carousel-thumbnails">
                  {product.images.map((image, index) => (
                    <button
                      type="button"
                      key={`${image}-${index}`}
                      className={`thumbnail-item${
                        index === activeImage ? " active" : ""
                      }`}
                      onClick={() => setActiveImage(index)}
                      aria-label={`View image ${index + 1}`}
                    >
                      <img src={image} alt="" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="cardcontent">
                <span className="badges10">IN STOCK</span>

                <p className="itemstitle">{product.type}</p>

                <h4>{product.name}</h4>

                <div className="itemreview">
                  <Stars rating={product.rating} />
                  <span className="rate">{product.rating.toFixed(1)}</span>
                  <span className="count">
                    ({product.reviews} reviews)
                  </span>
                </div>

                <div className="prices">
                  <span className="price1">{formatPrice(product.price)}</span>
                  {product.oldPrice && (
                    <span className="price2">
                      {formatPrice(product.oldPrice)}
                    </span>
                  )}
                  {savings > 0 && (
                    <span className="badges11">
                      Save {formatPrice(savings)}
                    </span>
                  )}
                </div>

                <hr className="divider" />

                <p className="itemdes">{product.description}</p>

                <div className="quantitys">
                  <span className="quantity">Quantity:</span>
                  <div className="quantitybtns">
                    <button
                      type="button"
                      className="minus-btn"
                      onClick={() => changeQuantity(quantity - 1)}
                      aria-label="Decrease quantity"
                    >
                      -
                    </button>
                    <input
                      type="number"
                      className="qty-input"
                      value={quantity}
                      min="1"
                      max="99"
                      onChange={(event) => changeQuantity(event.target.value)}
                      aria-label="Quantity"
                    />
                    <button
                      type="button"
                      className="plus-btn"
                      onClick={() => changeQuantity(quantity + 1)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="cartbtns">
                  <button
                    type="button"
                    className="btncart"
                    onClick={handleAddToCart}
                  >
                    <i className="fa-solid fa-shopping-cart" />
                    Add to Cart
                  </button>
                  <button
                    type="button"
                    className={`btnheart${wished ? " wished" : ""}`}
                    onClick={handleWishlist}
                    aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
                  >
                    <i
                      className={
                        wished ? "fa-solid fa-heart" : "fa-regular fa-heart"
                      }
                    />
                  </button>
                  <button
                    type="button"
                    className="btnshare"
                    onClick={handleShare}
                    aria-label="Share product"
                  >
                    <i className="fa-solid fa-share-nodes" />
                  </button>
                </div>

                <div className="service">
                  <div className="boxyy">
                    <div className="service-item">
                      <div className="icon cyan">
                        <i className="fa-solid fa-truck-fast" />
                      </div>
                      <div className="content">
                        <h5>Free Shipping</h5>
                        <p>2-day delivery</p>
                      </div>
                    </div>
                    <div className="service-item">
                      <div className="icon green">
                        <i className="fa-solid fa-shield-halved" />
                      </div>
                      <div className="content">
                        <h5>2-Year Warranty</h5>
                        <p>Full coverage</p>
                      </div>
                    </div>
                    <div className="service-item">
                      <div className="icon purple">
                        <i className="fa-solid fa-rotate-left" />
                      </div>
                      <div className="content">
                        <h5>30-Day Returns</h5>
                        <p>Easy returns</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="boxy">
                  <div className="tradeicon">
                    <i className="fa-solid fa-bolt" />
                  </div>
                  <div className="tradecontent">
                    <h3>Trade-In Program</h3>
                    <p>
                      Get up to $500 off when you trade in your old PC.{" "}
                      <a href="#">Learn more</a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="spec-panel">
            <h3>Specifications</h3>
            <div className="spec-grid">
              {specs.map((spec) => (
                <div className="spec-item" key={spec.label}>
                  <span>{spec.label}</span>
                  <strong>{spec.value}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="sellers related-products">
          <h1>YOU MAY ALSO LIKE</h1>
          <h3>More gear from the same collection</h3>
          <div className="container">
            <div className="row gx-4 gy-4">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
