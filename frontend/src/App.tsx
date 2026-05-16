import { useCallback, useEffect, useState } from "react";
import "./App.css";
import { FilterBar } from "./components/FilterBar";
import { Pagination } from "./components/Pagination";
import { ProductList } from "./components/ProductList";
import { useProducts } from "./hooks/useProducts";

function App() {
  const { data, loading, error, fetchProducts } = useProducts();
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState<{
    category?: string;
    stock_status?: string;
  }>({});

  const load = useCallback(() => {
    fetchProducts({ page, limit: 10, ...filters });
  }, [fetchProducts, page, filters]);

  useEffect(() => {
    load();
  }, [load]);

  const handleFilter = (f: typeof filters) => {
    setFilters(f);
    setPage(1);
  };

  return (
    <div className="app">
      <h1>Catalogue produits</h1>
      <FilterBar onFilter={handleFilter} />
      {loading && <p>Chargement...</p>}
      {error && <p className="error">Erreur : {error}</p>}
      {data && !loading && (
        <>
          <ProductList products={data.data} />
          <Pagination
            page={page}
            totalPages={data.meta.totalPages}
            onPageChange={setPage}
          />
        </>
      )}
    </div>
  );
}

export default App;
