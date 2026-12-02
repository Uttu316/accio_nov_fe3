import styles from "./productFilter.module.css";

const FILTERS = [
  {
    label: "All",
    value: "all",
  },
  {
    label: "Beauty",
    value: "beauty",
  },
  {
    label: "Fragrances",
    value: "fragrances",
  },
  {
    label: "Furniture",
    value: "furniture",
  },
  {
    label: "Groceries",
    value: "groceries",
  },
];

const ProductFilters = ({ filter, setFilter }) => {
  return (
    <div
      className={styles.filters}
      role="group"
      aria-label="Filter by category"
    >
      {FILTERS.map(({ label, value }) => (
        <FilterItem
          value={value}
          selected={filter}
          key={value}
          onFilter={setFilter}
        >
          {label}
        </FilterItem>
      ))}
    </div>
  );
};

const FilterItem = ({ value, onFilter, selected, children }) => {
  const isActive = selected === value;
  return (
    <button
      type="button"
      className={`${styles.item} ${isActive ? styles.active : ""}`}
      onClick={() => onFilter(value)}
      aria-pressed={isActive}
    >
      {children}
    </button>
  );
};
export default ProductFilters;
