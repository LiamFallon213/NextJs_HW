"use client";

import { useState, useEffect } from "react";
import SearchBar from "./SearchBar";
import ProductTable from "./ProductTable";
import type { Product } from "./types";

export default function Store() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filterText, setFilterText] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data: Product[]) => setProducts(data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading products...</p>;
  if (error) return <p>Could not load products: {error}</p>;

  return (
    <div>
      <SearchBar filterText={filterText} onFilterTextChange={setFilterText} />
      <ProductTable products={products} filterText={filterText} />
    </div>
  );
}
