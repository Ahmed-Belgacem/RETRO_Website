import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { formatPrice, searchProducts } from "../data/products";

const SUGGESTIONS = [
  "RTX 5090",
  "Gaming Laptop",
  "Mechanical Keyboard",
  "Gaming Mouse",
  "Monitor",
  "SSD",
];

export default function SearchOverlay({ open, onClose }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  const results = useMemo(() => searchProducts(query), [query]);

  useEffect(() => {
    if (!open) return undefined;

    setQuery("");
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 60);

    const handleKey = (event) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKey);

    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="search-overlay"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Search products"
    >
      <div className="search-panel">
        <div className="search-panel-head">
          <h2>Search</h2>
          <button className="close-btn" onClick={onClose} aria-label="Close search">
            <i className="fa-solid fa-xmark" />
          </button>
        </div>

        <div className="search-input-wrap">
          <i className="fa-solid fa-search" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search PCs, components, accessories..."
            aria-label="Search products"
          />
          {query && (
            <button
              type="button"
              className="search-clear"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              aria-label="Clear search"
            >
              <i className="fa-solid fa-xmark" />
            </button>
          )}
        </div>

        {!query.trim() ? (
          <div className="search-hint">
            <p>Popular searches</p>
            <div className="search-chips">
              {SUGGESTIONS.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  className="search-chip"
                  onClick={() => setQuery(suggestion)}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        ) : results.length > 0 ? (
          <div className="search-results">
            {results.map((product) => (
              <Link
                key={product.id}
                to={`/product/${product.id}`}
                className="search-result"
                onClick={onClose}
              >
                <img src={product.images[0]} alt={product.shortName} />
                <div className="search-result-info">
                  <span className="search-result-name">
                    {product.shortName}
                  </span>
                  <span className="search-result-meta">
                    {product.type} • {product.brand}
                  </span>
                </div>
                <span className="search-result-price">
                  {formatPrice(product.price)}
                </span>
              </Link>
            ))}
            <p className="search-result-count">
              Showing top {results.length} result
              {results.length === 1 ? "" : "s"}
            </p>
          </div>
        ) : (
          <div className="search-empty">
            <i className="fa-solid fa-magnifying-glass" />
            <p>No products found for “{query}”</p>
            <span>Try a different keyword or browse the categories.</span>
          </div>
        )}
      </div>
    </div>
  );
}
