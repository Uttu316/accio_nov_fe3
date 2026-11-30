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
          label={label}
          value={value}
          selected={filter}
          key={value}
          onFilter={setFilter}
        />
      ))}
    </div>
  );
};

const FilterItem = ({ label, value, onFilter, selected }) => {
  const isActive = selected === value;
  return (
    <button
      type="button"
      className={`${styles.item} ${isActive ? styles.active : ""}`}
      onClick={() => onFilter(value)}
      aria-pressed={isActive}
    >
      {label}
    </button>
  );
};
export default ProductFilters;
