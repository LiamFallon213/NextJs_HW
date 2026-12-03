"use client";

import { useState, useEffect } from "react";
import SearchBar from "./SearchBar";
import ProductTable from "./ProductTable";
import type { Product } from "./types";

// The parent component. It holds the state both children need:
//   products   - the list loaded from the API
//   filterText - what the user typed in the search bar
// and passes it down as props ("lifting state up").
export default function Store() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filterText, setFilterText] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // useEffect with an empty dependency array [] runs once, after the
  // component first appears on the page. That's where we fetch the data.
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
