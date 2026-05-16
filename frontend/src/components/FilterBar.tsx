import React from "react";

interface FilterBarProps {
  onFilter: (filters: { category?: string; stock_status?: string }) => void;
}

const categories = ["Electronics", "Clothing", "Food", "Books", "Sports"];
const stockStatuses = [
  { value: "in_stock", label: "En stock" },
  { value: "low_stock", label: "Stock faible" },
  { value: "out_of_stock", label: "Rupture" },
];

export const FilterBar: React.FC<FilterBarProps> = ({ onFilter }) => {
  const [category, setCategory] = React.useState("");
  const [stock, setStock] = React.useState("");

  const apply = () =>
    onFilter({
      category: category || undefined,
      stock_status: stock || undefined,
    });

  return (
    <div className="filter-bar">
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="">Toutes catégories</option>
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <select value={stock} onChange={(e) => setStock(e.target.value)}>
        <option value="">Tous statuts</option>
        {stockStatuses.map((s) => (
          <option key={s.value} value={s.value}>
            {s.label}
          </option>
        ))}
      </select>
      <button onClick={apply}>Filtrer</button>
    </div>
  );
};
