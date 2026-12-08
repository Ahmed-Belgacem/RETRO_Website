import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { getFeaturedProducts } from "../data/products";

const FEATURES = [
  {
    icon: "fa-solid fa-truck",
    title: "Free Shipping",
    text: "On orders over $50",
  },
  {
    icon: "fa-solid fa-shield-halved",
    title: "2-Year Warranty",
    text: "On all components",
  },
  {
    icon: "fa-solid fa-bolt",
    title: "Fast Delivery",
    text: "24-48 hour processing",
  },
];

const SHOP_CATEGORIES = [
  {
    id: "p1",
    title: "Gaming PCs & Laptops",
    text: "High-performance systems built for victory",
    to: "/pcs",
  },
  {
    id: "p2",
    title: "Components",
    text: "Build your dream machine piece by piece",
    to: "/components",
  },
  {
    id: "p3",
    title: "Gaming Accessories",
    text: "Elevate your setup with pro gear",
    to: "/accessories",
  },
  {
    id: "p4",
    title: "Retro Collection",
    text: "Classic hardware that defined generations",
    to: "/retro",
  },
];

const HERO_IMAGES = [
  { className: "box b0", src: "/images/bg1.jpg" },
  { className: "box b1", src: "/images/bg2.jpg" },
  { className: "box b2", src: "/images/bg3.jpg" },
  { className: "box b3", src: "/images/bg4.jpg" },
];

export default function Home() {
  const featured = getFeaturedProducts();

  return (
    <>
      <section className="hero">
        <div className="hero-bg">
          <div className="gradient-orb orb-1" />
          <div className="gradient-orb orb-2" />
          <div className="gradient-orb orb-3" />
        </div>

        <div className="container herocont">
          <div className="row align-items-center">
            <div className="col-lg-6 col-md-12 fcol">
              <div className="hcontent">
                <h1 className="hero-title">
                  <span className="title-line">UNLEASH</span>
                  <span className="title-line">ULTIMATE</span>
                  <span className="title-line" id="per">
                    PERFORMANCE
                  </span>
                </h1>
                <p className="hero-subtitle">
                  Premium gaming hardware meets legendary retro collectibles
                </p>
                <div className="hero-buttons">
                  <Link to="/pcs" className="hero-btn primary-btn">
                    EXPLORE GAMING PCS
                  </Link>
                  <Link to="/retro" className="hero-btn secondary-btn">
                    ENTER RETRO ZONE
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-lg-6 col-md-12 scol">
              <div className="hcard">
                <div className="innercard">
                  <div className="divider d1" />
                  <div className="card-grid">
                    {HERO_IMAGES.map((image) => (
                      <div className={image.className} key={image.className}>
                        <img src={image.src} alt="" />
                      </div>
                    ))}
                  </div>
                  <div className="divider d2" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="info">
        <div className="container">
          <div className="row justify-content-center">
            {FEATURES.map((feature) => (
              <div className="col-md-4 col-lg-3" key={feature.title}>
                <div className="items">
                  <div className="icon">
                    <i className={feature.icon} />
                  </div>
                  <div className="content">
                    <h5>{feature.title}</h5>
                    <p>{feature.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="category">
        <div className="container">
          <div className="ctitle">
            <h2>Shop By Category</h2>
            <p>Find exactly what you need</p>
          </div>

          <div className="row">
            {SHOP_CATEGORIES.map((category) => (
              <div className="col-md-6 col-lg-3 mb-4" key={category.id}>
                <Link to={category.to} className="scard" id={category.id}>
                  <div className="scontent">
                    <h3>{category.title}</h3>
                    <p>{category.text}</p>
                    <span className="ebtn">
                      Explore <i className="fa-solid fa-arrow-right" />
                    </span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container">
        <div className="row align-items-center">
          <div className="col-12">
            <div className="retro-section">
              <div className="retro-header">
                <h2 className="retro-title">
                  <span className="smallycol">
                    <i className="fa-solid fa-ghost" /> Special Collection
                  </span>
                  <span className="glitch" data-text="RETRO">
                    RETRO
                  </span>
                  <span className="pixel-text">ZONE</span>
                </h2>
                <p className="retro-subtitle">// WHERE LEGENDS NEVER DIE //</p>
                <p id="par">
                  Step Back In Time. Buy, Sell, and trade classic consoles,
                  vintage PCs, and legendary hardware.
                </p>
                <div className="hero-buttons">
                  <Link to="/retro" className="hero-btn primary-btn">
                    ENTER THE VAULT{" "}
                    <i id="ar" className="fa-solid fa-arrow-right" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <section className="sellers">
          <h1>BEST SELLERS</h1>
          <h3>Top picks from the community</h3>
          <div className="container">
            <div className="row gx-4 gy-4">
              {featured.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
