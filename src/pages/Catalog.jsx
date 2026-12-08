import { useEffect, useMemo, useState } from "react";
import FilterGroup from "../components/FilterGroup";
import ProductCard from "../components/ProductCard";
import {
  CATEGORIES,
  FILTER_GROUPS,
  formatPrice,
  getProductsByCategory,
} from "../data/products";

const matchesSelection = (product, selection) =>
  Object.entries(selection).every(([key, values]) => {
    if (!values || values.length === 0) return true;
    return values.includes(product.tags?.[key]);
  });

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

export default function Catalog({ category }) {
  const config = CATEGORIES[category];
  const products = useMemo(() => getProductsByCategory(category), [category]);
  const groups = FILTER_GROUPS[category] || [];

  const absoluteMax = useMemo(
    () => Math.max(...products.map((product) => product.price), 0),
    [products],
  );

  const fullRange = useMemo(
    () => ({ min: 0, max: absoluteMax }),
    [absoluteMax],
  );

  const [selected, setSelected] = useState({});
  const [price, setPrice] = useState(fullRange);
  const [appliedPrice, setAppliedPrice] = useState(fullRange);

  useEffect(() => {
    setSelected({});
    setPrice({ min: 0, max: absoluteMax });
    setAppliedPrice({ min: 0, max: absoluteMax });
  }, [category, absoluteMax]);

  useEffect(() => {
    const timer = setTimeout(() => setAppliedPrice(price), 150);
    return () => clearTimeout(timer);
  }, [price]);

  const withinPrice = (product) =>
    product.price >= appliedPrice.min && product.price <= appliedPrice.max;

  const optionsByGroup = useMemo(() => {
    const result = {};
    groups.forEach((group) => {
      const values = [];
      products.forEach((product) => {
        const value = product.tags?.[group.key];
        if (value && !values.includes(value)) values.push(value);
      });

      const selectionWithoutGroup = { ...selected, [group.key]: [] };

      result[group.key] = values
        .map((value) => ({
          value,
          count: products.filter(
            (product) =>
              product.tags?.[group.key] === value &&
              withinPrice(product) &&
              matchesSelection(product, selectionWithoutGroup),
          ).length,
        }))
        .sort(
          (a, b) => b.count - a.count || a.value.localeCompare(b.value),
        );
    });
    return result;
  }, [groups, products, selected, appliedPrice]);

  const filteredProducts = useMemo(
    () =>
      products.filter(
        (product) =>
          withinPrice(product) && matchesSelection(product, selected),
      ),
    [products, selected, appliedPrice],
  );

  const selectedCount = Object.values(selected).reduce(
    (total, values) => total + values.length,
    0,
  );
  const priceActive =
    appliedPrice.min > 0 || appliedPrice.max < absoluteMax;
  const activeCount = selectedCount + (priceActive ? 1 : 0);

  const presets = useMemo(
    () => [
      { label: "Under $1,000", min: 0, max: Math.min(1000, absoluteMax) },
      {
        label: "$1,000 - $2,000",
        min: Math.min(1000, absoluteMax),
        max: Math.min(2000, absoluteMax),
      },
      { label: "$2,000+", min: Math.min(2000, absoluteMax), max: absoluteMax },
    ],
    [absoluteMax],
  );

  const isPresetActive = (preset) =>
    (price.min > 0 || price.max < absoluteMax) &&
    price.min === preset.min &&
    price.max === preset.max;

  const minPercent = absoluteMax
    ? clamp((price.min / absoluteMax) * 100, 0, 100)
    : 0;
  const maxPercent = absoluteMax
    ? clamp((price.max / absoluteMax) * 100, 0, 100)
    : 100;

  const setMinPrice = (value) => {
    setPrice((previous) => ({
      ...previous,
      min: clamp(value, 0, previous.max),
    }));
  };

  const setMaxPrice = (value) => {
    setPrice((previous) => ({
      ...previous,
      max: clamp(value, previous.min, absoluteMax),
    }));
  };

  const toggleOption = (groupKey, value) => {
    setSelected((previous) => {
      const current = previous[groupKey] || [];
      return {
        ...previous,
        [groupKey]: current.includes(value)
          ? current.filter((item) => item !== value)
          : [...current, value],
      };
    });
  };

  const resetFilters = () => {
    setSelected({});
    setPrice({ min: 0, max: absoluteMax });
    setAppliedPrice({ min: 0, max: absoluteMax });
  };

  const resetPrice = () => {
    setPrice({ min: 0, max: absoluteMax });
    setAppliedPrice({ min: 0, max: absoluteMax });
  };

  const activeChips = [];
  groups.forEach((group) => {
    (selected[group.key] || []).forEach((value) => {
      activeChips.push({
        key: `${group.key}:${value}`,
        label: value,
        onRemove: () => toggleOption(group.key, value),
      });
    });
  });
  if (priceActive) {
    activeChips.push({
      key: "price",
      label: `${formatPrice(appliedPrice.min)} - ${formatPrice(appliedPrice.max)}`,
      onRemove: resetPrice,
    });
  }

  return (
    <>
      <section className="pcsec1">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <h1 className="section-title">{config.title}</h1>
              <p className="section-para">{config.description}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pcsec2">
        <div className="container">
          <div className="row gx-5">
            <aside className="col-lg-3 filters">
              <h2>Filters</h2>

              <div className="price-range-container">
                <h4>Price Range</h4>

                <div className="price-values">
                  <span>{formatPrice(price.min)}</span>
                  <span className="price-dash">-</span>
                  <span>{formatPrice(price.max)}</span>
                </div>

                <div className="price-slider">
                  <div className="price-track" />
                  <div
                    className="price-fill"
                    style={{ left: `${minPercent}%`, right: `${100 - maxPercent}%` }}
                  />
                  <input
                    type="range"
                    className="thumb thumb-min"
                    min="0"
                    max={absoluteMax}
                    step="10"
                    value={price.min}
                    onChange={(event) => setMinPrice(Number(event.target.value))}
                    aria-label="Minimum price"
                  />
                  <input
                    type="range"
                    className="thumb thumb-max"
                    min="0"
                    max={absoluteMax}
                    step="10"
                    value={price.max}
                    onChange={(event) => setMaxPrice(Number(event.target.value))}
                    aria-label="Maximum price"
                  />
                </div>

                <div className="price-inputs">
                  <label className="price-input">
                    <span className="price-input-label">Min</span>
                    <span className="price-input-box">
                      <span className="price-dollar">$</span>
                      <input
                        type="number"
                        inputMode="numeric"
                        min="0"
                        max={absoluteMax}
                        step="10"
                        value={price.min}
                        onChange={(event) =>
                          setMinPrice(Number(event.target.value))
                        }
                        aria-label="Minimum price value"
                      />
                    </span>
                  </label>
                  <label className="price-input">
                    <span className="price-input-label">Max</span>
                    <span className="price-input-box">
                      <span className="price-dollar">$</span>
                      <input
                        type="number"
                        inputMode="numeric"
                        min="0"
                        max={absoluteMax}
                        step="10"
                        value={price.max}
                        onChange={(event) =>
                          setMaxPrice(Number(event.target.value))
                        }
                        aria-label="Maximum price value"
                      />
                    </span>
                  </label>
                </div>

                <div className="price-presets">
                  {presets.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      className={`price-preset${isPresetActive(preset) ? " active" : ""}`}
                      aria-pressed={isPresetActive(preset)}
                      onClick={() =>
                        setPrice({ min: preset.min, max: preset.max })
                      }
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              {groups.map((group) => (
                <FilterGroup
                  key={`${category}-${group.key}`}
                  label={group.label}
                  options={optionsByGroup[group.key] || []}
                  selected={selected[group.key] || []}
                  onToggle={(value) => toggleOption(group.key, value)}
                  defaultOpen={group.key === "type"}
                />
              ))}

              {activeCount > 0 && (
                <button type="button" className="reset" onClick={resetFilters}>
                  Reset filters ({activeCount})
                </button>
              )}
            </aside>

            <div className="col-lg-9 catalog-results">
              <div className="catalog-toolbar">
                <p>
                  Showing <strong>{filteredProducts.length}</strong> of{" "}
                  {products.length} products
                </p>

                {activeChips.length > 0 && (
                  <div className="active-filters">
                    {activeChips.map((chip) => (
                      <button
                        key={chip.key}
                        type="button"
                        className="filter-chip"
                        onClick={chip.onRemove}
                        aria-label={`Remove ${chip.label} filter`}
                      >
                        <span>{chip.label}</span>
                        <i className="fa-solid fa-xmark" aria-hidden="true" />
                      </button>
                    ))}
                    <button
                      type="button"
                      className="clear-filters"
                      onClick={resetFilters}
                    >
                      <i className="fa-solid fa-xmark" /> Clear filters
                    </button>
                  </div>
                )}
              </div>

              {filteredProducts.length > 0 ? (
                <div className="product-grid">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      colClass="product-grid-item"
                    />
                  ))}
                </div>
              ) : (
                <div className="no-results">
                  <i className="fa-solid fa-filter-circle-xmark" />
                  <h3>No products match these filters</h3>
                  <p>Try removing a filter or widening your price range.</p>
                  <button
                    type="button"
                    className="reset"
                    onClick={resetFilters}
                  >
                    Reset Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
