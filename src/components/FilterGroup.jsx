import { useMemo, useState } from "react";

const MAX_VISIBLE = 5;

export default function FilterGroup({
  label,
  options,
  selected,
  onToggle,
  defaultOpen = true,
}) {
  const [open, setOpen] = useState(defaultOpen);
  const [expanded, setExpanded] = useState(false);

  const { visible, hiddenCount } = useMemo(() => {
    if (options.length <= MAX_VISIBLE) {
      return { visible: options, hiddenCount: 0 };
    }

    const base = options.slice(0, MAX_VISIBLE);
    const forced = options.filter(
      (option) =>
        selected.includes(option.value) &&
        !base.some((item) => item.value === option.value),
    );
    const always = [...base, ...forced];

    return {
      visible: expanded ? options : always,
      hiddenCount: options.length - always.length,
    };
  }, [options, selected, expanded]);

  const hasMore = options.length > MAX_VISIBLE;

  return (
    <div className="filter-group">
      <button
        type="button"
        className="pctype"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
      >
        <h4>
          {label}
          {selected.length > 0 && (
            <span className="filter-badge">{selected.length}</span>
          )}
        </h4>
        <span className={`lbtn${open ? " active" : ""}`}>
          <i className="fa-solid fa-chevron-up" />
        </span>
      </button>

      <div className={`filter-body${open ? "" : " collapsed"}`}>
        <ul className="listcont">
          {visible.map((option) => {
            const isChecked = selected.includes(option.value);
            return (
              <li key={option.value}>
                <label
                  className={`filter-option${option.count === 0 ? " zero" : ""}`}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => onToggle(option.value)}
                  />
                  <span className="filter-label">{option.value}</span>
                  <span className="filter-count">({option.count})</span>
                </label>
              </li>
            );
          })}
        </ul>

        {open && hasMore && (
          <button
            type="button"
            className="filter-more"
            onClick={() => setExpanded((current) => !current)}
            aria-expanded={expanded}
          >
            {expanded ? "Show less" : `Show more (${hiddenCount})`}
          </button>
        )}
      </div>
    </div>
  );
}
