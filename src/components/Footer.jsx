import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const SOCIAL_LINKS = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/ahmed.belgacem.813993/",
    icon: "fa-brands fa-facebook-f",
  },
  {
    label: "Twitter",
    href: "https://x.com/elonmusk",
    icon: "fa-brands fa-twitter",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/ahmed_bel9/",
    icon: "fa-brands fa-instagram",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1",
    icon: "fa-brands fa-youtube",
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const { showToast } = useCart();

  const handleSubscribe = (event) => {
    event.preventDefault();
    if (!email.trim()) return;
    showToast("Subscribed! Watch your inbox.", {
      icon: "fa-solid fa-envelope",
    });
    setEmail("");
  };

  return (
    <footer className="footer">
      <div className="container-fluid px-5">
        <div className="row">
          <div className="col-lg-3 col-md-6 mb-4">
            <div className="fcontent">
              <span className="title1">
                NEX<span className="title2">TECH</span>
              </span>
              <p>
                Your ultimate destination for PCs, components, gaming
                accessories, and retro hardware.
              </p>
              <div className="sicons">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="sicon"
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                  >
                    <i className={social.icon} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="col-lg-3 col-md-6 mb-4">
            <div className="flinks">
              <h4>Shop</h4>
              <ul>
                <li>
                  <Link to="/pcs">PCs &amp; Laptops</Link>
                </li>
                <li>
                  <Link to="/components">Components</Link>
                </li>
                <li>
                  <Link to="/accessories">Gaming Accessories</Link>
                </li>
                <li>
                  <Link to="/retro">Retro Section</Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="col-lg-3 col-md-6 mb-4">
            <div className="flinks">
              <h4>Support</h4>
              <ul>
                <li>
                  <a href="#">Contact Us</a>
                </li>
                <li>
                  <a href="#">Shipping Info</a>
                </li>
                <li>
                  <a href="#">Warranty</a>
                </li>
                <li>
                  <a href="#">FAQ</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="col-lg-3 col-md-6 mb-4">
            <div className="fmail">
              <h4>Stay Updated</h4>
              <p>Subscribe to get special offers and updates.</p>
              <form className="forme" onSubmit={handleSubscribe}>
                <div className="inpute">
                  <input
                    type="email"
                    placeholder="Your email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    aria-label="Email address"
                    required
                  />
                  <button type="submit" className="submit-btn" aria-label="Subscribe">
                    <i className="fa-solid fa-envelope" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        <div className="underfooter">
          <div className="row align-items-center">
            <div className="col-md-6">
              <p className="copyright">© 2026 NEXTECH. All rights reserved.</p>
            </div>
            <div className="col-md-6">
              <div className="flegal">
                <a href="#">Privacy Policy</a>
                <a href="#">Terms of Service</a>
                <a href="#">Cookie Policy</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
