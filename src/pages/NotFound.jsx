import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="notfound">
      <div className="container">
        <h1>404</h1>
        <h2>Page not found</h2>
        <p>
          The page you are looking for drifted off into the retro void. Let&apos;s
          get you back to the good stuff.
        </p>
        <Link to="/" className="hero-btn primary-btn">
          BACK TO HOME
        </Link>
      </div>
    </section>
  );
}
